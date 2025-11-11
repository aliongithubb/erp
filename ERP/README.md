# NetBitSol ERP - Unified Business Management Platform

## Overview
A comprehensive, modular business management platform that scales from small businesses to large enterprises. NetBitSol unifies finance, operations, sales/CRM, HR, projects, inventory, and analytics — accessible via desktop, browser, and mobile devices.

## Project Structure
```
ERP/
├── Backend/     # Django REST API
├── Web/         # React Web Application
├── Desktop/     # Electron Desktop Client
├── Mobile/      # React Native Mobile Apps
└── README.md    # This file
```

## Target Platforms
- **Web**: Browser-based web application (responsive)
- **Desktop**: Native desktop client for Windows/macOS
- **Mobile**: Native apps for iOS and Android
- **Backend**: RESTful API serving all platforms

## Phase 1 Scope (MVP - 0-6 months)

### ✅ Core Platform
- Multi-tenant SaaS architecture
- User authentication & authorization (RBAC)
- JWT-based session management
- Audit logging
- Email and push notifications
- Tenant management

### ✅ Finance & Accounting Module
- Chart of Accounts
- General Ledger
- Sales Invoices
- Payments (AP/AR)
- Financial Reports (Trial Balance, P&L, Balance Sheet)
- Basic tax handling (VAT/GST)

### ✅ Web App Foundation
- Dashboard with role-based widgets
- Navigation structure
- Finance module UI
- Admin panel

### ✅ Mobile App Skeleton
- Login/Authentication
- Dashboard overview
- Basic finance features
- Push notifications

### ✅ Desktop App Skeleton
- Multi-window support
- Offline mode
- Enhanced UI/UX for power users

### ✅ SaaS Infrastructure
- Cloud deployment (AWS/Azure)
- CI/CD pipeline
- Monitoring (Prometheus, Grafana)
- Security (HTTPS, encryption)

### ✅ Beta Program
- Pilot with 10-20 SMBs
- Feedback collection
- Usability testing

## Technology Stack

### Backend
- **Framework**: Django (Django REST Framework)
- **Database**: PostgreSQL
- **Caching**: Redis
- **Queue**: RabbitMQ
- **Auth**: JWT + OAuth2 (Google SSO)
- **Monitoring**: Prometheus + Grafana + ELK

### Web
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State**: Redux Toolkit
- **Charts**: Recharts

### Desktop
- **Framework**: Electron
- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS

### Mobile
- **Framework**: React Native
- **Navigation**: React Navigation
- **Push**: Firebase Cloud Messaging

### DevOps
- **Container**: Docker
- **Orchestration**: Kubernetes (EKS/AKS)
- **CI/CD**: GitHub Actions
- **Storage**: AWS S3 / Azure Blob

## Key Features

### Current (Phase 1)
- ✅ Multi-tenant platform
- ✅ Role-based access control
- ✅ Finance & Accounting module
- ✅ Multi-platform access (Web/Desktop/Mobile)

### Future (Phase 2-4)
- 🔄 Sales & CRM module
- 🔄 Inventory & Supply Chain module
- 🔄 Projects & Service Management
- 🔄 HR & Payroll module
- 🔄 Advanced Analytics & BI
- 🔄 Workflow automation engine
- 🔄 Offline mobile capabilities
- 🔄 On-premises deployment

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Redis
- RabbitMQ

### Quick Start

#### Backend
```bash
cd Backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

#### Web App
```bash
cd Web
npm install
npm run dev
```

#### Desktop App
```bash
cd Desktop
npm install
npm run dev
```

#### Mobile App
```bash
cd Mobile
npm install
cd ios && pod install && cd ..
npm run ios  # or npm run android
```

## API Documentation
API endpoints are available at:
- **Development**: http://localhost:8000/api/v1/
- **Production**: https://api.netbitsol.com/api/v1/

See `/Backend/README.md` for detailed API documentation.

## Performance Targets
- API response time: < 500ms
- Web dashboard load: < 2 seconds
- Mobile app launch: < 2 seconds
- Platform uptime: 99.9%
- Concurrent users: 200+ per tenant

## Security
- HTTPS/TLS 1.2+ encryption
- JWT token-based authentication
- Encryption at rest (AES-256)
- Role-based access control
- Audit logging
- Regular security audits

## Licensing & Pricing

### Starter (SMB)
- Up to 50 users
- Core + one extra module
- SaaS hosting
- Basic support

### Growth
- Up to 200 users
- Core + 2-3 modules
- SaaS hosting
- Custom branding
- Premium support

### Enterprise
- Unlimited users
- All modules
- On-premises or private cloud
- Advanced analytics
- 24×7 support
- Dedicated instance

## Support
- **Documentation**: /docs (coming soon)
- **Issues**: GitHub Issues
- **Beta Program**: Dedicated Slack channel

## Roadmap

### Phase 1 (0-6 months) - MVP ✅
- Core platform + Finance module
- Web, Desktop, Mobile skeletons
- Beta testing

### Phase 2 (6-12 months)
- CRM & Sales module
- Inventory & Supply Chain module
- Mobile offline mode
- Workflow automation

### Phase 3 (12-18 months)
- Projects & Service Management
- HR & Payroll module
- Desktop client enhancements
- Advanced Analytics

### Phase 4 (18-24 months)
- On-premises deployment
- Extensive integrations
- AI/ML features
- Global localization

## Contributing
This is a private project. For contributors, please follow the coding standards defined in each sub-project.

## License
Proprietary - NetBitSol © 2024

