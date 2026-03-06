from django.urls import path

from .views import TrainingDocumentListCreateView


urlpatterns = [
    path(
        "documents",
        TrainingDocumentListCreateView.as_view(),
        name="training_documents_list_create",
    ),
]

