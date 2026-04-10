import Skeleton from 'react-loading-skeleton';
import Card from '../ui/Card';

export default function RemindersSkeleton() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Reminders</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your reminders and deadlines</p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <div className="flex rounded-lg border border-gray-300 overflow-hidden bg-white">
            <Skeleton height={40} width={40} />
            <Skeleton height={40} width={40} />
          </div>
          <Skeleton height={48} width={140} className="rounded-lg" />
        </div>
      </div>
      
      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Skeleton height={42} className="w-full pl-10" />
          </div>
        </div>
      </Card>
      
      {/* List View - Desktop Table */}
      <Card className="overflow-hidden p-0 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={100} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={70} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
                <th className="text-right py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} className="hover:bg-gray-50">
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <Skeleton height={16} width={16} circle />
                      <Skeleton height={16} width={180} />
                    </div>
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-2">
                      <Skeleton height={14} width={14} />
                      <Skeleton height={14} width={100} />
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Skeleton height={14} width={14} />
                      <Skeleton height={14} width={80} />
                    </div>
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={20} width={60} className="rounded-full" />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={20} width={80} className="rounded-full" />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <div className="flex items-center justify-end gap-2">
                      <Skeleton height={32} width={80} className="rounded-lg" />
                      <Skeleton height={32} width={32} className="rounded-lg" />
                      <Skeleton height={32} width={32} className="rounded-lg" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* List View - Mobile */}
      <div className="md:hidden space-y-3">
        {[1, 2, 3, 4, 5].map((item) => (
          <Card key={item} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <Skeleton height={16} width={180} className="mb-1" />
                <Skeleton height={14} count={2} className="mb-2" />
              </div>
              <Skeleton height={20} width={60} className="rounded-full ml-2" />
            </div>
            
            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2">
                <Skeleton height={14} width={14} />
                <Skeleton height={14} width={100} />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton height={14} width={14} />
                <Skeleton height={14} width={80} />
              </div>
            </div>
            
            <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
              <Skeleton height={32} width={120} className="flex-1 rounded-lg" />
              <Skeleton height={32} width={32} className="rounded-lg" />
              <Skeleton height={32} width={32} className="rounded-lg" />
            </div>
          </Card>
        ))}
      </div>
      
      {/* Calendar View */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Card key={item} className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-start/10 to-primary-end/10">
              </div>
              <Skeleton height={20} width={60} className="rounded-full" />
            </div>
            
            <Skeleton height={20} width={180} className="mb-2" />
            <Skeleton height={14} count={2} className="mb-4" />
            
            <div className="space-y-2 mb-4 text-sm flex-1">
              <div className="flex items-center gap-2">
                <Skeleton height={14} width={14} />
                <Skeleton height={14} width={100} />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton height={14} width={14} />
                <Skeleton height={14} width={80} />
              </div>
            </div>
            
            <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
              <Skeleton height={32} width={100} className="flex-1 rounded-lg" />
              <Skeleton height={32} width={32} className="rounded-lg" />
              <Skeleton height={32} width={32} className="rounded-lg" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
