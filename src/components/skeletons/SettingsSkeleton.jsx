import Skeleton from 'react-loading-skeleton';
import Card from '../ui/Card';

export default function SettingsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="mb-4 sm:mb-6">
        <Skeleton height={40} width={200} className="mb-2" />
        <Skeleton height={20} width={400} />
      </div>
      
      {/* Profile Settings */}
      <Card gradientHeader headerTitle="Profile Information">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Skeleton height={16} width={100} className="mb-2" />
              <Skeleton height={48} className="w-full" />
            </div>
            <div>
              <Skeleton height={16} width={120} className="mb-2" />
              <Skeleton height={48} className="w-full bg-gray-50" />
            </div>
            <div>
              <Skeleton height={16} width={140} className="mb-2" />
              <Skeleton height={48} className="w-full" />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Skeleton height={48} width={160} />
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card gradientHeader headerTitle="Security Settings">
        <div className="space-y-6">
          <div className="flex items-start gap-4 p-4 rounded-lg border">
            <Skeleton height={20} width={20} className="rounded" />
            <div className="flex-1">
              <Skeleton height={20} width={180} className="mb-1" />
              <Skeleton height={16} count={2} />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Skeleton height={16} width={16} />
                <Skeleton height={16} width={140} />
              </div>
              <Skeleton height={16} width={300} className="mb-4 ml-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 ml-6">
              <div>
                <Skeleton height={16} width={140} className="mb-2" />
                <Skeleton height={48} className="w-full" />
              </div>
              <div></div>
              <div>
                <Skeleton height={16} width={120} className="mb-2" />
                <Skeleton height={48} className="w-full" />
              </div>
              <div>
                <Skeleton height={16} width={160} className="mb-2" />
                <Skeleton height={48} className="w-full" />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-2 ml-6">
            <Skeleton height={48} width={180} />
          </div>
        </div>
      </Card>
      
      {/* Preferences */}
      <Card gradientHeader headerTitle="Preferences">
        <div className="space-y-6">
          {/* Date Format Settings */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Skeleton height={20} width={20} />
              <Skeleton height={20} width={160} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Skeleton height={16} width={16} />
                  <Skeleton height={16} width={100} />
                </div>
                <Skeleton height={48} className="w-full" />
                <Skeleton height={12} width={200} className="mt-1" />
              </div>
            </div>
          </div>
          
          {/* Notification Settings */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton height={20} width={20} />
              <Skeleton height={20} width={180} />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                  <Skeleton height={40} width={40} className="rounded-lg" />
                  <div>
                    <Skeleton height={16} width={140} className="mb-1" />
                    <Skeleton height={14} width={300} />
                  </div>
                </div>
                <Skeleton height={20} width={20} />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Skeleton height={48} width={180} />
          </div>
        </div>
      </Card>
      
      {/* Account Actions */}
      <Card>
        <div className="space-y-4">
          <div>
            <Skeleton height={20} width={160} className="mb-2" />
            <Skeleton height={16} width={300} />
          </div>
          <div className="pt-4 border-t border-gray-200">
            <Skeleton height={48} width={120} />
          </div>
        </div>
      </Card>
    </div>
  );
}
