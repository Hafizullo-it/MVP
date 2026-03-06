from django.urls import path

from .views import CourseListCreateView, CourseDetailView, LessonListCreateView


urlpatterns = [
    # Courses
    path("courses", CourseListCreateView.as_view(), name="courses_list_create"),
    path("courses/<int:id>", CourseDetailView.as_view(), name="course_detail"),
    # Lessons
    path("lessons", LessonListCreateView.as_view(), name="lessons_list_create"),
]
