import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function LandingSkeleton() {
  return (
    <SkeletonTheme baseColor="#f3f4f6" highlightColor="#e5e7eb">
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center shadow-lg">
              </div>
              <span className="text-lg sm:text-xl font-heading font-bold text-gray-900">
                <Skeleton height={24} width={80} />
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2 sm:gap-3">
              <Skeleton height={40} width={400} className="rounded-lg" />
              <Skeleton height={40} width={100} className="rounded-lg" />
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Skeleton height={40} width={100} className="rounded-lg" />
              <Skeleton height={40} width={100} className="rounded-lg" />
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6">
                {/* Highlight Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 rounded-full text-xs sm:text-sm font-medium text-purple-700 mb-4 sm:mb-6">
                  <Skeleton height={14} width={14} circle />
                  <Skeleton height={16} width={100} />
                </div>
                
                {/* Main Heading */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
                  <Skeleton height={60} width={400} className="mb-2" />
                  <div className="block bg-gradient-to-r from-[#4F46E5] to-[#9333EA] bg-clip-text text-transparent">
                    <Skeleton height={60} width={500} />
                  </div>
                </h1>
                
                {/* Subheadings */}
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4 leading-relaxed">
                  <Skeleton height={28} width={350} />
                </p>
                
                <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  <Skeleton height={24} width={450} />
                </p>
                
                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <Skeleton height={48} width={180} className="rounded-lg" />
                  <Skeleton height={48} width={160} className="rounded-lg" />
                </div>
                
                {/* Check Items */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Skeleton height={16} width={16} circle />
                    <Skeleton height={14} width={120} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Skeleton height={16} width={16} circle />
                    <Skeleton height={14} width={100} />
                  </div>
                </div>
              </div>
              
              {/* Right Side - Dashboard Preview */}
              <div className="relative mt-8 lg:mt-0">
                <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl">
                  <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                    {/* Browser Bar */}
                    <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                      <div className="flex gap-1.5">
                        <Skeleton height={10} width={10} circle />
                        <Skeleton height={10} width={10} circle />
                        <Skeleton height={10} width={10} circle />
                      </div>
                      <div className="flex-1 bg-white rounded px-2 py-1 mx-2 text-xs text-gray-400">
                        <Skeleton height={14} width={100} />
                      </div>
                    </div>
                    
                    {/* Dashboard Preview */}
                    <div className="p-4 sm:p-6 bg-white">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="h-6 sm:h-8 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded-lg w-32 sm:w-40 flex items-center justify-center">
                        </div>
                        <div className="flex gap-2">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center">
                          </div>
                        </div>
                      </div>
                      
                      {/* Stats Cards */}
                      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4">
                        <div className="bg-gradient-to-br from-[#4F46E5]/10 to-[#9333EA]/10 rounded-lg p-3 sm:p-4 border border-purple-100">
                          <div className="flex items-center gap-2 mb-2">
                            <Skeleton height={16} width={16} />
                            <Skeleton height={12} width={60} />
                          </div>
                          <div className="h-6 sm:h-8 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] rounded mb-2 flex items-center justify-center">
                          </div>
                          <Skeleton height={8} width={60} />
                        </div>
                        <div className="bg-gradient-to-br from-[#06B6D4]/10 to-[#22D3EE]/10 rounded-lg p-3 sm:p-4 border border-cyan-100">
                          <div className="flex items-center gap-2 mb-2">
                            <Skeleton height={16} width={16} />
                            <Skeleton height={12} width={60} />
                          </div>
                          <div className="h-6 sm:h-8 bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] rounded mb-2 flex items-center justify-center">
                          </div>
                          <Skeleton height={8} width={50} />
                        </div>
                      </div>
                      
                      {/* Table Preview */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                          <Skeleton height={8} width={8} circle />
                          <Skeleton height={2} className="flex-1" />
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-white rounded">
                          <Skeleton height={8} width={8} circle />
                          <Skeleton height={2} className="flex-1" />
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-white rounded">
                          <Skeleton height={8} width={8} circle />
                          <Skeleton height={2} className="flex-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Overview Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <Skeleton height={32} width={200} className="rounded-lg mx-auto mb-4" />
              <Skeleton height={20} width={400} className="mx-auto" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center mb-4 shadow-lg">
                  </div>
                  <Skeleton height={24} width={150} className="mb-2" />
                  <Skeleton height={16} width={200} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Features Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-12 lg:mb-16">
              <Skeleton height={32} width={300} className="rounded-lg mx-auto mb-4" />
              <Skeleton height={20} width={450} className="mx-auto" />
            </div>

            <div className="space-y-12 sm:space-y-16">
              {/* Feature 1 */}
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center mb-4 sm:mb-6 shadow-lg">
                  </div>
                  <Skeleton height={32} width={200} className="mb-4" />
                  <Skeleton height={20} width={400} className="mb-6" />
                  <div className="space-y-2 sm:space-y-3">
                    {[1, 2, 3, 4].map((item) => (
                      <div key={item} className="flex items-start gap-2 sm:gap-3">
                        <Skeleton height={18} width={18} circle />
                        <Skeleton height={16} width={300} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl mt-8 lg:mt-0">
                  <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="bg-gray-50 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-200">
                      <div className="flex gap-1.5">
                        <Skeleton height={10} width={10} circle />
                        <Skeleton height={10} width={10} circle />
                        <Skeleton height={10} width={10} circle />
                      </div>
                      <Skeleton height={16} width={100} />
                    </div>
                    <div className="p-4 sm:p-6 bg-white">
                      <Skeleton height={200} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <Skeleton height={32} width={200} className="rounded-lg mx-auto mb-4" />
              <Skeleton height={20} width={450} className="mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[1, 2, 3].map((item) => (
                <div key={item} className="bg-white rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] flex items-center justify-center mb-4 sm:mb-6 mx-auto">
                  </div>
                  <Skeleton height={24} width={180} className="mb-4" />
                  <Skeleton height={16} width={250} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
              {[1, 2, 3, 4].map((item) => (
                <div key={item}>
                  <Skeleton height={20} width={120} className="mb-4" />
                  <div className="space-y-2">
                    <Skeleton height={14} width={100} />
                    <Skeleton height={14} width={80} />
                    <Skeleton height={14} width={90} />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Bottom Bar */}
            <div className="border-t border-gray-800 pt-6 sm:pt-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <Skeleton height={12} width={200} />
                  <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
                    <span className="flex items-center gap-2">
                      <Skeleton height={14} width={14} />
                      <Skeleton height={12} width={100} />
                    </span>
                    <Skeleton height={16} width={120} />
                  </div>
                </div>
                <div className="text-center">
                  <Skeleton height={12} width={250} />
                </div>
                <div className="flex items-center justify-center gap-6 text-xs sm:text-sm text-gray-400">
                  <Skeleton height={12} width={150} />
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </SkeletonTheme>
  );
}
