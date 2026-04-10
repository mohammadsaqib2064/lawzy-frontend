import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function ForgotPasswordSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <div className="mb-6">
            <Skeleton height={40} width={100} className="rounded-lg" />
          </div>

          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
            </div>
            <Skeleton height={32} width={200} className="mx-auto mb-2" />
            <Skeleton height={20} width={300} className="mx-auto mb-4" />
            <Skeleton height={16} width={350} className="mx-auto" />
          </div>

          {/* Forgot Password Form Card */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-8">
            {/* Email Field */}
            <div className="mb-6">
              <Skeleton height={20} width={80} className="mb-2" />
              <Skeleton height={48} className="rounded-lg" />
            </div>

            {/* Instructions */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Skeleton height={16} width={300} className="mb-2" />
              <Skeleton height={16} width={280} />
            </div>

            {/* Send Reset Link Button */}
            <Skeleton height={48} className="rounded-lg mb-4" />

            {/* Back to Login Link */}
            <div className="text-center">
              <Skeleton height={16} width={150} className="mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
