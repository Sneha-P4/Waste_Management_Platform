from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import WasteReport, TaskAssignment
from .serializers import WasteReportSerializer, TaskAssignmentSerializer

class WasteReportViewSet(viewsets.ModelViewSet):
    queryset = WasteReport.objects.all().order_by('-created_at')
    serializer_class = WasteReportSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(reporter=self.request.user)

    @action(detail=True, methods=['post'])
    def assign_worker(self, request, pk=None):
        if not request.user.is_superuser and request.user.role != 'ADMIN':
            return Response({"error": "Only admins can assign tasks."}, status=status.HTTP_403_FORBIDDEN)
        
        report = self.get_object()
        worker_id = request.data.get('worker_id')
        
        try:
            assignment, created = TaskAssignment.objects.get_or_create(report=report, worker_id=worker_id)
            report.status = 'ASSIGNED'
            report.save()
            return Response(TaskAssignmentSerializer(assignment).data)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        report = self.get_object()
        
        # Check authorization: Admin or Assigned Worker
        is_admin = request.user.is_superuser or request.user.role == 'ADMIN'
        is_assigned_worker = TaskAssignment.objects.filter(report=report, worker=request.user).exists()

        
        if not is_admin and not is_assigned_worker:
            return Response({"error": "You are not authorized to update this report's status."}, status=status.HTTP_403_FORBIDDEN)

        new_status = request.data.get('status')
        if new_status not in ['PENDING', 'ASSIGNED', 'CLEANED']:
            return Response({"error": "Invalid status."}, status=status.HTTP_400_BAD_REQUEST)
        
        report.status = new_status
        # Use .get() or access from request.FILES for images
        cleaned_image = request.data.get('cleanedImage') or request.FILES.get('cleanedImage') or request.data.get('cleaned_image') or request.FILES.get('cleaned_image')
        if cleaned_image:
            report.cleaned_image = cleaned_image
        report.save()
        return Response({'status': report.status})
