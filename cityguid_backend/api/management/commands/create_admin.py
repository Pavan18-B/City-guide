from django.core.management.base import BaseCommand
from django.contrib.auth.models import User

class Command(BaseCommand):
    help = "Creates default admin superuser for Django Admin Panel"

    def handle(self, *args, **options):
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser("admin", "admin@madanapalle.com", "admin123")
            self.stdout.write(self.style.SUCCESS("Successfully created superuser (Username: admin, Password: admin123)"))
        else:
            self.stdout.write(self.style.NOTICE("Superuser 'admin' already exists."))
