# NetBitSol ERP - Backend API

## Overview
The backend service for the NetBitSol ERP system, providing RESTful APIs for all platform clients (Web, Desktop, Mobile).

## Technology Stack
- **Framework**: Django 4.2
- **API**: Django REST Framework
- **Database**: PostgreSQL
- **Authentication**: JWT (Simple JWT)
- **Documentation**: Swagger/OpenAPI (drf-yasg)
- **CORS**: django-cors-headers

## Phase 1 Features

### Core Platform
- ✅ Multi-tenant SaaS architecture
- ✅ User authentication & authorization (JWT)
- ✅ Role-based access control (RBAC)
- ✅ User management
- ✅ Role and permission management
- ✅ Audit logging
- ✅ Tenant management

### Finance & Accounting
- ✅ Chart of Accounts management
- ✅ Invoice creation and management
- ✅ Payment recording (AP/AR)
- ✅ Financial reports (Trial Balance, P&L, Balance Sheet)
- ✅ Aging reports

## Project Structure
```
Backend/
├── erp/                    # Main Django project
│   ├── settings.py        # Configuration
│   ├── urls.py            # URL routing
│   └── wsgi.py            # WSGI config
├── apps/
│   ├── core/              # Core platform features
│   │   ├── models.py      # User, Tenant, Role, Audit models
│   │   ├── serializers.py # DRF serializers
│   │   ├── views.py       # ViewSets
│   │   └── urls.py        # URL patterns
│   └── finance/           # Finance module
│       ├── models.py      # Account, Invoice, Payment models
│       ├── serializers.py # DRF serializers
│       ├── views.py       # ViewSets
│       └── urls.py        # URL patterns
├── manage.py
├── requirements.txt
└── README.md
```

## Setup Instructions

### Prerequisites
- Python 3.10+
- PostgreSQL 14+
- pip or pipenv

### Installation

1. **Navigate to Backend directory**:
```bash
cd ERP/Backend
```

2. **Create virtual environment**:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Set up environment variables**:
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. **Set up PostgreSQL database**:
```bash
createdb netbitsol
```

6. **Run migrations**:
```bash
python manage.py migrate
```

7. **Create superuser**:
```bash
python manage.py createsuperuser
```

8. **Run development server**:
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/`

## API Documentation

### Interactive API Documentation
- **Swagger UI**: http://localhost:8000/swagger/
- **ReDoc**: http://localhost:8000/redoc/

### API Endpoints

#### Authentication
- `POST /api/v1/auth/login/` - User login
- `POST /api/v1/auth/logout/` - User logout
- `POST /api/v1/auth/refresh/` - Refresh JWT token

#### Users
- `GET /api/v1/users/` - List users
- `POST /api/v1/users/` - Create user
- `GET /api/v1/users/{id}/` - Get user details
- `PUT /api/v1/users/{id}/` - Update user
- `DELETE /api/v1/users/{id}/` - Delete user
- `GET /api/v1/users/me/` - Get current user

#### Roles
- `GET /api/v1/roles/` - List roles
- `POST /api/v1/roles/` - Create role
- `PUT /api/v1/roles/{id}/` - Update role
- `DELETE /api/v1/roles/{id}/` - Delete role

#### Tenants
- `GET /api/v1/tenants/` - List tenants
- `POST /api/v1/tenants/` - Create tenant
- `GET /api/v1/tenants/{id}/` - Get tenant details
- `PUT /api/v1/tenants/{id}/` - Update tenant

#### Chart of Accounts
- `GET /api/v1/accounts/` - List accounts
- `POST /api/v1/accounts/` - Create account
- `GET /api/v1/accounts/{id}/` - Get account details
- `PUT /api/v1/accounts/{id}/` - Update account
- `DELETE /api/v1/accounts/{id}/` - Delete account

#### Invoices
- `GET /api/v1/invoices/` - List invoices
- `POST /api/v1/invoices/` - Create invoice
- `GET /api/v1/invoices/{id}/` - Get invoice details
- `PUT /api/v1/invoices/{id}/` - Update invoice
- `DELETE /api/v1/invoices/{id}/` - Delete invoice
- `GET /api/v1/invoices/{id}/pdf/` - Download invoice PDF
- `GET /api/v1/invoices/summary/` - Get invoice summary

#### Payments
- `GET /api/v1/payments/` - List payments
- `POST /api/v1/payments/` - Create payment
- `GET /api/v1/payments/{id}/` - Get payment details
- `PUT /api/v1/payments/{id}/` - Update payment
- `DELETE /api/v1/payments/{id}/` - Delete payment

#### Reports
- `GET /api/v1/reports/trialbalance/` - Generate Trial Balance
- `GET /api/v1/reports/pl/` - Generate Profit & Loss
- `GET /api/v1/reports/balancesheet/` - Generate Balance Sheet
- `GET /api/v1/reports/aging/` - Generate Aging Report

#### Audit Logs
- `GET /api/v1/audit/` - List audit logs

## Environment Variables

Create a `.env` file in the Backend directory:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True

DB_NAME=netbitsol
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
```

## Database Models

### Core Models
- **User**: Custom user model with email authentication
- **Tenant**: Multi-tenant organization
- **Role**: User roles
- **Permission**: Granular permissions
- **AuditLog**: Audit trail for all actions

### Finance Models
- **Account**: Chart of accounts
- **Invoice**: Sales invoices
- **InvoiceItem**: Invoice line items
- **Payment**: Customer and vendor payments

## Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Login Flow
1. POST `/api/v1/auth/login/` with email and password
2. Receive access and refresh tokens
3. Include access token in Authorization header: `Bearer <token>`
4. Use refresh token to get new access token when expired

### Example Login Request
```json
POST /api/v1/auth/login/
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Example Response
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe"
  }
}
```

## Testing

### Create Test User
```bash
python manage.py shell
```

```python
from apps.core.models import User
user = User.objects.create_user(
    email='test@example.com',
    password='test123',
    first_name='Test',
    last_name='User'
)
```

## Development

### Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### Create New App
```bash
python manage.py startapp apps/myapp
```

### Run Development Server
```bash
python manage.py runserver
```

## Connecting with React App

The Django backend is configured to allow requests from the React app:
- CORS is enabled for `http://localhost:3000`
- JWT authentication is used
- All API endpoints are prefixed with `/api/v1/`

## Deployment

For production deployment:
1. Set `DEBUG=False`
2. Update `SECRET_KEY`
3. Configure proper database
4. Set up static file serving
5. Configure SSL/HTTPS
6. Set up proper CORS origins

## License
Proprietary - NetBitSol © 2024
