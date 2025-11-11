# NetBitSol ERP - Complete Project Setup

## 🎉 Phase 1 Complete: React + Django Backend

You now have a complete Phase 1 ERP system with React frontend and Django backend!

## Project Structure

```
ERP/
├── Backend/          # Django REST API
│   ├── erp/         # Main Django project
│   ├── apps/        # Django apps (core, finance)
│   ├── requirements.txt
│   ├── manage.py
│   └── README.md
│
└── Web/             # React Web Application
    ├── src/         # Source code
    ├── package.json
    └── README.md
```

## 🚀 Quick Start

### Terminal 1: Backend
```bash
cd ERP/Backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your PostgreSQL credentials
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Terminal 2: React App
```bash
cd ERP/Web
npm install
echo "VITE_API_URL=http://localhost:8000/api/v1" > .env.local
npm run dev
```

### Access the Application
- **React App**: http://localhost:3000
- **Django Admin**: http://localhost:8000/admin
- **API Docs**: http://localhost:8000/swagger

## Features Implemented

### Backend (Django)
✅ User authentication with JWT
✅ Multi-tenant architecture
✅ Chart of Accounts
✅ Invoices management
✅ Payments tracking
✅ Financial reports
✅ User roles & permissions
✅ Audit logging
✅ RESTful API
✅ Swagger documentation

### Frontend (React)
✅ Login page with JWT
✅ Dashboard with KPIs
✅ Chart of Accounts UI
✅ Invoices management UI
✅ Payments UI
✅ Financial reports UI
✅ Admin panel (Users, Roles)
✅ Responsive design
✅ Dark mode support
✅ CORS configured

## Connection Guide

See detailed connection instructions in:
- **Backend**: `ERP/Backend/CONNECTION_GUIDE.md`
- **React**: `ERP/Web/SETUP.md`

## Default Credentials

After creating superuser:
- Email: The email you entered during `createsuperuser`
- Password: The password you entered during `createsuperuser`

## Testing the Application

### 1. Login Test
- Go to http://localhost:3000/login
- Use your superuser credentials
- You should be redirected to dashboard

### 2. API Test
- Go to http://localhost:8000/swagger/
- Click "Authorize"
- Login via the API to get JWT token
- Test any endpoint

### 3. Create Test Data
```bash
python manage.py shell
```

```python
from apps.core.models import User
from apps.finance.models import Account, Invoice

# Create account
acc = Account.objects.create(
    code='100',
    name='Cash',
    type='ASSET',
    current_balance=10000
)

# Create invoice
user = User.objects.first()
inv = Invoice.objects.create(
    invoice_number='INV-001',
    customer_name='Test Customer',
    date='2024-01-15',
    due_date='2024-02-15',
    sub_total=1000,
    total=1200,
    tax_rate=20,
    tax_amount=200,
    created_by=user
)
```

## Configuration

### Backend (.env)
```env
SECRET_KEY=your-secret-key
DEBUG=True
DB_NAME=netbitsol
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:8000/api/v1
```

## Development Workflow

1. **Backend Changes**
   - Edit Django models, views, serializers
   - Run migrations: `python manage.py makemigrations && python manage.py migrate`
   - Restart server if needed

2. **Frontend Changes**
   - Edit React components, pages
   - Changes hot-reload automatically
   - Build for production: `npm run build`

3. **Both Running**
   - Backend at http://localhost:8000
   - Frontend at http://localhost:3000
   - Changes reflected immediately

## Production Deployment

### Backend
1. Set DEBUG=False
2. Configure proper database
3. Set up static files
4. Deploy to server (AWS, Azure, etc.)

### Frontend
1. Build: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Update API URL for production

## API Endpoints

### Authentication
- `POST /api/v1/auth/login/` - Login
- `POST /api/v1/auth/logout/` - Logout
- `POST /api/v1/auth/refresh/` - Refresh token

### Users
- `GET /api/v1/users/` - List users
- `POST /api/v1/users/` - Create user
- `GET /api/v1/users/me/` - Current user

### Finance
- `GET /api/v1/accounts/` - Chart of accounts
- `GET /api/v1/invoices/` - List invoices
- `GET /api/v1/payments/` - List payments
- `GET /api/v1/reports/*` - Financial reports

See full documentation at http://localhost:8000/swagger/

## Next Steps

1. Test all authentication flows
2. Create sample financial data
3. Test all CRUD operations
4. Implement remaining Phase 1 features
5. Add error handling
6. Optimize queries
7. Add unit tests
8. Prepare for Phase 2

## Support

For issues:
1. Check Django logs
2. Check browser console
3. Check Network tab in DevTools
4. Review error messages
5. Check database connection

## Success Checklist

- [ ] Backend running successfully
- [ ] React app running successfully
- [ ] Can login to React app
- [ ] API calls working
- [ ] Dashboard showing
- [ ] Can navigate all pages
- [ ] Swagger documentation accessible
- [ ] PostgreSQL database connected
- [ ] Migrations applied
- [ ] No console errors

## Phase 2 Preview

Coming in Phase 2:
- CRM module (Leads, Opportunities)
- Inventory module (Products, Stock)
- Mobile offline capabilities
- Workflow automation
- Advanced analytics

---

**Happy Coding! 🚀**

