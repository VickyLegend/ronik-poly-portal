from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    # Auth
    path('register/',        views.register,        name='register'),
    path('login/',           views.login,            name='login'),
    path('token/refresh/',   TokenRefreshView.as_view(), name='token_refresh'),
    path('change-password/', views.change_password, name='change_password'),

    # Profiles
    path('student/profile/', views.student_profile, name='student_profile'),
    path('staff/profile/',   views.staff_profile,   name='staff_profile'),
]
