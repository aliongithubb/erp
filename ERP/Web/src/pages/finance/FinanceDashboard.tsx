import { useState } from 'react';
import { Plus, FileText, TrendingUp, DollarSign, CreditCard, BarChart3 } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function FinanceDashboard() {
  const [stats] = useState({
    totalRevenue: 145000,
    totalExpenses: 89000,
    netIncome: 56000,
    pendingInvoices: 8,
    overdueInvoices: 3,
    accountsReceivable: 28000,
    accountsPayable: 12000,
  });

  const kpiCards = [
    {
      title: 'Total Revenue',
      value: stats.totalRevenue,
      icon: DollarSign,
      color: 'from-blue-600 to-blue-700',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      change: '+12.5%',
      trend: 'up',
    },
    {
      title: 'Net Income',
      value: stats.netIncome,
      icon: TrendingUp,
      color: 'from-green-600 to-green-700',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      change: '+8.2%',
      trend: 'up',
    },
    {
      title: 'Accounts Receivable',
      value: stats.accountsReceivable,
      icon: FileText,
      color: 'from-purple-600 to-purple-700',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      change: '-3.1%',
      trend: 'down',
    },
    {
      title: 'Pending Invoices',
      value: stats.pendingInvoices,
      icon: FileText,
      color: 'from-orange-600 to-orange-700',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      change: '+15.3%',
      trend: 'up',
    },
  ];

  const quickActions = [
    { name: 'Create Invoice', icon: Plus, color: 'blue', action: () => console.log('Create invoice') },
    { name: 'Record Payment', icon: CreditCard, color: 'green', action: () => console.log('Record payment') },
    { name: 'View Reports', icon: BarChart3, color: 'purple', action: () => console.log('View reports') },
    { name: 'Manage Accounts', icon: DollarSign, color: 'orange', action: () => console.log('Manage accounts') },
  ];

  const recentTransactions = [
    { id: '1', type: 'Invoice', number: 'INV-2024-001', amount: 1250, status: 'Paid', date: '2024-01-15' },
    { id: '2', type: 'Payment', number: 'PAY-2024-001', amount: 850, status: 'Completed', date: '2024-01-14' },
    { id: '3', type: 'Invoice', number: 'INV-2024-002', amount: 3200, status: 'Pending', date: '2024-01-13' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Finance & Accounting</h1>
              <p className="text-blue-100">Manage your financial operations</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Transaction
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiCards.map((kpi, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${kpi.bgColor} p-3 rounded-lg`}>
                    <kpi.icon className={`w-6 h-6 bg-gradient-to-br ${kpi.color} bg-clip-text text-transparent`} />
                  </div>
                  <span className={`text-sm font-medium ${
                    kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.change}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {kpi.title}
                </h3>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${kpi.value.toLocaleString()}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action, index) => (
            <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
              <button
                onClick={action.action}
                className="w-full text-center p-6"
              >
                <action.icon className={`w-8 h-8 mx-auto mb-3 text-${action.color}-600 dark:text-${action.color}-400`} />
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {action.name}
                </p>
              </button>
            </Card>
          ))}
        </div>

        {/* Recent Transactions */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {transaction.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {transaction.number}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      ${transaction.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        transaction.status === 'Paid' || transaction.status === 'Completed' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {transaction.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

