import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function PrivacySkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <Skeleton height={40} width={300} className="mb-4" />
            <Skeleton height={20} width={500} />
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Introduction */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <Skeleton height={28} width={200} className="mb-4" />
            <Skeleton height={20} count={4} className="mb-2" />
          </div>

          {/* Sections */}
          {[1, 2, 3, 4, 5].map((section) => (
            <div key={section} className="bg-white rounded-lg shadow-sm p-8 mb-8">
              <Skeleton height={28} width={250} className="mb-4" />
              <Skeleton height={20} count={3} className="mb-4" />
              
              {/* Subsections */}
              <div className="space-y-4 ml-4">
                {[1, 2].map((subsection) => (
                  <div key={subsection}>
                    <Skeleton height={24} width={200} className="mb-2" />
                    <Skeleton height={20} count={2} className="mb-2" />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Contact Info */}
          <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
            <Skeleton height={28} width={180} className="mb-4" />
            <Skeleton height={20} count={2} className="mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Skeleton height={20} width={80} className="mb-2" />
                <Skeleton height={20} width={200} />
              </div>
              <div>
                <Skeleton height={20} width={80} className="mb-2" />
                <Skeleton height={20} width={200} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
}
