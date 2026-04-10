import Skeleton from 'react-loading-skeleton';
import Card from '../ui/Card';

export default function DocumentsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-text-dark mb-1">Documents</h1>
          <p className="text-sm sm:text-base text-gray-600">Manage documents and templates</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Skeleton height={48} width={140} className="rounded-lg" />
          <Skeleton height={48} width={160} className="rounded-lg" />
        </div>
      </div>
      
      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Skeleton height={42} className="w-full pl-10" />
          </div>
          <Skeleton height={42} width={160} className="rounded-lg" />
        </div>
      </Card>
      
      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Card key={item} className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-accent-start/10 to-accent-end/10">
                <Skeleton height={24} width={24} />
              </div>
              <Skeleton height={20} width={80} className="rounded-full" />
            </div>
            
            <div className="font-semibold text-text-dark mb-2 line-clamp-2 min-h-[3rem]">
              <Skeleton height={20} width={200} />
            </div>
            
            <div className="space-y-2 mb-4 text-sm text-gray-600 flex-1">
              <div className="flex items-center justify-between">
                <Skeleton height={14} width={50} />
                <Skeleton height={14} width={60} />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton height={14} width={60} />
                <Skeleton height={14} width={70} />
              </div>
              <div className="flex items-center justify-between">
                <Skeleton height={14} width={40} />
                <Skeleton height={14} width={50} />
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
              <div className="flex gap-2">
                <Skeleton height={32} width={60} className="rounded-lg" />
                <Skeleton height={32} width={60} className="rounded-lg" />
              </div>
              <Skeleton height={32} width={32} className="rounded-lg" />
            </div>
          </Card>
        ))}
      </div>
      
      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <Card key={item} className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary-start/10 to-primary-end/10">
              </div>
              <Skeleton height={20} width={80} className="rounded-full" />
            </div>
            
            <div className="flex-1 min-w-0">
              <Skeleton height={16} width={180} className="mb-2" />
              <Skeleton height={14} count={2} className="mb-4" />
            </div>
            
            <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
              <Skeleton height={32} width={60} className="rounded-lg" />
              <Skeleton height={32} width={60} className="rounded-lg" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
