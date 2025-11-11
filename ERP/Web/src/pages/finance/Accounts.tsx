import { useState } from 'react';
import { Plus, Search, FileText, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function Accounts() {
  const [accounts] = useState([
    { id: '1', code: '100', name: 'Cash', type: 'ASSET', balance: 50000, change: '+5.2%' },
    { id: '2', code: '110', name: 'Accounts Receivable', type: 'ASSET', balance: 25000, change: '+8.1%' },
    { id: '3', code: '200', name: 'Accounts Payable', type: 'LIABILITY', balance: 15000, change: '-3.5%' },
    { id: '4', code: '300', name: 'Revenue', type: 'INCOME', balance: 150000, change: '+12.3%' },
  ]);

  const getTypeColor = (type: string) => {
    const colors = {
      ASSET: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      LIABILITY: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      EQUITY: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      INCOME: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      EXPENSE: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Chart of Accounts</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your financial accounts</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <div className="p-4">
              <div className="flex items-center mb-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Accounts</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{accounts.length}</p>
            </div>
          </Card>
          <Card>
            <div className="p-4">
              <div className="flex items-center mb-2">
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400 mr-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Assets</span>
              </div>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${accounts.filter(a => a.type === 'ASSET').reduce((sum, a) => sum + a.balance, 0).toLocaleString()}
              </p>
            </div>
          </Card>
          <Card>
            <div className="p-4">
              <div className="flex items-center mb-2">
                <FileText className="w-5 h-5 text-red-600 dark:text-red-400 mr-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Liabilities</span>
              </div>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${accounts.filter(a => a.type === 'LIABILITY').reduce((sum, a) => sum + a.balance, 0).toLocaleString()}
              </p>
            </div>
          </Card>
          <Card>
            <div className="p-4">
              <div className="flex items-center mb-2">
                <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</span>
              </div>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                ${accounts.filter(a => a.type === 'INCOME').reduce((sum, a) => sum + a.balance, 0).toLocaleString()}
              </p>
            </div>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search accounts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
        </Card>

        {/* Accounts Table */}
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Balance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Change</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {accounts.map((account) => (
                  <tr key={account.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
                        {account.code}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{account.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${getTypeColor(account.type)}`}>
                        {account.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${account.balance.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">
                        {account.change}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400">Edit</button>
                        <button className="text-gray-600 hover:text-gray-700 dark:text-gray-400">View</button>
                        <button className="text-red-600 hover:text-red-700 dark:text-red-400">Delete</button>
                      </div>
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
