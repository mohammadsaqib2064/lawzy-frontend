import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function ContactSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        {/* Header */}
        <div className="text-center py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <Skeleton height={48} width={350} className="mx-auto mb-4" />
          <Skeleton height={24} width={600} className="mx-auto mb-8" />
          <Skeleton height={20} width={500} className="mx-auto" />
        </div>

        {/* Contact Content */}
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <Skeleton height={32} width={200} className="mb-6" />
              
              {/* Form Fields */}
              <div className="space-y-6">
                <div>
                  <Skeleton height={20} width={80} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                <div>
                  <Skeleton height={20} width={100} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                <div>
                  <Skeleton height={20} width={120} className="mb-2" />
                  <Skeleton height={48} className="rounded-lg" />
                </div>
                
                <div>
                  <Skeleton height={20} width={60} className="mb-2" />
                  <Skeleton height={120} className="rounded-lg" />
                </div>
                
                <Skeleton height={48} className="rounded-lg" />
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <Skeleton height={32} width={180} className="mb-6" />
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                    </div>
                    <div>
                      <Skeleton height={20} width={60} className="mb-1" />
                      <Skeleton height={20} width={200} />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                    </div>
                    <div>
                      <Skeleton height={20} width={80} className="mb-1" />
                      <Skeleton height={20} width={180} />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                    </div>
                    <div>
                      <Skeleton height={20} width={100} className="mb-1" />
                      <Skeleton height={20} width={220} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
                <Skeleton height={28} width={150} className="mb-4" />
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((day) => (
                    <div key={day} className="flex justify-between">
                      <Skeleton height={20} width={100} />
                      <Skeleton height={20} width={120} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <Skeleton height={28} width={140} className="mb-4" />
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map((social) => (
                    <div key={social} className="w-12 h-12 rounded-xl bg-gray-200"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg overflow-hidden">
            <Skeleton height={400} className="w-full" />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
