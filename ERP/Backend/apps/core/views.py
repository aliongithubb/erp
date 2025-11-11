from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django.contrib.auth import get_user_model
from django.db.models import Q
from django.utils import timezone
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Tenant, Role, Permission, AuditLog
from .serializers import (
    UserSerializer, TenantSerializer, RoleSerializer,
    PermissionSerializer, LoginSerializer, AuditLogSerializer
)

User = get_user_model()


class AuthViewSet(viewsets.ViewSet):
    """Authentication endpoints"""
    permission_classes = []  # Allow unauthenticated access for login
    
    @action(detail=False, methods=['post'], permission_classes=[])
    def login(self, request):
        """User login endpoint"""
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        
        # Generate tokens
        refresh = RefreshToken.for_user(user)
        access = refresh.access_token
        
        # Update last login
        user.last_login = timezone.now()
        user.save(update_fields=['last_login'])
        
        # Log the login
        AuditLog.objects.create(
            user=user,
            entity='User',
            entity_id=str(user.id),
            action='LOGIN',
            ip_address=request.META.get('REMOTE_ADDR')
        )
        
        return Response({
            'access': str(access),
            'refresh': str(refresh),
            'user': UserSerializer(user).data
        })
    
    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def logout(self, request):
        """User logout endpoint"""
        # In a production app, you would blacklist the token here
        return Response({'message': 'Logged out successfully'})


class UserViewSet(viewsets.ModelViewSet):
    """User management endpoints"""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        qs = super().get_queryset()
        if self.request.user.is_superuser:
            return qs
        # Filter by tenant if multi-tenant is implemented
        return qs
    
    @action(detail=False, methods=['get'])
    def me(self, request):
        """Get current user info"""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def invite(self, request, pk=None):
        """Invite user to tenant"""
        # TODO: Implement user invitation
        return Response({'message': 'Invitation sent'}, status=status.HTTP_200_OK)


class TenantViewSet(viewsets.ModelViewSet):
    """Tenant management endpoints"""
    queryset = Tenant.objects.all()
    serializer_class = TenantSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]


class RoleViewSet(viewsets.ModelViewSet):
    """Role management endpoints"""
    queryset = Role.objects.all()
    serializer_class = RoleSerializer
    permission_classes = [IsAuthenticated]


class PermissionViewSet(viewsets.ReadOnlyModelViewSet):
    """Permission listing endpoints"""
    queryset = Permission.objects.all()
    serializer_class = PermissionSerializer
    permission_classes = [IsAuthenticated]


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    """Audit log endpoints"""
    queryset = AuditLog.objects.all()
    serializer_class = AuditLogSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        qs = super().get_queryset()
        
        # Filter by user if not admin
        if not self.request.user.is_superuser:
            qs = qs.filter(user=self.request.user)
        
        # Filter by entity
        entity = self.request.query_params.get('entity')
        if entity:
            qs = qs.filter(entity=entity)
        
        # Filter by action
        action = self.request.query_params.get('action')
        if action:
            qs = qs.filter(action=action)
        
        return qs

