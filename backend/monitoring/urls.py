from django.urls import path

from .views import EmployeeMonitoringListView


urlpatterns = [
    path(
        "monitoring/employees",
        EmployeeMonitoringListView.as_view(),
        name="monitoring_employees",
    ),
]
