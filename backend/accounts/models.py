from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models


class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Email is required')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', 'admin')
        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = [
        ('student', 'Student'),
        ('staff',   'Staff'),
        ('admin',   'Admin'),
    ]

    email      = models.EmailField(unique=True)
    first_name = models.CharField(max_length=100)
    last_name  = models.CharField(max_length=100)
    role       = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    is_active  = models.BooleanField(default=True)
    is_staff   = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    objects = UserManager()

    USERNAME_FIELD  = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']

    def __str__(self):
        return f'{self.email} ({self.role})'


class StudentProfile(models.Model):
    user             = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    matric_number    = models.CharField(max_length=30, unique=True)
    department       = models.CharField(max_length=100)
    faculty          = models.CharField(max_length=100)
    programme        = models.CharField(max_length=50, default='National Diploma (ND)')
    entry_year       = models.CharField(max_length=4)
    phone            = models.CharField(max_length=15, blank=True)
    gender           = models.CharField(max_length=10, blank=True)
    state_of_origin  = models.CharField(max_length=50, blank=True)
    passport_photo   = models.ImageField(upload_to='passports/', blank=True, null=True)

    def __str__(self):
        return f'{self.matric_number} — {self.user.get_full_name()}'


class StaffProfile(models.Model):
    user       = models.OneToOneField(User, on_delete=models.CASCADE, related_name='staff_profile')
    staff_id   = models.CharField(max_length=30, unique=True)
    department = models.CharField(max_length=100)
    position   = models.CharField(max_length=100, blank=True)
    phone      = models.CharField(max_length=15, blank=True)

    def __str__(self):
        return f'{self.staff_id} — {self.user.get_full_name()}'