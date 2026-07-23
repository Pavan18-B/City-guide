from django.contrib import admin
from .models import Place, Review, EmergencyContact

@admin.register(Place)
class PlaceAdmin(admin.ModelAdmin):
    list_display = ('place_id', 'name', 'category', 'rating', 'address')
    list_filter = ('category', 'rating')
    search_fields = ('name', 'info', 'address')

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('place', 'author', 'rating', 'created_at')
    list_filter = ('rating', 'created_at')
    search_fields = ('author', 'text')

@admin.register(EmergencyContact)
class EmergencyContactAdmin(admin.ModelAdmin):
    list_display = ('service', 'number')
