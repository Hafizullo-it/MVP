from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import EmployeeProfile
from courses.models import Course
from meetings.models import Meeting
from tests_app.models import Test


User = get_user_model()


class UserShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "full_name", "email", "department", "position")


class CourseShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ("id", "title", "description")


class EmployeeProfileSerializer(serializers.ModelSerializer):
    user = UserShortSerializer(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        source="user",
        queryset=User.objects.all(),
        write_only=True,
    )
    mentor = UserShortSerializer(read_only=True)
    mentor_id = serializers.PrimaryKeyRelatedField(
        source="mentor",
        queryset=User.objects.all(),
        write_only=True,
        required=False,
        allow_null=True,
    )
    manager = UserShortSerializer(read_only=True)
    manager_id = serializers.PrimaryKeyRelatedField(
        source="manager",
        queryset=User.objects.all(),
        write_only=True,
        required=False,
        allow_null=True,
    )
    assigned_courses = CourseShortSerializer(many=True, read_only=True)
    assigned_course_ids = serializers.PrimaryKeyRelatedField(
        source="assigned_courses",
        many=True,
        queryset=Course.objects.all(),
        write_only=True,
        required=False,
    )

    class Meta:
        model = EmployeeProfile
        fields = (
            "id",
            "user",
            "user_id",
            "mentor",
            "mentor_id",
            "manager",
            "manager_id",
            "assigned_courses",
            "assigned_course_ids",
            "hire_date",
            "probation_end_date",
            "notes",
        )


class MeetingShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = Meeting
        fields = ("id", "scheduled_at", "topic", "status")


class TestShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = Test
        fields = ("id", "title", "course", "question_count", "difficulty", "is_published")


class EmployeeDashboardSerializer(serializers.Serializer):
    """
    Агрегированный дашборд для сотрудника.
    """

    user = UserShortSerializer()
    courses = CourseShortSerializer(many=True)
    tests = TestShortSerializer(many=True)
    upcoming_meetings = MeetingShortSerializer(many=True)
    stats = serializers.DictField()

