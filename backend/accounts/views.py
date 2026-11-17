from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate, get_user_model

from .models import StudentProfile, StaffProfile
from .serializers import (
    StudentRegisterSerializer,
    ChangePasswordSerializer,
    StudentProfileSerializer,
    StudentProfileUpdateSerializer,
    StaffProfileSerializer,
    StaffProfileUpdateSerializer,
)

User = get_user_model()


# ─── Helpers ──────────────────────────────────────────────────────────────────

def get_tokens(user):
    """Return a fresh access + refresh token pair for a user."""
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access':  str(refresh.access_token),
    }


# ─── Register ─────────────────────────────────────────────────────────────────

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    """
    Student self-registration (5-step form).
    Creates User (role=student) + StudentProfile atomically.
    Returns JWT tokens on success so the frontend can log straight in.
    """
    serializer = StudentRegisterSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    user = serializer.save()
    return Response(
        {
            'message': 'Registration successful.',
            'user': {
                'id':         user.id,
                'email':      user.email,
                'first_name': user.first_name,
                'last_name':  user.last_name,
                'role':       user.role,
            },
            **get_tokens(user),
        },
        status=status.HTTP_201_CREATED,
    )


# ─── Login ────────────────────────────────────────────────────────────────────

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    """
    Login for all roles (student / staff / admin).

    Accepts:
      { "email": "...", "password": "..." }

    Students can also log in with their matric number instead of email.
    Staff can also log in with their staff ID instead of email.

    Returns JWT tokens + basic user info + role so the frontend
    can redirect to the correct dashboard.
    """
    identifier = request.data.get('email', '').strip()
    password   = request.data.get('password', '')

    if not identifier or not password:
        return Response(
            {'detail': 'Email/ID and password are required.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    # Resolve matric number → email
    if not '@' in identifier:
        student_qs = StudentProfile.objects.filter(matric_number=identifier).select_related('user')
        if student_qs.exists():
            identifier = student_qs.first().user.email
        else:
            # Try staff ID
            staff_qs = StaffProfile.objects.filter(staff_id=identifier).select_related('user')
            if staff_qs.exists():
                identifier = staff_qs.first().user.email

    user = authenticate(request, username=identifier, password=password)
    if user is None:
        return Response(
            {'detail': 'Invalid credentials.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    if not user.is_active:
        return Response(
            {'detail': 'This account has been deactivated.'},
            status=status.HTTP_403_FORBIDDEN,
        )

    return Response(
        {
            'user': {
                'id':         user.id,
                'email':      user.email,
                'first_name': user.first_name,
                'last_name':  user.last_name,
                'role':       user.role,
            },
            **get_tokens(user),
        },
        status=status.HTTP_200_OK,
    )


# ─── Change password ──────────────────────────────────────────────────────────

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    """
    Authenticated endpoint — works for any role.
    Body: { current_password, new_password, confirm_password }
    """
    serializer = ChangePasswordSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    user = request.user
    if not user.check_password(serializer.validated_data['current_password']):
        return Response(
            {'current_password': 'Current password is incorrect.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user.set_password(serializer.validated_data['new_password'])
    user.save()
    return Response({'message': 'Password updated successfully.'})


# ─── Student profile ──────────────────────────────────────────────────────────

@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def student_profile(request):
    """
    GET  — returns the logged-in student's full profile.
    PATCH — updates editable fields only.
    Returns 403 if the user is not a student.
    """
    if request.user.role != 'student':
        return Response(
            {'detail': 'Only students can access this endpoint.'},
            status=status.HTTP_403_FORBIDDEN,
        )

    try:
        profile = request.user.student_profile
    except StudentProfile.DoesNotExist:
        return Response(
            {'detail': 'Student profile not found.'},
            status=status.HTTP_404_NOT_FOUND,
        )

    if request.method == 'GET':
        serializer = StudentProfileSerializer(profile)
        return Response(serializer.data)

    # PATCH
    serializer = StudentProfileUpdateSerializer(profile, data=request.data, partial=True)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    serializer.save()
    return Response(StudentProfileSerializer(profile).data)


# ─── Staff profile ────────────────────────────────────────────────────────────

@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def staff_profile(request):
    """
    GET  — returns the logged-in staff member's full profile.
    PATCH — updates editable fields only.
    Returns 403 if the user is not staff or admin.
    """
    if request.user.role not in ('staff', 'admin'):
        return Response(
            {'detail': 'Only staff can access this endpoint.'},
            status=status.HTTP_403_FORBIDDEN,
        )

    try:
        profile = request.user.staff_profile
    except StaffProfile.DoesNotExist:
        return Response(
            {'detail': 'Staff profile not found.'},
            status=status.HTTP_404_NOT_FOUND,
        )

    if request.method == 'GET':
        serializer = StaffProfileSerializer(profile)
        return Response(serializer.data)

    # PATCH
    serializer = StaffProfileUpdateSerializer(profile, data=request.data, partial=True)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    serializer.save()
    return Response(StaffProfileSerializer(profile).data)
