from django.db import models
from django.conf import settings


class EmployeeProfile(models.Model):
    """
    Дополнительные данные о сотруднике:
    - привязка к ментору/менеджеру
    - назначенные курсы
    """

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="employee_profile",
    )
    mentor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="mentees",
    )
    manager = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="managed_employees",
    )
    assigned_courses = models.ManyToManyField(
        "courses.Course",
        related_name="assigned_employees",
        blank=True,
    )
    hire_date = models.DateField(null=True, blank=True)
    probation_end_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)

    def __str__(self) -> str:
        return f"Profile for {self.user}"
