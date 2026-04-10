import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function OwnershipStatementSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <Skeleton height={40} width={400} className="mb-4" />
            <Skeleton height={20} width={600} />
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Company Information */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <Skeleton height={32} width={250} className="mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Skeleton height={20} width={120} className="mb-2" />
                <Skeleton height={20} width={200} className="mb-4" />
                <Skeleton height={20} width={100} className="mb-2" />
                <Skeleton height={20} width={180} className="mb-4" />
                <Skeleton height={20} width={80} className="mb-2" />
                <Skeleton height={20} width={150} />
              </div>
              <div>
                <Skeleton height={20} width={140} className="mb-2" />
                <Skeleton height={20} width={220} className="mb-4" />
                <Skeleton height={20} width={90} className="mb-2" />
                <Skeleton height={20} width={160} className="mb-4" />
                <Skeleton height={20} width={110} className="mb-2" />
                <Skeleton height={20} width={190} />
              </div>
            </div>
          </div>

          {/* Legal Information */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <Skeleton height={32} width={200} className="mb-6" />
            <Skeleton height={20} count={4} className="mb-4" />
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <Skeleton height={24} width={180} className="mb-3" />
              <Skeleton height={20} count={3} className="mb-2" />
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <Skeleton height={32} width={180} className="mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-200"></div>
                <Skeleton height={20} width={100} className="mx-auto mb-2" />
                <Skeleton height={20} width={140} className="mx-auto" />
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-200"></div>
                <Skeleton height={20} width={80} className="mx-auto mb-2" />
                <Skeleton height={20} width={160} className="mx-auto" />
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-200"></div>
                <Skeleton height={20} width={120} className="mx-auto mb-2" />
                <Skeleton height={20} width={180} className="mx-auto" />
              </div>
            </div>
          </div>

          {/* Certification */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-8 border border-green-200">
            <Skeleton height={32} width={220} className="mb-4" />
            <Skeleton height={20} count={2} className="mb-4" />
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <Skeleton height={60} width={60} circle className="mx-auto mb-2" />
                <Skeleton height={16} width={100} />
              </div>
              <div className="text-center">
                <Skeleton height={60} width={60} circle className="mx-auto mb-2" />
                <Skeleton height={16} width={120} />
              </div>
              <div className="text-center">
                <Skeleton height={60} width={60} circle className="mx-auto mb-2" />
                <Skeleton height={16} width={90} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-12 text-gray-600">
            <Skeleton height={16} width={300} className="mx-auto mb-2" />
            <Skeleton height={16} width={200} className="mx-auto" />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
