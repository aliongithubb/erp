import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  DollarSign, 
  FileText, 
  CreditCard, 
  TrendingUp,
  Users, 
  Shield, 
  FileClock,
  Settings,
  ChevronRight,
  LogOut,
  Menu
} from 'lucide-react';
import { useState } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { logout as logoutAction } from '../../store/slices/authSlice';
import { authService } from '../../services/auth.service';
import toast from 'react-hot-toast';

interface MenuItem {
  title: string;
  path?: string;
  icon: React.ReactNode;
  children?: MenuItem[];
}

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [openMenu, setOpenMenu] = useState<string>('finance');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await authService.logout();
    dispatch(logoutAction());
    navigate('/login');
    toast.success('Logged out successfully');
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Home: <LayoutDashboard className="w-5 h-5" />,
      DollarSign: <DollarSign className="w-5 h-5" />,
      Settings: <Settings className="w-5 h-5" />,
    };
    return icons[iconName] || <LayoutDashboard className="w-5 h-5" />;
  };

  const financeMenu: MenuItem[] = [
    { title: 'Dashboard', path: '/finance', icon: <LayoutDashboard className="w-4 h-4" /> },
    { title: 'Chart of Accounts', path: '/finance/accounts', icon: <FileText className="w-4 h-4" /> },
    { title: 'Invoices', path: '/finance/invoices', icon: <FileText className="w-4 h-4" /> },
    { title: 'Payments', path: '/finance/payments', icon: <CreditCard className="w-4 h-4" /> },
    { title: 'Reports', path: '/finance/reports', icon: <TrendingUp className="w-4 h-4" /> },
  ];

  const adminMenu: MenuItem[] = [
    { title: 'Users', path: '/admin/users', icon: <Users className="w-4 h-4" /> },
    { title: 'Roles', path: '/admin/roles', icon: <Shield className="w-4 h-4" /> },
    { title: 'Audit Logs', path: '/admin/audit', icon: <FileClock className="w-4 h-4" /> },
  ];

  const modules = [
    {
      id: 'finance',
      name: 'Finance',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      menu: financeMenu,
    },
    {
      id: 'admin',
      name: 'Administration',
      icon: Settings,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50 dark:bg-gray-700',
      menu: adminMenu,
    },
  ];

  return (
    <>
      {sidebarOpen && (
        <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col z-50 shadow-lg">
          {/* Logo Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-xl font-bold text-white">N</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">NetBitSol</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">ERP System</p>
              </div>
            </div>
          </div>

          {/* Modules List */}
          <nav className="flex-1 overflow-y-auto p-4">
            {modules.map((module) => (
              <div key={module.id} className="mb-4">
                <button
                  onClick={() => setOpenMenu(openMenu === module.id ? '' : module.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg mb-1 group hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center">
                    <div className={`${module.bgColor} p-2 rounded-lg mr-3`}>
                      <module.icon className={`w-5 h-5 ${module.color}`} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{module.name}</span>
                  </div>
                  <ChevronRight 
                    className={`w-4 h-4 text-gray-400 transition-transform ${openMenu === module.id ? 'transform rotate-90' : ''}`} 
                  />
                </button>

                {openMenu === module.id && (
                  <div className="ml-11 space-y-1">
                    {module.menu.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path!}
                        className={`flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                          isActive(item.path!)
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 font-medium'
                            : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-700'
                        }`}
                      >
                        {item.icon}
                        <span className="ml-3">{item.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <Link
              to="/dashboard"
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors mb-2"
            >
              <LayoutDashboard className="w-4 h-4 mr-3" />
              Main Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Logout
            </button>
          </div>
        </aside>
      )}

      {/* Mobile toggle button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-40 lg:hidden p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg"
      >
        <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
      </button>
    </>
  );
}
