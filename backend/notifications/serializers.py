from rest_framework import serializers

from .models import Announcement


class AnnouncementSerializer(serializers.ModelSerializer):
    created_by = serializers.ReadOnlyField(source="created_by.id")

    class Meta:
        model = Announcement
        fields = (
            "id",
            "title",
            "message",
            "audience_type",
            "target_department",
            "target_role",
            "target_user",
            "created_by",
            "scheduled_at",
            "created_at",
        )

