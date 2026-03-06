from rest_framework import generics, permissions

from .models import Course, Lesson
from .serializers import CourseSerializer, LessonSerializer


class CourseListCreateView(generics.ListCreateAPIView):
    """
    GET /courses
    POST /courses
    """

    queryset = Course.objects.all().select_related("target_role")
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]


class CourseDetailView(generics.RetrieveAPIView):
    """
    GET /courses/{id}
    """

    queryset = Course.objects.all().select_related("target_role")
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class LessonListCreateView(generics.ListCreateAPIView):
    """
    GET /lessons
    POST /lessons
    Optionally filter by ?course_id= or ?module_id=
    """

    serializer_class = LessonSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = Lesson.objects.all().select_related("module", "module__course")
        course_id = self.request.query_params.get("course_id")
        module_id = self.request.query_params.get("module_id")
        if module_id:
            qs = qs.filter(module_id=module_id)
        if course_id:
            qs = qs.filter(module__course_id=course_id)
        return qs
