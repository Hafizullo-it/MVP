from django.db import models
from django.conf import settings


class Announcement(models.Model):
    class AudienceType(models.TextChoices):
        ALL = "all", "All"
        DEPARTMENT = "department", "Department"
        ROLE = "role", "Role"
        USER = "user", "User"

    title = models.CharField(max_length=255)
    message = models.TextField()
    audience_type = models.CharField(
        max_length=32, choices=AudienceType.choices, default=AudienceType.ALL
    )
    # Таргетинг
    target_department = models.CharField(max_length=255, blank=True)
    target_role = models.CharField(max_length=32, blank=True)
    target_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="announcements_targeted",
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="announcements_created",
    )
    scheduled_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.title
