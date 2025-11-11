import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { setUser } from './store/slices/authSlice';
import { authService } from './services/auth.service';

// Layouts
import AppLayout from './components/Layout/AppLayout';

// Auth Pages
import Login from './pages/auth/Login';

// Dashboard
import Dashboard from './pages/Dashboard';

// Finance Pages
import Accounts from './pages/finance/Accounts';
import Invoices from './pages/finance/Invoices';
import Reports from './pages/finance/Reports';
import FinanceDashboard from './pages/finance/FinanceDashboard';

// Admin Pages
import Users from './pages/admin/Users';

// Private Route Wrapper
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = authService.isAuthenticated();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

// Public Route Wrapper (redirect if already logged in)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = authService.isAuthenticated();
  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" replace />;
}

function App() {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Try to restore user session on app load
    const user = authService.getCurrentUser();
    if (user && !isAuthenticated) {
      dispatch(setUser(user));
    }
  }, [dispatch, isAuthenticated]);

  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Private Routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* Finance Routes */}
        <Route
          path="/finance"
          element={
            <PrivateRoute>
              <AppLayout>
                <FinanceDashboard />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/finance/accounts"
          element={
            <PrivateRoute>
              <AppLayout>
                <Accounts />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/finance/invoices"
          element={
            <PrivateRoute>
              <AppLayout>
                <Invoices />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/finance/reports"
          element={
            <PrivateRoute>
              <AppLayout>
                <Reports />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/users"
          element={
            <PrivateRoute>
              <AppLayout>
                <Users />
              </AppLayout>
            </PrivateRoute>
          }
        />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}

export default App;

