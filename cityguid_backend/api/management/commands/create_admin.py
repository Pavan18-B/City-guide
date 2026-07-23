from django.core.management.base import BaseCommand
from django.contrib.auth.models import User

class Command(BaseCommand):
    help = "Creates or updates superuser with username 'pavankumar' and password 'pavankumar'"

    def handle(self, *args, **options):
        user, created = User.objects.get_or_create(username="pavankumar", defaults={
            "email": "pavankumar@madanapalle.com",
            "is_staff": True,
            "is_superuser": True
        })
        user.set_password("pavankumar")
        user.is_staff = True
        user.is_superuser = True
        user.save()

        if created:
            self.stdout.write(self.style.SUCCESS("Successfully created superuser (Username: pavankumar, Password: pavankumar)"))
        else:
            self.stdout.write(self.style.SUCCESS("Successfully updated superuser password to 'pavankumar' for user 'pavankumar'."))
