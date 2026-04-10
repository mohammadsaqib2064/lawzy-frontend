import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function TermsSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <Skeleton height={40} width={350} className="mb-4" />
            <Skeleton height={20} width={600} />
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Introduction */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <Skeleton height={28} width={300} className="mb-4" />
            <Skeleton height={20} count={3} className="mb-2" />
            <div className="mt-4 p-4 bg-yellow-50 rounded border border-yellow-200">
              <Skeleton height={20} width={400} />
            </div>
          </div>

          {/* Terms Sections */}
          {[1, 2, 3, 4, 5, 6].map((section) => (
            <div key={section} className="bg-white rounded-lg shadow-sm p-8 mb-8">
              <Skeleton height={28} width={280} className="mb-4" />
              <Skeleton height={20} count={3} className="mb-4" />
              
              {/* Subsections with numbered items */}
              <div className="space-y-4 ml-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex gap-3">
                    <Skeleton height={20} width={24} />
                    <div className="flex-1">
                      <Skeleton height={20} width={250} className="mb-2" />
                      <Skeleton height={20} count={2} className="mb-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 border border-blue-200">
            <Skeleton height={28} width={220} className="mb-4" />
            <Skeleton height={20} count={2} className="mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Skeleton height={20} width={100} className="mb-2" />
                <Skeleton height={20} width={150} />
              </div>
              <div>
                <Skeleton height={20} width={80} className="mb-2" />
                <Skeleton height={20} width={180} />
              </div>
              <div>
                <Skeleton height={20} width={120} className="mb-2" />
                <Skeleton height={20} width={160} />
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-center mt-8 text-gray-600">
            <Skeleton height={16} width={200} className="mx-auto" />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
