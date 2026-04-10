import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function SignupSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
            </div>
            <Skeleton height={32} width={180} className="mx-auto mb-2" />
            <Skeleton height={20} width={250} className="mx-auto" />
          </div>

          {/* Signup Form Card */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-8">
            {/* Name Field */}
            <div className="mb-4">
              <Skeleton height={20} width={60} className="mb-2" />
              <Skeleton height={48} className="rounded-lg" />
            </div>

            {/* Email Field */}
            <div className="mb-4">
              <Skeleton height={20} width={60} className="mb-2" />
              <Skeleton height={48} className="rounded-lg" />
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <Skeleton height={20} width={80} className="mb-2" />
              <Skeleton height={48} className="rounded-lg" />
            </div>

            {/* Confirm Password Field */}
            <div className="mb-6">
              <Skeleton height={20} width={120} className="mb-2" />
              <Skeleton height={48} className="rounded-lg" />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 mb-6">
              <Skeleton height={16} width={16} />
              <div className="flex-1">
                <Skeleton height={16} width={300} />
                <Skeleton height={16} width={200} className="mt-1" />
              </div>
            </div>

            {/* Signup Button */}
            <Skeleton height={48} className="rounded-lg mb-4" />

            {/* Divider */}
            <div className="flex items-center gap-4 mb-4">
              <Skeleton height={1} className="flex-1" />
              <Skeleton height={16} width={40} />
              <Skeleton height={1} className="flex-1" />
            </div>

            {/* Google Signup Button */}
            <Skeleton height={48} className="rounded-lg" />
          </div>

          {/* Login Link */}
          <div className="text-center mt-6">
            <Skeleton height={16} width={220} className="mx-auto" />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
