from django.utils import timezone
from rest_framework import generics, permissions
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import EmployeeProfile
from .serializers import EmployeeProfileSerializer, EmployeeDashboardSerializer
from courses.models import Course
from meetings.models import Meeting
from tests_app.models import Test


class EmployeeProfileListCreateView(generics.ListCreateAPIView):
    """
    GET /employees/profiles
    POST /employees/profiles

    Используется HR для управления сотрудниками, назначения менторов и курсов.
    """

    queryset = EmployeeProfile.objects.select_related("user", "mentor", "manager").all()
    serializer_class = EmployeeProfileSerializer
    permission_classes = [permissions.IsAuthenticated]


class EmployeeProfileDetailView(generics.RetrieveUpdateAPIView):
    """
    GET /employees/profiles/{id}
    PUT/PATCH /employees/profiles/{id}
    """

    queryset = EmployeeProfile.objects.select_related("user", "mentor", "manager").all()
    serializer_class = EmployeeProfileSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"


class EmployeeDashboardView(APIView):
    """
    GET /employees/me/dashboard

    Дашборд сотрудника: назначенные курсы, тесты и ближайшие встречи.
    """

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user

        # Курсы: либо привязанные к профилю, либо по роли сотрудника
        profile = (
            EmployeeProfile.objects.select_related("user")
            .prefetch_related("assigned_courses")
            .filter(user=user)
            .first()
        )

        courses_qs = Course.objects.all()
        if profile and profile.assigned_courses.exists():
            courses_qs = profile.assigned_courses.all()
        elif getattr(user, "role", None):
            courses_qs = Course.objects.filter(target_role=user.role)

        courses_qs = courses_qs.distinct()

        # Тесты по этим курсам
        tests_qs = Test.objects.filter(course__in=courses_qs, is_published=True)

        # Ближайшие встречи
        now = timezone.now()
        meetings_qs = Meeting.objects.filter(
            employee=user,
            scheduled_at__gte=now,
        ).order_by("scheduled_at")[:10]

        data = {
            "user": user,
            "courses": list(courses_qs),
            "tests": list(tests_qs),
            "upcoming_meetings": list(meetings_qs),
            "stats": {
                "total_courses": courses_qs.count(),
                "total_tests": tests_qs.count(),
                "upcoming_meetings_count": meetings_qs.count(),
            },
        }

        serializer = EmployeeDashboardSerializer(data)
        return Response(serializer.data)

