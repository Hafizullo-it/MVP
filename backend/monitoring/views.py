from rest_framework import generics, permissions

from .models import EmployeeProgress
from .serializers import EmployeeMonitoringSerializer


class EmployeeMonitoringListView(generics.ListAPIView):
    """
    GET /monitoring/employees

    Возвращает список прогресса сотрудников по курсам с тестовыми результатами и рисками.
    """

    queryset = (
        EmployeeProgress.objects.select_related("user", "course")
        .all()
        .order_by("user__full_name", "course__title")
    )
    serializer_class = EmployeeMonitoringSerializer
    permission_classes = [permissions.IsAuthenticated]
