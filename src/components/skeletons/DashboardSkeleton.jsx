import Skeleton from 'react-loading-skeleton';
import Card from '../ui/Card';

export default function DashboardSkeleton() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Dashboard</h1>
          <p className="text-sm sm:text-base text-gray-600">Welcome back! Here's what's happening with your cases today.</p>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
        {[1, 2, 3, 4, 5].map((item) => (
          <Card key={item} className="h-full">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1 sm:mb-2 truncate">
                  <Skeleton height={14} width={100} />
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-text-dark mb-1 sm:mb-2">
                  <Skeleton height={32} width={50} />
                </p>
                <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
                  <Skeleton height={12} width={12} circle />
                  <Skeleton height={12} width={30} />
                  <Skeleton height={12} width={80} className="hidden sm:inline" />
                </div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl flex-shrink-0">
                <Skeleton height={40} width={40} className="rounded-xl" />
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
        {/* Upcoming Deadlines - Takes 2 columns */}
        <div className="lg:col-span-2">
          <Card gradientHeader headerTitle="Upcoming Deadlines">
            <div className="space-y-2 sm:space-y-3">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 p-3 sm:p-4 rounded-lg bg-gray-50">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1">
                      <Skeleton height={16} width={180} />
                      <Skeleton height={20} width={60} className="rounded-full" />
                    </div>
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Skeleton height={12} width={12} circle />
                        <Skeleton height={14} width={100} />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Skeleton height={12} width={12} circle />
                        <Skeleton height={14} width={60} />
                      </div>
                    </div>
                  </div>
                  <Skeleton height={16} width={16} />
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Skeleton height={16} width={100} />
            </div>
          </Card>
        </div>
        
        {/* Recent Cases - Takes 1 column */}
        <div>
          <Card gradientHeader headerTitle="Recent Cases">
            <div className="space-y-3 sm:space-y-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="block pb-3 sm:pb-4 last:pb-0 border-b last:border-0 border-gray-100">
                  <Skeleton height={14} width={180} className="mb-1" />
                  <Skeleton height={12} width={120} className="mb-2" />
                  <div className="flex items-center gap-2">
                    <Skeleton height={16} width={60} className="rounded-full" />
                    <Skeleton height={16} width={80} className="rounded-full" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Skeleton height={16} width={100} />
            </div>
          </Card>
        </div>
      </div>
      
      {/* Quick Actions */}
      <Card>
        <h2 className="text-base sm:text-lg md:text-xl font-heading font-semibold text-text-dark mb-3 sm:mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="w-full p-3 sm:p-4 rounded-xl">
              <Skeleton height={20} width={20} className="mb-1 sm:mb-2 mx-auto" />
              <Skeleton height={14} width={60} className="mx-auto" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
