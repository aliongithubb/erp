# NetBitSol ERP - Mobile Application

## Overview
The mobile application for NetBitSol ERP, available on iOS and Android, optimized for field operations and on-the-go access.

## Technology Stack
- **Framework**: React Native (or Flutter - TBD)
- **Navigation**: React Navigation
- **State Management**: Redux Toolkit / Zustand
- **HTTP Client**: Axios
- **Secure Storage**: React Native Keychain
- **Offline Support**: AsyncStorage + Sync queue (Phase 2)
- **Push Notifications**: Firebase Cloud Messaging
- **Camera/Scanner**: react-native-camera / expo-camera

## Phase 1 Features
### Core Mobile Features
- ✅ Login/authentication (email + password, SSO future)
- ✅ JWT token management
- ✅ Dashboard with financial KPIs
- ✅ Push notifications setup
- ✅ Secure authentication (biometric future)

### Finance Features (Phase 1)
- ✅ View invoices list
- ✅ Create/view payments
- ✅ Financial dashboard
- ✅ Basic reports viewing

### UI/UX
- ✅ Native look and feel (iOS & Android)
- ✅ Bottom tab navigation
- ✅ Pull-to-refresh
- ✅ Swipe gestures
- ✅ Offline indicator

## Project Structure
```
Mobile/
├── src/
│   ├── screens/      # Screen components
│   ├── components/   # Reusable components
│   ├── navigation/   # Navigation configuration
│   ├── services/     # API services
│   ├── store/        # State management
│   ├── hooks/        # Custom hooks
│   ├── utils/        # Utilities
│   └── types/        # TypeScript types
├── ios/              # iOS native code
├── android/          # Android native code
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- React Native CLI
- Xcode (for iOS)
- Android Studio (for Android)

### Installation
```bash
# Install dependencies
npm install

# For iOS
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests
npm test
```

## Environment Configuration
Create `.env`:
```
API_URL=https://api.netbitsol.com/api/v1
GOOGLE_CLIENT_ID=your_google_client_id
FIREBASE_PROJECT_ID=your_project_id
```

## Phase 1 Screens
1. **Login Screen** - Email/password authentication
2. **Dashboard** - Financial KPIs, pending items, quick actions
3. **Invoices List** - View all invoices with search/filter
4. **Invoice Details** - View invoice PDF, record payment
5. **Payments** - Create new payment, view payment history
6. **Profile** - User settings, logout

## Navigation Structure
```
Tab Navigation:
├── Dashboard (Home)
├── Invoices
├── Payments
└── Profile

Stack Navigation:
- Auth Stack (Login, Register, Forgot Password)
- Main Stack (Dashboard, Details, Forms)
```

## Offline Capability (Phase 2)
- Sync queue for API calls
- Local caching of frequently accessed data
- Conflict resolution for offline edits
- Background sync on network restoration

## Platform-Specific Features
### iOS
- Touch ID / Face ID authentication
- Native iOS navigation patterns
- iOS design guidelines compliance

### Android
- Fingerprint / Face unlock
- Material Design components
- Android back button handling

## Security Features
- Secure token storage (Keychain/Keystore)
- Certificate pinning for API calls
- Biometric authentication support
- Remote wipe capability (enterprise)
- Encrypted local data storage

## Future Enhancements (Phase 2+)
- **CRM Mobile**:
  - Lead capture on the go
  - Opportunity pipeline view
  - Customer contact quick access
- **Inventory Mobile**:
  - Barcode/QR scanner for stock counting
  - Goods receipt/issue entry
  - Warehouse location selection
- **Service Mobile**:
  - Technician assignment dashboard
  - Ticket creation and updates
  - Time tracking
  - Parts usage recording
- **Offline Mode**: Full offline functionality with sync
- **Field Service**: GPS tracking, route optimization
- **AI Features**: Voice-to-text for data entry

## Performance Targets
- App launch time: < 2 seconds
- Screen transition: < 500ms
- API response cache: 5 minutes
- Offline data: 30 days retention

