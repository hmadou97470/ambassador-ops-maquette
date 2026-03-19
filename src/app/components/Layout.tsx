import { Outlet } from 'react-router';
import { BottomNav } from './BottomNav';

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pb-16 max-w-md mx-auto">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
