from django.db import models
from accounts.models import CustomUser

class WasteReport(models.Model):
    id = models.BigAutoField(primary_key=True)
    
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('ASSIGNED', 'Assigned'),
        ('CLEANED', 'Cleaned'),
    )
    reporter = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='reports')
    description = models.TextField()
    location = models.CharField(max_length=255)
    image = models.ImageField(upload_to='waste_images/')
    cleaned_image = models.ImageField(upload_to='cleaned_images/', blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Report {self.id} at {self.location} - {self.status}"

class TaskAssignment(models.Model):
    id = models.BigAutoField(primary_key=True)
    report = models.OneToOneField(WasteReport, on_delete=models.CASCADE, related_name='assignment')
    worker = models.ForeignKey(CustomUser, on_delete=models.CASCADE, limit_choices_to={'role': 'WORKER'})
    assigned_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Task {self.report.id} assigned to {self.worker.username}"
