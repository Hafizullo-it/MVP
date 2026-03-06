from rest_framework import serializers

from .models import Course, Module, Lesson


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = (
            "id",
            "title",
            "description",
            "target_role",
            "created_at",
        )


class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = (
            "id",
            "module",
            "title",
            "lesson_type",
            "content",
            "file",
            "order",
        )

