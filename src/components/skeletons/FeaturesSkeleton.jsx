import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function FeaturesSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        {/* Hero Section */}
        <div className="text-center py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <Skeleton height={48} width={400} className="mx-auto mb-4" />
          <Skeleton height={24} width={600} className="mx-auto mb-8" />
          <Skeleton height={20} width={500} className="mx-auto" />
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((feature) => (
              <div key={feature} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                </div>
                
                {/* Title */}
                <Skeleton height={28} width={200} className="mx-auto mb-4" />
                
                {/* Description */}
                <Skeleton height={20} count={3} className="mb-4" />
                
                {/* Features List */}
                <div className="space-y-2">
                  {[1, 2].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Skeleton height={16} width={16} />
                      <Skeleton height={16} width={150} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Skeleton height={40} width={300} className="mx-auto mb-4" />
              <Skeleton height={24} width={500} className="mx-auto" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                  </div>
                  <Skeleton height={24} width={150} className="mx-auto mb-3" />
                  <Skeleton height={20} count={2} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <Skeleton height={40} width={350} className="mx-auto mb-4" />
              <Skeleton height={24} width={600} className="mx-auto" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((benefit) => (
                <div key={benefit} className="bg-white rounded-xl shadow-lg p-8 flex items-start gap-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center flex-shrink-0">
                  </div>
                  <div className="flex-1">
                    <Skeleton height={28} width={200} className="mb-3" />
                    <Skeleton height={20} count={3} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-[#4F46E5] to-[#9333EA] py-16">
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <Skeleton height={40} width={400} className="mx-auto mb-4 bg-white/20" />
            <Skeleton height={24} width={600} className="mx-auto mb-8 bg-white/20" />
            <div className="flex gap-4 justify-center">
              <Skeleton height={48} width={200} className="rounded-lg bg-white/20" />
              <Skeleton height={48} width={150} className="rounded-lg bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
