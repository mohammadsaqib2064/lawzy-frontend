import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function PricingSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        {/* Header */}
        <div className="text-center py-20 px-4">
          <Skeleton height={48} width={300} className="mx-auto mb-4" />
          <Skeleton height={24} width={500} className="mx-auto mb-8" />
          <Skeleton height={20} width={400} className="mx-auto" />
        </div>

        {/* Pricing Cards */}
        <div className="max-w-7xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="text-center mb-8">
                <Skeleton height={32} width={120} className="mx-auto mb-4" />
                <Skeleton height={20} width={200} className="mx-auto mb-6" />
                <div className="mb-6">
                  <Skeleton height={48} width={80} className="mx-auto mb-2" />
                  <Skeleton height={16} width={60} className="mx-auto" />
                </div>
                <Skeleton height={48} width={200} className="mx-auto rounded-lg" />
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Skeleton height={20} width={20} circle />
                    <Skeleton height={16} width={200} />
                  </div>
                ))}
              </div>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-[#4F46E5] to-[#9333EA] rounded-2xl shadow-xl p-8 text-white relative transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              </div>
              <div className="text-center mb-8 mt-4">
                <Skeleton height={32} width={100} className="mx-auto mb-4" />
                <Skeleton height={20} width={180} className="mx-auto mb-6" />
                <div className="mb-6">
                  <Skeleton height={48} width={80} className="mx-auto mb-2" />
                  <Skeleton height={16} width={60} className="mx-auto" />
                </div>
                <Skeleton height={48} width={200} className="mx-auto rounded-lg bg-white/20" />
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Skeleton height={20} width={20} circle />
                    <Skeleton height={16} width={220} />
                  </div>
                ))}
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="text-center mb-8">
                <Skeleton height={32} width={140} className="mx-auto mb-4" />
                <Skeleton height={20} width={200} className="mx-auto mb-6" />
                <div className="mb-6">
                  <Skeleton height={48} width={100} className="mx-auto mb-2" />
                  <Skeleton height={16} width={80} className="mx-auto" />
                </div>
                <Skeleton height={48} width={200} className="mx-auto rounded-lg" />
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Skeleton height={20} width={20} circle />
                    <Skeleton height={16} width={200} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 text-center">
            <Skeleton height={32} width={200} className="mx-auto mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                  <Skeleton height={24} width={250} className="mb-3" />
                  <Skeleton height={16} count={3} className="mb-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
