import Skeleton from 'react-loading-skeleton';
import Card from '../ui/Card';

export default function ClientsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Clients</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage your client database and relationships</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Export Button */}
          <div className="relative">
            <Skeleton height={48} width={120} className="rounded-lg" />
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
          <Skeleton height={42} width={180} className="rounded-lg" />
        </div>
      </Card>
      
      {/* Clients Table - Desktop */}
      <Card className="overflow-hidden p-0 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={80} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={100} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={80} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
                <th className="text-right py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} className="hover:bg-gray-50">
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <Skeleton height={40} width={40} circle />
                      <div>
                        <Skeleton height={16} width={120} />
                        <Skeleton height={14} width={80} className="mt-1" />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={14} width={150} />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={14} width={100} />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={20} width={60} className="rounded-full" />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={14} width={60} />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <div className="flex items-center justify-end gap-2">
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

      {/* Clients Cards - Mobile */}
      <div className="md:hidden space-y-3">
        {[1, 2, 3, 4, 5].map((item) => (
          <Card key={item} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <Skeleton height={40} width={40} circle />
                  <div>
                    <Skeleton height={16} width={120} />
                    <Skeleton height={14} width={80} className="mt-1" />
                  </div>
                </div>
                <div className="space-y-1.5 mb-3 mt-3">
                  <div className="flex items-center gap-2">
                    <Skeleton height={14} width={14} />
                    <Skeleton height={14} width={150} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Skeleton height={14} width={14} />
                    <Skeleton height={14} width={100} />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <Skeleton height={16} width={60} className="rounded-full" />
                <Skeleton height={14} width={60} />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton height={32} width={32} className="rounded-lg" />
                <Skeleton height={32} width={32} className="rounded-lg" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
