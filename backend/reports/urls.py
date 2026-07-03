from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import WasteReportViewSet

router = DefaultRouter()
router.register(r'issues', WasteReportViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
