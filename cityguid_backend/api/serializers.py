from rest_framework import serializers
from .models import Place, Review, EmergencyContact

class ReviewSerializer(serializers.ModelSerializer):
    date = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = ['id', 'author', 'text', 'rating', 'date']

    def get_date(self, obj):
        return obj.created_at.strftime('%Y-%m-%d')

class PlaceSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='place_id', read_only=True)
    reviews = serializers.SerializerMethodField()

    class Meta:
        model = Place
        fields = [
            'id', 'place_id', 'name', 'info', 'category', 'rating',
            'img', 'address', 'timings', 'contact', 'map', 'reviews'
        ]

    def get_reviews(self, obj):
        reviews_list = [r.text for r in obj.user_reviews.all()]
        return reviews_list

class EmergencyContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergencyContact
        fields = ['id', 'service', 'number', 'icon']
