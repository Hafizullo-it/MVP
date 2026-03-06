from django.urls import path

from .views import ChatMessageView


urlpatterns = [
    path("chat/message", ChatMessageView.as_view(), name="chat_message"),
]
