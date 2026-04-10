import Skeleton from 'react-loading-skeleton';
import Card from '../ui/Card';

export default function CasesSkeleton() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Cases</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage and track all your legal cases</p>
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
      
      {/* Cases Table - Desktop */}
      <Card className="overflow-hidden p-0 hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={80} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={80} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={60} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={80} />
                </th>
                <th className="text-left py-3 sm:py-4 px-4 sm:px-6 font-semibold text-xs sm:text-sm text-gray-700 uppercase tracking-wider">
                  <Skeleton height={16} width={80} />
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
                    <Skeleton height={16} width={180} />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={14} width={120} />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={20} width={60} className="rounded-full" />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <Skeleton height={20} width={70} className="rounded-full" />
                  </td>
                  <td className="py-3 sm:py-4 px-4 sm:px-6">
                    <div className="flex items-center gap-1.5">
                      <Skeleton height={14} width={14} />
                      <Skeleton height={14} width={80} />
                    </div>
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

      {/* Cases Cards - Mobile */}
      <div className="md:hidden space-y-3">
        {[1, 2, 3, 4, 5].map((item) => (
          <Card key={item} className="p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary-start/10 to-primary-end/10 flex-shrink-0">
              </div>
              <div className="flex-1 min-w-0">
                <Skeleton height={16} width={180} className="mb-1" />
                <Skeleton height={14} count={2} className="mb-2" />
              </div>
            </div>
            
            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2">
                <Skeleton height={14} width={60} />
                <Skeleton height={14} width={120} />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton height={14} width={80} />
                <div className="flex items-center gap-1.5">
                  <Skeleton height={14} width={14} />
                  <Skeleton height={14} width={80} />
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
              <Skeleton height={20} width={60} className="rounded-full" />
              <Skeleton height={20} width={70} className="rounded-full" />
            </div>
            
            <div className="flex items-center gap-2">
              <Skeleton height={32} width={32} className="rounded-lg" />
              <Skeleton height={32} width={32} className="rounded-lg" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
