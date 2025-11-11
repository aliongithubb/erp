import { useState } from 'react';
import { Plus } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function Users() {
  const [users] = useState([
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Finance Manager', status: 'Active', lastLogin: '2024-01-15' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'Accountant', status: 'Active', lastLogin: '2024-01-14' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'Business Owner', status: 'Active', lastLogin: '2024-01-15' },
  ]);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage system users</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      <Card padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">Name</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">Email</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">Role</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">Last Login</th>
                <th className="text-right py-3 px-6 text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="py-4 px-6 text-sm font-medium text-gray-900 dark:text-white">{user.name}</td>
                  <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{user.email}</td>
                  <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{user.role}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.status === 'Active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{user.lastLogin}</td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex justify-end space-x-2">
                      <button className="text-primary-600 hover:text-primary-700 text-sm">Edit</button>
                      <button className="text-red-600 hover:text-red-700 text-sm">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

