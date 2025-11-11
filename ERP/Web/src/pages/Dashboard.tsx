import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, Package, Users, Settings, BarChart3, 
  ShoppingCart, Briefcase, FileText, ArrowRight 
} from 'lucide-react';
import Card from '../components/common/Card';
import { adminService } from '../services/admin.service';
import toast from 'react-hot-toast';

interface DashboardStats {
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
  pendingInvoices: number;
  overdueInvoices: number;
  accountsReceivable: number;
  accountsPayable: number;
}

export default function Dashboard() {
  const [selectedModule, setSelectedModule] = useState<string>('finance');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  const modules = [
    {
      id: 'finance',
      name: 'Finance & Accounting',
      icon: DollarSign,
      color: 'from-blue-600 to-blue-700',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      description: 'Manage accounts, invoices, and financial reports',
      available: true,
    },
    {
      id: 'inventory',
      name: 'Inventory Management',
      icon: Package,
      color: 'from-green-600 to-green-700',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      description: 'Track products, stock levels, and warehouses',
      available: true,
    },
    {
      id: 'hrm',
      name: 'Human Resources',
      icon: Users,
      color: 'from-purple-600 to-purple-700',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      description: 'Manage employees, attendance, and payroll',
      available: true,
    },
    {
      id: 'crm',
      name: 'Customer Relations',
      icon: ShoppingCart,
      color: 'from-orange-600 to-orange-700',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      description: 'Manage customers, leads, and sales pipeline',
      available: false,
    },
    {
      id: 'projects',
      name: 'Project Management',
      icon: Briefcase,
      color: 'from-indigo-600 to-indigo-700',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      description: 'Track projects, tasks, and team collaboration',
      available: false,
    },
    {
      id: 'reports',
      name: 'Analytics & Reports',
      icon: BarChart3,
      color: 'from-pink-600 to-pink-700',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
      description: 'Business intelligence and data analytics',
      available: false,
    },
  ];

  const statsCards = [
    {
      title: 'Total Revenue',
      value: stats?.totalRevenue || 0,
      icon: DollarSign,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      change: '+12.5%',
      trend: 'up',
    },
    {
      title: 'Accounts Receivable',
      value: stats?.accountsReceivable || 0,
      icon: FileText,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
      change: '+8.2%',
      trend: 'up',
    },
    {
      title: 'Pending Invoices',
      value: stats?.pendingInvoices || 0,
      icon: FileText,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
      change: '-3.1%',
      trend: 'down',
    },
    {
      title: 'Net Income',
      value: stats?.netIncome || 0,
      icon: BarChart3,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      change: '+15.3%',
      trend: 'up',
    },
  ];

  const quickActions = [
    { name: 'Create Invoice', icon: DollarSign, color: 'blue', path: '/finance/invoices' },
    { name: 'New Payment', icon: DollarSign, color: 'green', path: '/finance/payments' },
    { name: 'Add Account', icon: Settings, color: 'purple', path: '/finance/accounts' },
    { name: 'View Reports', icon: BarChart3, color: 'orange', path: '/finance/reports' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back! Here's your business overview.</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Settings className="w-5 h-5 inline mr-2" />
              Settings
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className={`text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {stat.title}
                </h3>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${stat.value.toLocaleString()}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Module Selection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Select Module</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((module) => (
              <button
                key={module.id}
                onClick={() => {
                  if (module.available) {
                    setSelectedModule(module.id);
                    if (module.id === 'finance') {
                      navigate('/finance');
                    }
                  } else {
                    toast.error(`${module.name} will be available in Phase 2`);
                  }
                }}
                className={`relative group p-6 rounded-xl border-2 transition-all ${
                  module.available
                    ? 'border-gray-200 hover:border-blue-400 dark:border-gray-700 dark:hover:border-blue-600 hover:shadow-lg cursor-pointer'
                    : 'border-gray-200 opacity-50 cursor-not-allowed dark:border-gray-700'
                } ${selectedModule === module.id ? 'border-blue-500 shadow-lg' : 'bg-white dark:bg-gray-800'}`}
              >
                <div className={`w-12 h-12 rounded-lg ${module.color} p-3 mb-4 bg-gradient-to-br flex items-center justify-center`}>
                  <module.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {module.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {module.description}
                </p>
                {module.available ? (
                  <span className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center group-hover:translate-x-2 transition-transform">
                    Open Module <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                ) : (
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                    Coming Soon
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => navigate(action.path)}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left group"
                >
                  <action.icon className={`w-8 h-8 mb-2 text-${action.color}-600 dark:text-${action.color}-400`} />
                  <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {action.name}
                  </p>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 pb-3 border-b border-gray-200 dark:border-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Invoice #INV-001 created</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
                </div>
                <span className="text-sm text-green-600 font-medium">+$1,250</span>
              </div>
              <div className="flex items-center space-x-3 pb-3 border-b border-gray-200 dark:border-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Payment received</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">5 hours ago</p>
                </div>
                <span className="text-sm text-blue-600 font-medium">+$500</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Bill submitted</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">1 day ago</p>
                </div>
                <span className="text-sm text-orange-600 font-medium">-$200</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
