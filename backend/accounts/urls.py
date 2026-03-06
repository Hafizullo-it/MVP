from django.urls import path

from .views import CustomTokenObtainPairView, UserRegistrationView, EmployeeListView


urlpatterns = [
    # JWT login
    path("auth/login/", CustomTokenObtainPairView.as_view(), name="jwt_login"),
    # Registration
    path("auth/register/", UserRegistrationView.as_view(), name="user_register"),
    # Employees list
    path("users/employees/", EmployeeListView.as_view(), name="employees_list"),
]
