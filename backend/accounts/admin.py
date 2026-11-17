from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, StudentProfile, StaffProfile


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display   = ('email', 'first_name', 'last_name', 'role', 'is_active')
    list_filter    = ('role', 'is_active')
    search_fields  = ('email', 'first_name', 'last_name')
    ordering       = ('-id',)
    fieldsets      = (
        (None,           {'fields': ('email', 'password')}),
        ('Personal',     {'fields': ('first_name', 'last_name')}),
        ('Role & Status',{'fields': ('role', 'is_active', 'is_staff', 'is_superuser')}),
        ('Permissions',  {'fields': ('groups', 'user_permissions')}),
    )
    add_fieldsets  = (
        (None, {
            'classes': ('wide',),
            'fields':  ('email', 'first_name', 'last_name', 'role', 'password1', 'password2'),
        }),
    )


@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display  = ('matric_number', 'get_name', 'department', 'programme', 'entry_year')
    search_fields = ('matric_number', 'user__first_name', 'user__last_name', 'department')
    list_filter   = ('programme', 'entry_year', 'faculty')

    @admin.display(description='Full name')
    def get_name(self, obj):
        return obj.user.get_full_name()


@admin.register(StaffProfile)
class StaffProfileAdmin(admin.ModelAdmin):
    list_display  = ('staff_id', 'get_name', 'department', 'position')
    search_fields = ('staff_id', 'user__first_name', 'user__last_name')

    @admin.display(description='Full name')
    def get_name(self, obj):
        return obj.user.get_full_name()
