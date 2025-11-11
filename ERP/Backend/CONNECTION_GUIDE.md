# Connecting React App with Django Backend

## Quick Setup Guide

This guide will help you connect the React web application with the Django backend.

## Prerequisites

- Python 3.10+ installed
- PostgreSQL 14+ installed and running
- Node.js 18+ installed
- Both projects cloned/created

## Step 1: Backend Setup

### 1.1 Navigate to Backend
```bash
cd ERP/Backend
```

### 1.2 Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 1.3 Install Dependencies
```bash
pip install -r requirements.txt
```

### 1.4 Configure Environment
```bash
# Copy example environment file
cp .env.example .env

# Edit .env with your PostgreSQL credentials
nano .env  # or use your preferred editor
```

### 1.5 Create PostgreSQL Database
```bash
# Log into PostgreSQL
sudo -u postgres psql

# Create database
CREATE DATABASE netbitsol;

# Exit
\q
```

### 1.6 Run Migrations
```bash
python manage.py migrate
```

### 1.7 Create Superuser
```bash
python manage.py createsuperuser
# Enter email, first name, last name, password
```

### 1.8 Start Backend Server
```bash
python manage.py runserver
```

The backend API will be running at: **http://localhost:8000**

### 1.9 Verify Backend
- Open http://localhost:8000/swagger/ in your browser
- You should see the API documentation

## Step 2: React App Setup

### 2.1 Navigate to Web Directory
```bash
cd ERP/Web
```

### 2.2 Install Dependencies
```bash
npm install
```

### 2.3 Configure Environment
Create `.env.local` file:
```bash
echo "VITE_API_URL=http://localhost:8000/api/v1" > .env.local
```

### 2.4 Start React Dev Server
```bash
npm run dev
```

The React app will be running at: **http://localhost:3000**

## Step 3: Test Connection

### 3.1 Access React App
Open http://localhost:3000 in your browser

### 3.2 Try to Login
- Email: Use the email you created for superuser
- Password: The password you set

### 3.3 Verify API Calls
Open browser Developer Tools (F12):
- Go to Network tab
- Try to login in the React app
- You should see API calls to http://localhost:8000/api/v1/auth/login/

## Common Issues & Solutions

### Issue 1: CORS Error
**Error**: `Access to fetch at 'http://localhost:8000/api/v1/...' from origin 'http://localhost:3000' has been blocked by CORS policy`

**Solution**: 
1. Check Django settings.py has CORS configured
2. Verify `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000`

### Issue 2: Connection Refused
**Error**: `Failed to fetch` or `Network error`

**Solution**:
1. Ensure Django server is running on port 8000
2. Check if PostgreSQL is running
3. Verify database credentials in .env

### Issue 3: Authentication Fails
**Error**: Login returns 401 Unauthorized

**Solution**:
1. Check if user exists in Django admin
2. Verify password is correct
3. Check Django logs for detailed error

### Issue 4: Module Import Error
**Error**: Django cannot find modules

**Solution**:
```bash
# Make sure you're in the Backend directory
cd ERP/Backend

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

## Testing the Complete Flow

### 1. Create a Test User (Backend)
```bash
python manage.py shell
```

```python
from apps.core.models import User
user = User.objects.create_user(
    email='test@netbitsol.com',
    password='test123',
    first_name='Test',
    last_name='User'
)
exit()
```

### 2. Login in React App
1. Go to http://localhost:3000/login
2. Email: `test@netbitsol.com`
3. Password: `test123`
4. Click Login

### 3. Access Dashboard
If login is successful, you should be redirected to the dashboard.

### 4. Test API Endpoints
In Swagger UI (http://localhost:8000/swagger/):
1. Click "Authorize" button
2. Enter JWT token from login response
3. Test API endpoints

## Development Workflow

### Backend Development
```bash
cd ERP/Backend
source venv/bin/activate
python manage.py runserver
```

### React Development
```bash
cd ERP/Web
npm run dev
```

### Run Both Together
Use two terminal windows:
- Terminal 1: Backend server
- Terminal 2: React dev server

## API Base URL Configuration

### React (.env.local)
```
VITE_API_URL=http://localhost:8000/api/v1
```

### Django (settings.py)
CORS is configured to accept requests from:
- http://localhost:3000
- http://127.0.0.1:3000

## Production Deployment

For production, update:
1. Django settings (DEBUG=False, proper database)
2. React build and deploy
3. CORS allowed origins
4. Environment variables
5. SSL/HTTPS certificates

## Troubleshooting

### Check Backend Logs
```bash
# Django will show logs in terminal
# Look for error messages
```

### Check React Console
1. Open browser DevTools
2. Check Console for errors
3. Check Network tab for failed requests

### Reset Database
```bash
cd ERP/Backend
source venv/bin/activate
python manage.py flush  # Clears all data
python manage.py migrate
python manage.py createsuperuser
```

## Verification Checklist

- [ ] Backend server running on port 8000
- [ ] React app running on port 3000
- [ ] PostgreSQL database created
- [ ] Migrations applied
- [ ] Superuser created
- [ ] .env file configured
- [ ] CORS configured correctly
- [ ] API documentation accessible (Swagger)
- [ ] Login works in React app
- [ ] API calls succeed in browser DevTools

## Next Steps

1. Test all dashboard features
2. Test finance module (accounts, invoices, payments)
3. Test admin module (users, roles)
4. Create sample data for testing
5. Implement remaining features

## Need Help?

- Check Django documentation: https://docs.djangoproject.com/
- Check React documentation: https://react.dev/
- Check DRF documentation: https://www.django-rest-framework.org/

