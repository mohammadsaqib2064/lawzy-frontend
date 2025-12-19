import Sidebar from './Sidebar';
import TopNav from './TopNav';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      {/* Main content area - shifts on tablet/desktop, no shift on mobile */}
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64 xl:ml-72 transition-all duration-300">
        <TopNav />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-full px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 md:py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
