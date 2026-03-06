from rest_framework import serializers

from .models import TrainingDocument


class TrainingDocumentSerializer(serializers.ModelSerializer):
    uploaded_by = serializers.ReadOnlyField(source="uploaded_by.id")

    class Meta:
        model = TrainingDocument
        fields = (
            "id",
            "title",
            "description",
            "course",
            "file",
            "uploaded_by",
            "created_at",
        )

