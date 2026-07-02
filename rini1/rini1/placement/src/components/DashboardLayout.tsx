import { Outlet } from 'react-router-dom';
import AppSidebar from '@/components/AppSidebar';

const DashboardLayout = () => (
  <div className="flex min-h-screen">
    <AppSidebar />
    <main className="flex-1 p-8 overflow-auto">
      <Outlet />
    </main>
  </div>
);

export default DashboardLayout;
