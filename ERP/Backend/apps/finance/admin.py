from django.contrib import admin
from .models import Account, Invoice, InvoiceItem, Payment


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = ('code', 'name', 'type', 'current_balance', 'is_active')
    search_fields = ('code', 'name')
    list_filter = ('type', 'is_active')


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = ('invoice_number', 'customer_name', 'date', 'due_date', 'total', 'status', 'created_by')
    search_fields = ('invoice_number', 'customer_name', 'customer_email')
    list_filter = ('status', 'date', 'created_at')
    readonly_fields = ('created_at', 'updated_at')


@admin.register(InvoiceItem)
class InvoiceItemAdmin(admin.ModelAdmin):
    list_display = ('invoice', 'description', 'quantity', 'unit_price', 'amount')
    list_filter = ('invoice',)


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('payment_date', 'party_name', 'amount', 'payment_method', 'type', 'created_by')
    search_fields = ('party_name', 'reference_number')
    list_filter = ('type', 'payment_method', 'payment_date', 'created_at')
    readonly_fields = ('created_at', 'updated_at')

