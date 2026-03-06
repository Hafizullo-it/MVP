from django.db import models
from django.conf import settings

from courses.models import Course


class EmployeeProgress(models.Model):
    class Status(models.TextChoices):
        NOT_STARTED = "not_started", "Not started"
        IN_PROGRESS = "in_progress", "In progress"
        COMPLETED = "completed", "Completed"

    class RiskLevel(models.TextChoices):
        GREEN = "green", "Green"
        YELLOW = "yellow", "Yellow"
        RED = "red", "Red"
        GRAY = "gray", "Gray"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="progress_records",
    )
    course = models.ForeignKey(
        Course,
        on_delete=models.CASCADE,
        related_name="employee_progress",
    )
    progress_percent = models.DecimalField(max_digits=5, decimal_places=2, default=0)  # 0-100
    status = models.CharField(
        max_length=32, choices=Status.choices, default=Status.NOT_STARTED
    )
    risk_level = models.CharField(
        max_length=16, choices=RiskLevel.choices, default=RiskLevel.GRAY
    )
    last_activity_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ("user", "course")

    def __str__(self) -> str:
        return f"{self.user} – {self.course} ({self.progress_percent}%)"
