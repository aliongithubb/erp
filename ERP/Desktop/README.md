# NetBitSol ERP - Desktop Application

## Overview
The desktop application for NetBitSol ERP, built with Electron, providing a rich client experience for Windows and macOS users.

## Technology Stack
- **Framework**: Electron
- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Window Management**: Electron built-in
- **Auto-updater**: electron-updater
- **Local Storage**: Electron's native storage or SQLite

## Phase 1 Features

### Core Desktop Features
- ✅ Multi-window support
- ✅ System tray integration
- ✅ Auto-update mechanism
- ✅ Offline mode with sync
- ✅ Keyboard shortcuts
- ✅ Drag and drop support
- ✅ Print functionality

### Finance Desktop Features (Phase 1)
- ✅ Chart of Accounts management with tree view
- ✅ Invoice creation with templates
- ✅ Payment recording interface
- ✅ Multi-account transaction entry
- ✅ Advanced filtering and search
- ✅ Batch operations
- ✅ Export to Excel/PDF

### UI/UX
- ✅ Native OS look and feel
- ✅ Menu bar (File, Edit, View, Tools, Help)
- ✅ Toolbar with quick actions
- ✅ Side panel navigation
- ✅ Multi-tab interface (document-style)
- ✅ Resizable panels
- ✅ Custom keyboard shortcuts

## Project Structure
```
Desktop/
├── src/
│   ├── main/         # Electron main process
│   ├── renderer/     # React app
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   └── services/
│   └── shared/       # Shared code
├── public/           # Static assets
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development mode
npm run dev

# Build for production
npm run build

# Build for specific platform
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
```

## Architecture

### Main Process
- Application lifecycle management
- Window creation and management
- System tray integration
- Auto-updater logic
- Native dialogs (file open, print, etc.)
- File system operations
- Background tasks

### Renderer Process
- React-based UI
- API communication
- Local state management
- Offline data caching

## Key Features (Phase 1)

### Window Management
- Multiple document windows
- Window state persistence
- Maximize/minimize/restore
- Always on top option

### Keyboard Shortcuts
- `Ctrl/Cmd + N` - New transaction
- `Ctrl/Cmd + I` - New invoice
- `Ctrl/Cmd + P` - Print
- `Ctrl/Cmd + S` - Save
- `Ctrl/Cmd + F` - Search
- `F5` - Refresh data
- `Ctrl/Cmd + ,` - Settings

### Menus

#### File Menu
- New Invoice
- New Payment
- New Journal Entry
- Open...
- Save
- Export...
- Print...
- Settings
- Exit

#### Edit Menu
- Undo
- Redo
- Cut
- Copy
- Paste
- Find

#### View Menu
- Refresh
- Reset Layout
- Full Screen
- Developer Tools

#### Tools Menu
- Audit Logs
- Database Sync
- Backup Settings
- Import/Export Data

#### Help Menu
- Documentation
- Keyboard Shortcuts
- About
- Check for Updates

## Offline Mode
- Local SQLite database
- Sync queue for pending changes
- Conflict resolution UI
- Manual sync trigger
- Auto-sync on network reconnection

## System Requirements
- **Windows**: 10/11 (64-bit)
- **macOS**: 11+ (Big Sur or later)
- **Linux**: Ubuntu 20.04+ / Fedora 34+
- RAM: 4GB minimum (8GB recommended)
- Disk: 500MB for application

## Auto-Update
- Electron-updater with GitHub releases
- Background update checks
- Optional or mandatory updates
- Update notification to user
- Rollback capability

## Performance Targets
- Launch time: < 3 seconds (cold start)
- Window opening: < 500ms
- Data loading: < 1 second
- Offline operations: < 100ms (local DB)

## Packaging
- **Windows**: NSIS installer (.exe)
- **macOS**: DMG with code signing
- **Linux**: AppImage or .deb package

## Future Enhancements
- Multi-monitor support
- Plugin architecture
- Custom themes
- Advanced reporting builder
- Project management module (Gantt charts)
- Inventory module (advanced warehouse management)
- Full-screen kiosk mode for point-of-sale
- Touch screen support for tablet mode

