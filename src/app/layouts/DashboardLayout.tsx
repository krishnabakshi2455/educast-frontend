import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Toaster } from 'sonner';

export const DashboardLayout = () => (
  <div className="min-h-screen bg-gray-50">
    <Sidebar />
    {/* lg: offset for fixed sidebar, mobile: offset for top bar */}
    <main className="lg:ml-64 pt-14 lg:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Outlet />
      </div>
    </main>
    <Toaster position="top-right" richColors closeButton />
  </div>
);