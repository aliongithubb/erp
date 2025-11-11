# NetBitSol ERP - Web Application Setup Guide

## 🎉 Phase 1 React Application Complete!

You now have a fully functional React + TypeScript web application with all Phase 1 features implemented.

## 📁 Project Structure

```
ERP/Web/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── AppLayout.tsx      # Main layout wrapper
│   │   │   ├── Sidebar.tsx        # Navigation sidebar
│   │   │   └── Navbar.tsx         # Top navigation bar
│   │   └── common/
│   │       ├── Button.tsx         # Reusable button component
│   │       ├── Card.tsx           # Card container component
│   │       └── Input.tsx          # Input field component
│   ├── pages/
│   │   ├── auth/
│   │   │   └── Login.tsx          # Login page
│   │   ├── Dashboard.tsx          # Main dashboard
│   │   ├── finance/
│   │   │   ├── Accounts.tsx       # Chart of Accounts
│   │   │   ├── Invoices.tsx      # Invoice management
│   │   │   └── Reports.tsx       # Financial reports
│   │   └── admin/
│   │       └── Users.tsx          # User management
│   ├── services/
│   │   ├── auth.service.ts        # Authentication API service
│   │   ├── finance.service.ts         # Finance API service
│   │   └── admin.service.ts         # Admin API service
│   ├── store/
│   │   ├── slices/
│   │   │   ├── authSlice.ts       # Auth Redux slice
│   │   │   ├── financeSlice.ts    # Finance Redux slice
│   │   │   ├── adminSlice.ts      # Admin Redux slice
│   │   │   └── uiSlice.ts         # UI Redux slice
│   │   ├── hooks.ts               # Typed Redux hooks
│   │   └── index.ts               # Redux store setup
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── utils/
│   │   ├── api.ts                 # Axios API client
│   │   └── constants.ts           # App constants
│   ├── styles/
│   │   └── index.css              # Global styles
│   ├── App.tsx                    # Main app component
│   └── main.tsx                   # Entry point
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── vite.config.ts                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS config
└── postcss.config.js              # PostCSS config
```

## ✨ Features Implemented

### ✅ Authentication
- Login page with form validation
- JWT token management
- Protected routes
- Auto-login on session restore

### ✅ Dashboard
- Financial KPIs display
- Recent activity feed
- Quick action buttons
- Role-based widgets

### ✅ Finance Module
- **Chart of Accounts**: List and manage accounts
- **Invoices**: View and manage customer invoices
- **Reports**: Generate financial reports (Trial Balance, P&L, Balance Sheet)

### ✅ Admin Module
- **Users**: Manage system users
- User listing with roles and status
- Add/Edit/Delete functionality

### ✅ UI Components
- Responsive layout with sidebar navigation
- Dark mode support
- Toast notifications
- Loading states
- Error handling

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. **Navigate to the Web directory**:
```bash
cd ERP/Web
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create environment file** (copy from .env.example):
```bash
cp .env.example .env.local
```

4. **Update .env.local** with your backend API URL:
```
VITE_API_URL=http://localhost:8000/api/v1
```

5. **Start the development server**:
```bash
npm run dev
```

6. **Open your browser**:
Navigate to http://localhost:3000

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Usage

### Login
- Navigate to http://localhost:3000/login
- Use demo credentials (when backend is running)
- Email: admin@netbitsol.com
- Password: demo123

### Dashboard
- View financial KPIs
- See recent activity
- Quick access to common actions

### Finance Module
1. **Chart of Accounts** (`/finance/accounts`)
   - View all accounts
   - Add new accounts
   - Edit/Delete existing accounts

2. **Invoices** (`/finance/invoices`)
   - List all invoices
   - Create new invoices
   - View invoice details
   - Filter by status

3. **Reports** (`/finance/reports`)
   - Generate Trial Balance
   - Generate Profit & Loss statement
   - Generate Balance Sheet
   - Export to PDF/Excel

### Admin Module
1. **Users** (`/admin/users`)
   - List all users
   - Add new users
   - Edit user details
   - Manage user roles

## 🎨 Features

### Dark Mode
- Toggle dark mode via user preference
- Consistent theming across all components
- Tailwind CSS dark mode support

### Responsive Design
- Mobile-friendly layout
- Tablet optimized views
- Desktop-first approach

### Notifications
- Toast notifications for success/error messages
- Positioned at top-right
- Auto-dismissing after 3-4 seconds

## 🔧 Configuration

### Backend API
The app expects the backend API to be running on `http://localhost:8000/api/v1`

Update in `.env.local`:
```
VITE_API_URL=http://localhost:8000/api/v1
```

### Tailwind CSS
Custom configuration in `tailwind.config.js`:
- Custom primary color (blue-500)
- Dark mode support
- Custom breakpoints

### TypeScript
Strict mode enabled with path aliases:
- `@/*` resolves to `./src/*`

## 📦 Dependencies

### Core
- React 18.2
- TypeScript 5.2
- Vite 5.0

### UI & Styling
- Tailwind CSS 3.4
- Lucide React (Icons)
- React Hot Toast (Notifications)

### State Management
- Redux Toolkit 2.0
- React Redux 9.0

### Routing & Forms
- React Router DOM 6.20
- React Hook Form 7.48

### HTTP Client
- Axios 1.6

## 🧪 Testing the Application

### Without Backend (UI Only)
The app will show UI errors when the backend is not running. You can:
1. Mock API responses
2. Use sample data
3. Comment out API calls temporarily

### With Backend
1. Start the Django backend
2. Ensure database is migrated
3. Create a test user
4. Test all flows end-to-end

## 📋 Next Steps

1. **Connect to Backend**: Make sure the Django backend is running
2. **Test Authentication**: Login with valid credentials
3. **Test All Pages**: Navigate through all modules
4. **Customize**: Modify styling and components as needed
5. **Add Features**: Implement remaining Phase 1 features if needed

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Run type checking
npm run type-check
```

## 📚 Documentation

- **README.md**: Project overview and setup
- **This file**: Quick start guide
- **Code comments**: Inline documentation in components

## ✅ Phase 1 Complete!

Your React web application is ready for Phase 1 with:
- ✅ Core Platform UI
- ✅ Authentication
- ✅ Finance & Accounting Module
- ✅ Admin Module
- ✅ Responsive Design
- ✅ Dark Mode Support

Enjoy building with NetBitSol ERP!

