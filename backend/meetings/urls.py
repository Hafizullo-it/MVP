from django.urls import path

from .views import MeetingListCreateView, MeetingUpdateView


urlpatterns = [
    path("meetings", MeetingListCreateView.as_view(), name="meetings_list_create"),
    path("meetings/<int:id>", MeetingUpdateView.as_view(), name="meeting_detail_update"),
]
