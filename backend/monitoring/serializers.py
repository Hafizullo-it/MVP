from rest_framework import serializers

from accounts.models import User
from courses.models import Course
from tests_app.models import TestAttempt
from .models import EmployeeProgress


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "full_name", "email", "department", "position")


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ("id", "title")


class EmployeeMonitoringSerializer(serializers.ModelSerializer):
    employee = EmployeeSerializer(source="user", read_only=True)
    course = CourseSerializer(read_only=True)
    average_test_score = serializers.SerializerMethodField()
    last_test_score = serializers.SerializerMethodField()

    class Meta:
        model = EmployeeProgress
        fields = (
            "employee",
            "course",
            "progress_percent",
            "status",
            "risk_level",
            "last_activity_at",
            "average_test_score",
            "last_test_score",
        )

    def get_average_test_score(self, obj):
        attempts = TestAttempt.objects.filter(
            user=obj.user,
            test__course=obj.course,
        )
        if not attempts.exists():
            return None
        total = sum(a.score for a in attempts)
        return round(total / attempts.count(), 2)

    def get_last_test_score(self, obj):
        attempt = (
            TestAttempt.objects.filter(user=obj.user, test__course=obj.course)
            .order_by("-finished_at", "-started_at")
            .first()
        )
        if not attempt:
            return None
        return attempt.score
