from django.urls import path

from .views import (
    TestListCreateView,
    TestDetailView,
    TestAttemptCreateView,
    GenerateTestFromDocumentView,
)


urlpatterns = [
    # Tests
    path("tests", TestListCreateView.as_view(), name="tests_list_create"),
    path("tests/<int:id>", TestDetailView.as_view(), name="test_detail"),
    path("tests/<int:id>/attempt", TestAttemptCreateView.as_view(), name="test_attempt"),
    path(
        "tests/generate-from-document",
        GenerateTestFromDocumentView.as_view(),
        name="tests_generate_from_document",
    ),
]
