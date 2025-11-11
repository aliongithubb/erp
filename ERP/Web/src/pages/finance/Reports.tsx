import { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function Reports() {
  const [reportType, setReportType] = useState<string>('trialbalance');

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Reports</h1>
        <p className="text-gray-600 dark:text-gray-400">View and download financial reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <button
          onClick={() => setReportType('trialbalance')}
          className={`p-4 rounded-lg border transition-colors ${
            reportType === 'trialbalance'
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
              : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Trial Balance</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">All account balances</p>
        </button>
        <button
          onClick={() => setReportType('pl')}
          className={`p-4 rounded-lg border transition-colors ${
            reportType === 'pl'
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
              : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Profit & Loss</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Income vs expenses</p>
        </button>
        <button
          onClick={() => setReportType('balancesheet')}
          className={`p-4 rounded-lg border transition-colors ${
            reportType === 'balancesheet'
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
              : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Balance Sheet</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Assets, liabilities, equity</p>
        </button>
        <button
          onClick={() => setReportType('aging')}
          className={`p-4 rounded-lg border transition-colors ${
            reportType === 'aging'
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
              : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Aging Report</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Receivables & payables</p>
        </button>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {reportType === 'trialbalance' && 'Trial Balance'}
            {reportType === 'pl' && 'Profit & Loss Statement'}
            {reportType === 'balancesheet' && 'Balance Sheet'}
            {reportType === 'aging' && 'Aging Report'}
          </h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">Export PDF</Button>
            <Button variant="outline" size="sm">Export Excel</Button>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Report will be generated based on selected date range. Choose dates and click Generate.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Start Date</label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">End Date</label>
              <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
          </div>
          <Button>Generate Report</Button>
        </div>
      </Card>
    </div>
  );
}

