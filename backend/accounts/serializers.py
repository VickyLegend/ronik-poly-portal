from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import StudentProfile, StaffProfile

User = get_user_model()


# ─── Auth ──────────────────────────────────────────────────────────────────────

class StudentRegisterSerializer(serializers.Serializer):
    """
    Handles the full 5-step student registration form.
    Creates a User (role=student) + StudentProfile in one transaction.
    """
    # User fields
    email      = serializers.EmailField()
    password   = serializers.CharField(write_only=True, min_length=8)
    first_name = serializers.CharField(max_length=100)
    last_name  = serializers.CharField(max_length=100)   # maps to surname

    # StudentProfile fields
    matric_number   = serializers.CharField(max_length=30)
    department      = serializers.CharField(max_length=100)
    faculty         = serializers.CharField(max_length=100)
    programme       = serializers.CharField(max_length=50, default='National Diploma (ND)')
    entry_year      = serializers.CharField(max_length=4)
    phone           = serializers.CharField(max_length=15, required=False, allow_blank=True)
    gender          = serializers.CharField(max_length=10, required=False, allow_blank=True)
    state_of_origin = serializers.CharField(max_length=50, required=False, allow_blank=True)
    passport_photo  = serializers.ImageField(required=False, allow_null=True)

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return value

    def validate_matric_number(self, value):
        if StudentProfile.objects.filter(matric_number=value).exists():
            raise serializers.ValidationError('This matric number is already registered.')
        return value

    def create(self, validated_data):
        # Split out profile fields
        profile_fields = {
            'matric_number':   validated_data.pop('matric_number'),
            'department':      validated_data.pop('department'),
            'faculty':         validated_data.pop('faculty'),
            'programme':       validated_data.pop('programme', 'National Diploma (ND)'),
            'entry_year':      validated_data.pop('entry_year'),
            'phone':           validated_data.pop('phone', ''),
            'gender':          validated_data.pop('gender', ''),
            'state_of_origin': validated_data.pop('state_of_origin', ''),
            'passport_photo':  validated_data.pop('passport_photo', None),
        }

        # Create user
        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name'],
            role='student',
        )

        # Create profile
        StudentProfile.objects.create(user=user, **profile_fields)
        return user


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True)
    new_password     = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True)

    def validate(self, data):
        if data['new_password'] != data['confirm_password']:
            raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})
        return data


# ─── User / Profiles ───────────────────────────────────────────────────────────

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'email', 'first_name', 'last_name', 'role']


class StudentProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model  = StudentProfile
        fields = '__all__'


class StudentProfileUpdateSerializer(serializers.ModelSerializer):
    """Only the fields a student is allowed to edit themselves."""
    first_name = serializers.CharField(source='user.first_name', required=False)
    last_name  = serializers.CharField(source='user.last_name',  required=False)
    email      = serializers.EmailField(source='user.email',      required=False)

    class Meta:
        model  = StudentProfile
        fields = ['first_name', 'last_name', 'email', 'phone', 'state_of_origin', 'passport_photo']

    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})
        # Update User fields
        for attr, value in user_data.items():
            setattr(instance.user, attr, value)
        instance.user.save()
        # Update profile fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance


class StaffProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model  = StaffProfile
        fields = '__all__'


class StaffProfileUpdateSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(source='user.first_name', required=False)
    last_name  = serializers.CharField(source='user.last_name',  required=False)
    email      = serializers.EmailField(source='user.email',      required=False)

    class Meta:
        model  = StaffProfile
        fields = ['first_name', 'last_name', 'email', 'phone', 'position']

    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})
        for attr, value in user_data.items():
            setattr(instance.user, attr, value)
        instance.user.save()
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance
