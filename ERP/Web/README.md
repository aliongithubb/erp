# NetBitSol ERP - Web Application

## Overview
The web application for NetBitSol ERP, accessible via modern browsers on desktop and laptop devices.

## Technology Stack
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## Phase 1 Features

### Core Platform UI
- ✅ Multi-tenant login/authentication
- ✅ Dashboard with role-based widgets
- ✅ User management interface
- ✅ Navigation by module (Finance, Admin)
- ✅ Responsive layout
- ✅ Dark mode support

### Finance & Accounting UI
- ✅ Chart of Accounts management
- ✅ Invoice listing and management
- ✅ Payment recording interface
- ✅ Financial reports viewer
- ✅ Dashboard with financial KPIs

### Design System
- ✅ Responsive layout (desktop-first, mobile-friendly)
- ✅ Light & Dark mode support
- ✅ Card-based design
- ✅ Consistent styling with Tailwind CSS

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Environment Variables
Create `.env.local`:
```
VITE_API_URL=http://localhost:8000/api/v1
```

## Project Structure
```
src/
├── components/      # Reusable UI components
│   ├── Layout/     # App layout components
│   └── common/     # Common components (Button, Input, Card)
├── pages/          # Page components
│   ├── auth/       # Authentication pages
│   ├── finance/    # Finance module pages
│   └── admin/      # Admin pages
├── services/       # API service layer
├── store/          # Redux store and slices
├── types/          # TypeScript type definitions
├── utils/           # Utility functions
├── styles/          # Global styles
└── App.tsx         # Main app component
```

## Available Scripts

- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Key Features

### Dashboard
- Role-based widget layout
- Financial KPI cards
- Pending invoices summary
- Recent activity feed
- Quick action buttons

### Navigation Structure
```
Dashboard
├── Finance
│   ├── Chart of Accounts
│   ├── Invoices
│   ├── Payments
│   └── Reports
└── Admin
    ├── Users
    ├── Roles
    └── Audit Logs
```

## Component Architecture
- **Layout Components**: AppLayout, Sidebar, Navbar
- **Common Components**: Button, Input, Card
- **Pages**: Route-based page components
- **Forms**: Invoice, Payment, Account forms
- **Tables**: Data tables with sorting/pagination

## Routing

### Public Routes
- `/login` - Login page

### Private Routes (Requires Authentication)
- `/dashboard` - Main dashboard
- `/finance/accounts` - Chart of Accounts
- `/finance/invoices` - Invoice management
- `/finance/reports` - Financial reports
- `/admin/users` - User management

## State Management

Uses Redux Toolkit for state management with the following slices:
- **authSlice**: Authentication and user data
- **financeSlice**: Accounts, invoices, payments
- **adminSlice**: Users, roles, audit logs
- **uiSlice**: UI state (sidebar, theme, notifications)

## API Integration

All API calls go through the `api` client defined in `src/utils/api.ts`. The client:
- Automatically adds auth tokens to requests
- Handles errors and shows toast notifications
- Intercepts 401 responses to redirect to login

Services:
- `authService`: Authentication endpoints
- `financeService`: Finance module endpoints
- `adminService`: Admin module endpoints

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Dark Mode

Dark mode is toggled via Redux state and persists in local storage. The theme applies automatically using Tailwind's dark mode class.

## Future Enhancements
- CRM module UI (Leads, Opportunities)
- Inventory module UI (Products, Stock)
- Projects module UI (Kanban, Gantt)
- HR module UI (Employee management)
- Advanced analytics dashboards
- Drag-and-drop workflow builder
- Real-time collaboration features

## Development Notes

### Adding a New Page
1. Create the component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation item in `src/components/Layout/Sidebar.tsx`

### Adding a New API Endpoint
1. Add type definition in `src/types/index.ts`
2. Add service method in appropriate service file
3. Create Redux action in corresponding slice if needed

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow existing patterns for consistency
- Support both light and dark modes
- Use responsive prefixes (sm:, md:, lg:)

## License
Proprietary - NetBitSol © 2024
