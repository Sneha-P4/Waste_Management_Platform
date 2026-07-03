from rest_framework import serializers
from .models import WasteReport, TaskAssignment

class WasteReportSerializer(serializers.ModelSerializer):
    reporter_username = serializers.ReadOnlyField(source='reporter.username')
    class Meta:
        model = WasteReport
        fields = '__all__'
        read_only_fields = ('reporter', 'status', 'created_at', 'updated_at')

class TaskAssignmentSerializer(serializers.ModelSerializer):
    worker_username = serializers.ReadOnlyField(source='worker.username')
    class Meta:
        model = TaskAssignment
        fields = '__all__'
        read_only_fields = ('assigned_at',)
