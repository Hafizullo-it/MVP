from django.db import models
from django.conf import settings


class TrainingDocument(models.Model):
    """
    Обучающий документ (PDF/DOCX), загружаемый HR.
    Может быть привязан к курсу.
    """

    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="training_documents",
    )
    file = models.FileField(upload_to="training_docs/")
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="training_documents",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.title
