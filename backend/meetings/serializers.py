from rest_framework import serializers

from accounts.models import User
from .models import Meeting


class UserShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "full_name", "email")


class MeetingSerializer(serializers.ModelSerializer):
    employee = UserShortSerializer(read_only=True)
    manager = UserShortSerializer(read_only=True)
    mentor = UserShortSerializer(read_only=True)

    employee_id = serializers.PrimaryKeyRelatedField(
        source="employee",
        queryset=User.objects.all(),
        write_only=True,
    )
    manager_id = serializers.PrimaryKeyRelatedField(
        source="manager",
        queryset=User.objects.all(),
        write_only=True,
        required=False,
        allow_null=True,
    )
    mentor_id = serializers.PrimaryKeyRelatedField(
        source="mentor",
        queryset=User.objects.all(),
        write_only=True,
        required=False,
        allow_null=True,
    )

    class Meta:
        model = Meeting
        fields = (
            "id",
            "employee",
            "manager",
            "mentor",
            "employee_id",
            "manager_id",
            "mentor_id",
            "scheduled_at",
            "topic",
            "notes_before",
            "notes_after",
            "status",
            "created_at",
            "updated_at",
        )

