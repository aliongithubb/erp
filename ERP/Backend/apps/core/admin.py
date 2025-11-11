from django.contrib import admin
from .models import User, Tenant, Role, Permission, UserTenantRole, AuditLog


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('email', 'first_name', 'last_name', 'is_active', 'date_joined')
    search_fields = ('email', 'first_name', 'last_name')
    list_filter = ('is_active', 'is_staff', 'date_joined')


@admin.register(Tenant)
class TenantAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'domain', 'is_active', 'created_at')
    search_fields = ('name', 'slug', 'domain')


@admin.register(Role)
class RoleAdmin(admin.ModelAdmin):
    list_display = ('name', 'code', 'is_system', 'created_at')
    search_fields = ('name', 'code')


@admin.register(Permission)
class PermissionAdmin(admin.ModelAdmin):
    list_display = ('name', 'code', 'module')
    search_fields = ('name', 'code', 'module')


@admin.register(UserTenantRole)
class UserTenantRoleAdmin(admin.ModelAdmin):
    list_display = ('user', 'tenant', 'role', 'is_active', 'created_at')
    search_fields = ('user__email', 'tenant__name', 'role__name')


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ('user', 'entity', 'action', 'timestamp', 'ip_address')
    search_fields = ('user__email', 'entity', 'action')
    list_filter = ('action', 'timestamp', 'entity')
    readonly_fields = ('timestamp',)

