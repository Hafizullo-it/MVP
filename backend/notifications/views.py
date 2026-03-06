from rest_framework import generics, permissions
from rest_framework.exceptions import PermissionDenied
from django.db.models import Q

from accounts.models import Role
from .models import Announcement
from .serializers import AnnouncementSerializer


class AnnouncementListCreateView(generics.ListCreateAPIView):
    """
    GET /announcements
    POST /announcements
    """

    serializer_class = AnnouncementSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        base_qs = Announcement.objects.all().order_by("-created_at")

        # Админам показываем все
        if getattr(user, "role", None) and user.role.name == Role.RoleType.ADMIN:
            return base_qs

        # Остальным — только релевантные объявления
        q = Q(audience_type=Announcement.AudienceType.ALL)

        if user.department:
            q |= Q(
                audience_type=Announcement.AudienceType.DEPARTMENT,
                target_department=user.department,
            )

        if getattr(user, "role", None):
            q |= Q(
                audience_type=Announcement.AudienceType.ROLE,
                target_role=user.role.name,
            )

        q |= Q(
            audience_type=Announcement.AudienceType.USER,
            target_user=user,
        )

        return base_qs.filter(q)

    def perform_create(self, serializer):
        user = self.request.user
        if not (
            getattr(user, "role", None)
            and user.role.name == Role.RoleType.ADMIN
            or user.is_staff
            or user.is_superuser
        ):
            raise PermissionDenied("Только администратор может создавать объявления.")

        serializer.save(created_by=user)
