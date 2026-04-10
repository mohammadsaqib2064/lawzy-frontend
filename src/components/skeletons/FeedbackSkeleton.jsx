import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function FeedbackSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <Skeleton height={40} width={300} className="mb-4" />
            <Skeleton height={24} width={500} />
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Feedback Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <Skeleton height={32} width={200} className="mb-6" />
              
              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <Skeleton height={20} width={80} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                {/* Email Field */}
                <div>
                  <Skeleton height={20} width={80} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                {/* Feedback Type */}
                <div>
                  <Skeleton height={20} width={120} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                {/* Subject */}
                <div>
                  <Skeleton height={20} width={100} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                {/* Message */}
                <div>
                  <Skeleton height={20} width={100} className="mb-2" />
                  <Skeleton height={150} className="rounded-lg" />
                </div>
                
                {/* Rating */}
                <div>
                  <Skeleton height={20} width={120} className="mb-3" />
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Skeleton key={star} height={32} width={32} circle />
                    ))}
                  </div>
                </div>
                
                {/* Submit Button */}
                <Skeleton height={48} className="rounded-lg" />
              </div>
            </div>

            {/* Right Side Info */}
            <div className="space-y-8">
              {/* Why Feedback Matters */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200">
                <Skeleton height={28} width={200} className="mb-4" />
                <Skeleton height={20} count={3} className="mb-4" />
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Skeleton height={20} width={20} circle />
                      <Skeleton height={20} width={180} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Updates */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <Skeleton height={28} width={180} className="mb-4" />
                <div className="space-y-4">
                  {[1, 2, 3].map((update) => (
                    <div key={update} className="pb-4 border-b border-gray-100 last:border-0">
                      <div className="flex items-start gap-3">
                        <Skeleton height={20} width={20} circle />
                        <div className="flex-1">
                          <Skeleton height={20} width={150} className="mb-2" />
                          <Skeleton height={16} width={200} className="mb-1" />
                          <Skeleton height={14} width={100} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-yellow-50 rounded-2xl p-8 border border-yellow-200">
                <Skeleton height={28} width={140} className="mb-4" />
                <div className="space-y-3">
                  {[1, 2, 3].map((link) => (
                    <div key={link} className="flex items-center gap-3">
                      <Skeleton height={16} width={16} />
                      <Skeleton height={20} width={160} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Previous Feedback */}
          <div className="mt-16">
            <Skeleton height={32} width={250} className="mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((feedback) => (
                <div key={feedback} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Skeleton height={40} width={40} circle />
                    <div>
                      <Skeleton height={20} width={120} />
                      <Skeleton height={16} width={80} />
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Skeleton key={star} height={16} width={16} />
                    ))}
                  </div>
                  <Skeleton height={20} count={2} className="mb-2" />
                  <Skeleton height={16} width={100} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
