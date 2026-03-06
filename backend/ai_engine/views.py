from django.conf import settings
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from courses.models import Course, Lesson
from .serializers import ChatMessageSerializer


class ChatMessageView(APIView):
    """
    POST /chat/message

    AI-ассистент, который отвечает на вопросы про курсы, уроки и обучающие документы.
    """

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        try:
            import openai  # type: ignore
        except ImportError:
            return Response(
                {
                    "detail": "Пакет 'openai' не установлен. Установи его через pip install openai."
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        serializer = ChatMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user_message = serializer.validated_data["message"]

        api_key = settings.OPENAI_API_KEY
        if not api_key:
            return Response(
                {"detail": "OPENAI_API_KEY не настроен в окружении."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        openai.api_key = api_key

        # Собираем базовый контекст по курсам и урокам
        courses = list(
            Course.objects.all()
            .values("id", "title", "description")
            .order_by("id")[:50]
        )
        lessons = list(
            Lesson.objects.select_related("module", "module__course")
            .values(
                "id",
                "title",
                "lesson_type",
                "module__title",
                "module__course__title",
            )[:100]
        )

        context_summary = {
            "courses": courses,
            "lessons": lessons,
        }

        system_prompt = (
            "Ты AI-ассистент учебной платформы для сотрудников. "
            "Отвечай кратко и по делу, используя контекст о курсах и уроках. "
            "Если чего-то нет в данных, отвечай общими рекомендациями и честно говори, "
            "что точной информации в системе нет.\n\n"
            f"Текущие курсы и уроки в системе (JSON):\n{context_summary}\n"
        )

        try:
            completion = openai.ChatCompletion.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {
                        "role": "user",
                        "content": user_message,
                    },
                ],
                temperature=0.4,
            )
            content = completion.choices[0].message["content"]  # type: ignore[index]
        except Exception as exc:
            return Response(
                {"detail": f"Ошибка OpenAI: {exc}"},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        return Response({"reply": content}, status=status.HTTP_200_OK)
