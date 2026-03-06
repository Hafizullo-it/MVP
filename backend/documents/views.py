from rest_framework import generics, permissions

from .models import TrainingDocument
from .serializers import TrainingDocumentSerializer


class TrainingDocumentListCreateView(generics.ListCreateAPIView):
    """
    GET /documents
    POST /documents

    HR загружает обучающие документы (PDF/DOCX), сотрудники их просматривают.
    """

    queryset = TrainingDocument.objects.select_related("course", "uploaded_by").all()
    serializer_class = TrainingDocumentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        course_id = self.request.query_params.get("course_id")
        if course_id:
            qs = qs.filter(course_id=course_id)
        return qs

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)

