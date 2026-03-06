from django.db import models
from django.conf import settings

from courses.models import Course


class Test(models.Model):
    id = models.BigAutoField(primary_key=True)
    title = models.CharField(max_length=255)
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="tests")
    question_count = models.PositiveIntegerField(default=0)
    difficulty = models.CharField(max_length=32, blank=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_tests",
    )
    is_published = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.title


class Question(models.Model):
    id = models.BigAutoField(primary_key=True)
    test = models.ForeignKey(Test, on_delete=models.CASCADE, related_name="questions")
    text = models.TextField()
    explanation = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ("order", "id")

    def __str__(self) -> str:
        return self.text[:50]


class QuestionOption(models.Model):
    id = models.BigAutoField(primary_key=True)
    question = models.ForeignKey(
        Question, on_delete=models.CASCADE, related_name="options"
    )
    text = models.CharField(max_length=512)
    is_correct = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.text[:50]


class TestAttempt(models.Model):
    id = models.BigAutoField(primary_key=True)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="test_attempts",
    )
    test = models.ForeignKey(Test, on_delete=models.CASCADE, related_name="attempts")
    score = models.DecimalField(max_digits=5, decimal_places=2, default=0)  # 0-100 %
    started_at = models.DateTimeField(auto_now_add=True)
    finished_at = models.DateTimeField(null=True, blank=True)
    passed = models.BooleanField(default=False)

    def __str__(self) -> str:
        return f"{self.user} - {self.test} ({self.score}%)"
