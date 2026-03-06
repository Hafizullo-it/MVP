from django.utils import timezone
from rest_framework import serializers

from .models import Test, Question, QuestionOption, TestAttempt


class QuestionOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionOption
        fields = ("id", "text", "is_correct")
        extra_kwargs = {"is_correct": {"write_only": True}}


class QuestionSerializer(serializers.ModelSerializer):
    options = QuestionOptionSerializer(many=True)

    class Meta:
        model = Question
        fields = ("id", "text", "explanation", "order", "options")

    def create(self, validated_data):
        options_data = validated_data.pop("options", [])
        question = Question.objects.create(**validated_data)
        for opt_data in options_data:
            QuestionOption.objects.create(question=question, **opt_data)
        return question


class TestSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, write_only=True, required=False)

    class Meta:
        model = Test
        fields = (
            "id",
            "title",
            "course",
            "question_count",
            "difficulty",
            "created_by",
            "is_published",
            "questions",
        )
        read_only_fields = ("created_by", "question_count")

    def create(self, validated_data):
        request = self.context.get("request")
        questions_data = validated_data.pop("questions", [])
        if request and request.user.is_authenticated:
            validated_data["created_by"] = request.user
        test = Test.objects.create(**validated_data)

        for index, q_data in enumerate(questions_data, start=1):
            options_data = q_data.pop("options", [])
            question = Question.objects.create(test=test, order=index, **q_data)
            for opt_data in options_data:
                QuestionOption.objects.create(question=question, **opt_data)

        test.question_count = test.questions.count()
        test.save(update_fields=["question_count"])
        return test


class TestListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Test
        fields = ("id", "title", "course", "question_count", "difficulty", "is_published")


class TestAttemptSerializer(serializers.ModelSerializer):
    class Meta:
        model = TestAttempt
        fields = (
            "id",
            "user",
            "test",
            "score",
            "started_at",
            "finished_at",
            "passed",
        )
        read_only_fields = ("user", "test", "score", "started_at", "finished_at", "passed")


class TestAttemptCreateSerializer(serializers.Serializer):
    """
    Принимает ответы пользователя и создаёт попытку.
    Ответы: список option_id, выбранных пользователем.
    """

    selected_options = serializers.ListField(
        child=serializers.IntegerField(), allow_empty=False
    )

    def validate(self, attrs):
        test = self.context["test"]
        option_ids = attrs["selected_options"]
        valid_ids = set(
            QuestionOption.objects.filter(question__test=test).values_list("id", flat=True)
        )
        invalid = [oid for oid in option_ids if oid not in valid_ids]
        if invalid:
            raise serializers.ValidationError(
                {"selected_options": f"Некорректные option_id: {invalid}"}
            )
        return attrs

    def create(self, validated_data):
        user = self.context["user"]
        test = self.context["test"]
        option_ids = validated_data["selected_options"]

        correct_ids = set(
            QuestionOption.objects.filter(
                question__test=test,
                is_correct=True,
            ).values_list("id", flat=True)
        )
        chosen_correct = len(correct_ids.intersection(option_ids))
        total_correct = len(correct_ids) or 1

        score_percent = (chosen_correct / total_correct) * 100
        passed = score_percent >= 70.0

        attempt = TestAttempt.objects.create(
            user=user,
            test=test,
            score=score_percent,
            finished_at=timezone.now(),
            passed=passed,
        )
        return attempt


class TestGenerationRequestSerializer(serializers.Serializer):
    """
    Запрос на генерацию теста из документа.
    """

    title = serializers.CharField(max_length=255)
    course_id = serializers.IntegerField()
    difficulty = serializers.CharField(max_length=32, required=False, allow_blank=True)
    document = serializers.FileField()
