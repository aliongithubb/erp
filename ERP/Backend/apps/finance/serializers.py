from rest_framework import serializers
from .models import Account, Invoice, InvoiceItem, Payment


class AccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = Account
        fields = ('id', 'code', 'name', 'type', 'parent', 'opening_balance', 'current_balance', 'is_active', 'created_at', 'updated_at')


class InvoiceItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = InvoiceItem
        fields = ('id', 'description', 'quantity', 'unit_price', 'tax_rate', 'amount')


class InvoiceSerializer(serializers.ModelSerializer):
    items = InvoiceItemSerializer(many=True, read_only=True)
    created_by_email = serializers.EmailField(source='created_by.email', read_only=True)
    
    class Meta:
        model = Invoice
        fields = (
            'id', 'invoice_number', 'customer_name', 'customer_email', 'customer_address',
            'date', 'due_date', 'sub_total', 'tax_rate', 'tax_amount', 'total',
            'paid_amount', 'status', 'notes', 'items', 'created_by', 'created_by_email',
            'created_at', 'updated_at'
        )
        read_only_fields = ('created_by', 'created_at', 'updated_at')


class PaymentSerializer(serializers.ModelSerializer):
    created_by_email = serializers.EmailField(source='created_by.email', read_only=True)
    
    class Meta:
        model = Payment
        fields = (
            'id', 'type', 'reference', 'reference_id', 'party_name', 'party_email',
            'amount', 'payment_method', 'payment_date', 'reference_number', 'notes',
            'created_by', 'created_by_email', 'created_at', 'updated_at'
        )
        read_only_fields = ('created_by', 'created_at', 'updated_at')

