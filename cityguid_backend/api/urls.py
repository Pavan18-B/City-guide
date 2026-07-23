from django.urls import path
from .views import (
    HealthCheckView,
    PlaceListView,
    PlaceDetailView,
    AddReviewView,
    EmergencyContactListView
)

urlpatterns = [
    path('health/', HealthCheckView.as_view(), name='health-check'),
    path('places/', PlaceListView.as_view(), name='place-list'),
    path('places/<str:place_id>/', PlaceDetailView.as_view(), name='place-detail'),
    path('places/<str:place_id>/reviews/', AddReviewView.as_view(), name='add-review'),
    path('emergency/', EmergencyContactListView.as_view(), name='emergency-list'),
]
