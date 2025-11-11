from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Q
from datetime import datetime, timedelta
from decimal import Decimal
from .models import Account, Invoice, InvoiceItem, Payment
from .serializers import (
    AccountSerializer, InvoiceSerializer, InvoiceItemSerializer, PaymentSerializer
)


class AccountViewSet(viewsets.ModelViewSet):
    """Chart of Accounts management"""
    serializer_class = AccountSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Account.objects.filter(is_active=True)
    
    def perform_create(self, serializer):
        serializer.save()


class InvoiceViewSet(viewsets.ModelViewSet):
    """Invoice management"""
    serializer_class = InvoiceSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Invoice.objects.all()
    
    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
    
    @action(detail=True, methods=['get'])
    def pdf(self, request, pk=None):
        """Generate PDF for invoice"""
        invoice = self.get_object()
        # TODO: Implement PDF generation
        return Response({'message': 'PDF generation coming soon'})
    
    @action(detail=False, methods=['get'])
    def summary(self, request):
        """Get invoice summary statistics"""
        total = Invoice.objects.aggregate(total=Sum('total'))['total'] or Decimal('0.00')
        paid = Invoice.objects.aggregate(total=Sum('paid_amount'))['total'] or Decimal('0.00')
        
        return Response({
            'total_invoices': Invoice.objects.count(),
            'total_amount': float(total),
            'paid_amount': float(paid),
            'unpaid_amount': float(total - paid)
        })


class PaymentViewSet(viewsets.ModelViewSet):
    """Payment management"""
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Payment.objects.all()
    
    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class ReportViewSet(viewsets.ViewSet):
    """Financial Reports"""
    permission_classes = [IsAuthenticated]
    
    @action(detail=False, methods=['get'])
    def trialbalance(self, request):
        """Generate Trial Balance"""
        # TODO: Implement trial balance calculation
        return Response({
            'period': request.query_params.get('startDate', ''),
            'data': [],
            'total': 0
        })
    
    @action(detail=False, methods=['get'])
    def pl(self, request):
        """Generate Profit & Loss Statement"""
        # TODO: Implement P&L calculation
        return Response({
            'period': request.query_params.get('startDate', ''),
            'data': [],
            'total': 0
        })
    
    @action(detail=False, methods=['get'])
    def balancesheet(self, request):
        """Generate Balance Sheet"""
        # TODO: Implement balance sheet calculation
        return Response({
            'period': request.query_params.get('endDate', ''),
            'data': [],
            'total': 0
        })
    
    @action(detail=False, methods=['get'])
    def aging(self, request):
        """Generate Aging Report"""
        report_type = request.query_params.get('type', 'receivables')
        
        # TODO: Implement aging calculation
        return Response({
            'type': report_type,
            'data': [],
            'total': 0
        })

