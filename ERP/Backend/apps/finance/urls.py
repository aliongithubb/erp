from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AccountViewSet, InvoiceViewSet, PaymentViewSet, ReportViewSet

router = DefaultRouter()
router.register(r'accounts', AccountViewSet, basename='accounts')
router.register(r'invoices', InvoiceViewSet, basename='invoices')
router.register(r'payments', PaymentViewSet, basename='payments')
router.register(r'reports', ReportViewSet, basename='reports')

urlpatterns = [
    path('', include(router.urls)),
]

