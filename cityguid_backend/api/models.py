from django.db import models

CATEGORY_CHOICES = [
    ('malls', 'Shopping Malls'),
    ('restaurants', 'Restaurants & Dining'),
    ('theaters', 'Movie Theaters'),
    ('busstands', 'Transit & Bus Stands'),
    ('hospitals', 'Hospitals & Care'),
    ('tourist', 'Tourist & Hills'),
    ('colleges', 'Colleges & Study'),
]

class Place(models.Model):
    place_id = models.CharField(max_length=50, unique=True, primary_key=True)
    name = models.CharField(max_length=255)
    info = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    rating = models.FloatField(default=4.0)
    img = models.URLField(max_length=1000)
    address = models.CharField(max_length=255)
    timings = models.CharField(max_length=100)
    contact = models.CharField(max_length=100)
    map = models.URLField(max_length=1000)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-rating', 'name']

    def __str__(self):
        return f"{self.name} ({self.get_category_display()})"

class Review(models.Model):
    place = models.ForeignKey(Place, related_name='user_reviews', on_delete=models.CASCADE)
    author = models.CharField(max_length=100, default='Local Resident')
    text = models.TextField()
    rating = models.FloatField(default=5.0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Review by {self.author} for {self.place.name}"

class EmergencyContact(models.Model):
    service = models.CharField(max_length=200)
    number = models.CharField(max_length=50)
    icon = models.CharField(max_length=100, default='fa-phone')

    def __str__(self):
        return f"{self.service}: {self.number}"
