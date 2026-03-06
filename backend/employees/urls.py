from django.urls import path

from .views import (
    EmployeeProfileListCreateView,
    EmployeeProfileDetailView,
    EmployeeDashboardView,
)


urlpatterns = [
    path(
        "employees/profiles",
        EmployeeProfileListCreateView.as_view(),
        name="employee_profiles_list_create",
    ),
    path(
        "employees/profiles/<int:id>",
        EmployeeProfileDetailView.as_view(),
        name="employee_profile_detail",
    ),
    path(
        "employees/me/dashboard",
        EmployeeDashboardView.as_view(),
        name="employee_dashboard",
    ),
]

