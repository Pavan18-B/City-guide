from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from .models import Place, Review, EmergencyContact
from .serializers import PlaceSerializer, ReviewSerializer, EmergencyContactSerializer

class HealthCheckView(APIView):
    def get(self, request):
        return Response({
            'status': 'online',
            'framework': 'Django REST Framework',
            'city': 'Madanapalle'
        })

class PlaceListView(APIView):
    def get(self, request):
        category = request.GET.get('category', None)
        search = request.GET.get('search', None)
        min_rating = request.GET.get('min_rating', None)
        sort_by = request.GET.get('sort', 'rating-desc')

        queryset = Place.objects.all()

        if category and category != 'all':
            queryset = queryset.filter(category=category)

        if min_rating:
            try:
                queryset = queryset.filter(rating__gte=float(min_rating))
            except ValueError:
                pass

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(info__icontains=search) |
                Q(address__icontains=search)
            )

        if sort_by == 'name-asc':
            queryset = queryset.order_by('name')
        else:
            queryset = queryset.order_by('-rating', 'name')

        serializer = PlaceSerializer(queryset, many=True)
        return Response(serializer.data)

class PlaceDetailView(APIView):
    def get(self, request, place_id):
        try:
            place = Place.objects.get(place_id=place_id)
            serializer = PlaceSerializer(place)
            return Response(serializer.data)
        except Place.DoesNotExist:
            return Response({'error': 'Place not found'}, status=status.HTTP_404_NOT_FOUND)

class AddReviewView(APIView):
    def post(self, request, place_id):
        try:
            place = Place.objects.get(place_id=place_id)
            author = request.data.get('author', 'Verified Resident')
            text = request.data.get('text', '')
            rating = float(request.data.get('rating', 5.0))

            if not text.strip():
                return Response({'error': 'Review text is required'}, status=status.HTTP_400_BAD_REQUEST)

            review = Review.objects.create(
                place=place,
                author=author.strip() or 'Verified Resident',
                text=text.strip(),
                rating=rating
            )
            serializer = ReviewSerializer(review)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        except Place.DoesNotExist:
            return Response({'error': 'Place not found'}, status=status.HTTP_404_NOT_FOUND)

class EmergencyContactListView(APIView):
    def get(self, request):
        contacts = EmergencyContact.objects.all()
        serializer = EmergencyContactSerializer(contacts, many=True)
        return Response(serializer.data)
