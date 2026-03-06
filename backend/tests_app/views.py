from django.shortcuts import get_object_or_404
from django.conf import settings
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
import json

from courses.models import Course
from .models import Test, TestAttempt, Question, QuestionOption
from .serializers import (
    TestSerializer,
    TestListSerializer,
    TestAttemptSerializer,
    TestAttemptCreateSerializer,
    TestGenerationRequestSerializer,
)


class TestListCreateView(generics.ListCreateAPIView):
    """
    GET /tests
    POST /tests
    """

    queryset = Test.objects.select_related("course", "created_by")
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method == "GET":
            return TestListSerializer
        return TestSerializer


class TestDetailView(generics.RetrieveAPIView):
    """
    GET /tests/{id}
    """

    queryset = Test.objects.select_related("course", "created_by").prefetch_related(
        "questions__options"
    )
    serializer_class = TestSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class TestAttemptCreateView(APIView):
    """
    POST /tests/{id}/attempt
    """

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, id: int):
        test = get_object_or_404(Test, id=id, is_published=True)
        serializer = TestAttemptCreateSerializer(
            data=request.data,
            context={"user": request.user, "test": test},
        )
        serializer.is_valid(raise_exception=True)
        attempt = serializer.save()
        output_serializer = TestAttemptSerializer(attempt)
        return Response(output_serializer.data, status=status.HTTP_201_CREATED)


class GenerateTestFromDocumentView(APIView):
    """
    POST /tests/generate-from-document
    HR загружает PDF/DOCX, мы вытаскиваем текст, отправляем в OpenAI,
    генерируем 10 вопросов и сохраняем их в БД как Test/Question/QuestionOption.
    """

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        from io import BytesIO

        try:
            import openai  # type: ignore
            from PyPDF2 import PdfReader  # type: ignore
            import docx  # type: ignore
        except ImportError as exc:
            return Response(
                {
                    "detail": "Не установлены зависимости для AI генерации. "
                    "Установи пакеты: openai, PyPDF2, python-docx."
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        serializer = TestGenerationRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        title: str = data["title"]
        course_id: int = data["course_id"]
        difficulty: str = data.get("difficulty", "") or ""
        document = data["document"]

        course = get_object_or_404(Course, id=course_id)

        # 1. Извлекаем текст из документа
        filename = document.name.lower()
        file_bytes = document.read()
        text = ""

        if filename.endswith(".pdf"):
            reader = PdfReader(BytesIO(file_bytes))
            parts = []
            for page in reader.pages[:10]:  # ограничим кол-во страниц
                parts.append(page.extract_text() or "")
            text = "\n".join(parts)
        elif filename.endswith(".docx"):
            doc = docx.Document(BytesIO(file_bytes))
            parts = [p.text for p in doc.paragraphs]
            text = "\n".join(parts)
        else:
            return Response(
                {"detail": "Поддерживаются только PDF и DOCX файлы."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not text.strip():
            return Response(
                {"detail": "Не удалось извлечь текст из документа."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Ограничим размер текста, чтобы не убить токены
        text = text[:8000]

        # 2. Вызываем OpenAI
        api_key = settings.OPENAI_API_KEY
        if not api_key:
            return Response(
                {"detail": "OPENAI_API_KEY не настроен в окружении."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        openai.api_key = api_key

        system_prompt = (
            "Ты помощник по обучению сотрудников. "
            "Сгенерируй 10 тестовых вопросов по приведённому тексту. "
            "Каждый вопрос должен иметь ровно 4 варианта ответа, один из них верный, "
            "и краткое объяснение правильного ответа. "
            "Ответ верни строго в JSON формате:\n"
            "{\n"
            '  "questions": [\n'
            "    {\n"
            '      "question": "текст вопроса",\n'
            '      "options": ["вариант A", "вариант B", "вариант C", "вариант D"],\n'
            '      "correct_option_index": 0,\n'
            '      "explanation": "пояснение"\n'
            "    }\n"
            "  ]\n"
            "}\n"
        )

        user_prompt = f"Текст документа:\n{text}"

        try:
            completion = openai.ChatCompletion.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=0.3,
            )
            content = completion.choices[0].message["content"]  # type: ignore[index]
        except Exception as exc:
            return Response(
                {"detail": f"Ошибка OpenAI: {exc}"},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        # 3. Парсим JSON от модели
        try:
            payload = json.loads(content)
            questions_data = payload.get("questions", [])
        except Exception:
            return Response(
                {"detail": "Не удалось распарсить JSON от OpenAI.", "raw": content},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        if not questions_data:
            return Response(
                {"detail": "OpenAI не вернул вопросы.", "raw": payload},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        # 4. Создаём Test и связанные вопросы/варианты
        test = Test.objects.create(
            title=title,
            course=course,
            difficulty=difficulty,
            created_by=request.user if request.user.is_authenticated else None,
            is_published=False,
        )

        created_questions = []

        for idx, q in enumerate(questions_data, start=1):
            question_text = q.get("question", "")
            options = q.get("options", [])
            correct_idx = q.get("correct_option_index", 0)
            explanation = q.get("explanation", "")

            if not question_text or len(options) != 4:
                continue

            question = Question.objects.create(
                test=test,
                text=question_text,
                explanation=explanation,
                order=idx,
            )

            option_objs = []
            for i, opt_text in enumerate(options):
                option = QuestionOption.objects.create(
                    question=question,
                    text=opt_text,
                    is_correct=(i == correct_idx),
                )
                option_objs.append(
                    {
                        "id": option.id,
                        "text": option.text,
                        "is_correct": option.is_correct,
                    }
                )

            created_questions.append(
                {
                    "id": question.id,
                    "text": question.text,
                    "explanation": question.explanation,
                    "order": question.order,
                    "options": option_objs,
                }
            )

        test.question_count = test.questions.count()
        test.save(update_fields=["question_count"])

        # 5. Возвращаем JSON с тестом и вопросами
        return Response(
            {
                "test": {
                    "id": test.id,
                    "title": test.title,
                    "course": test.course_id,
                    "question_count": test.question_count,
                    "difficulty": test.difficulty,
                    "is_published": test.is_published,
                },
                "questions": created_questions,
            },
            status=status.HTTP_201_CREATED,
        )
