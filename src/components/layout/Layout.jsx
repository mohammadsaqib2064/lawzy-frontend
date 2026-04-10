import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      {/* Main content area - shifts on tablet/desktop, no shift on mobile */}
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64 xl:ml-72 transition-all duration-300">
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-full px-3 sm:px-4 md:px-6 lg:px-8 pt-14 sm:pt-3 md:pt-6 pb-3 sm:pb-4 md:pb-6">

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
