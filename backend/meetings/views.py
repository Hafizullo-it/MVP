from rest_framework import generics, permissions

from .models import Meeting
from .serializers import MeetingSerializer


class MeetingListCreateView(generics.ListCreateAPIView):
    """
    GET /meetings
    POST /meetings
    """

    queryset = Meeting.objects.select_related("employee", "manager", "mentor").all()
    serializer_class = MeetingSerializer
    permission_classes = [permissions.IsAuthenticated]


class MeetingUpdateView(generics.RetrieveUpdateAPIView):
    """
    GET /meetings/{id}
    PUT /meetings/{id}
    """

    queryset = Meeting.objects.select_related("employee", "manager", "mentor").all()
    serializer_class = MeetingSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"
