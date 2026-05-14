import { ReactNode } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, LogOut } from 'lucide-react';
import { useAuthStore } from '../../hooks/useAuthStore';
import { cn } from '../common/Button';

export const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Admin Panel', path: '/admin', icon: Users, adminOnly: true },
    { name: 'Laporan', path: '/laporan', icon: FileText },
  ];

  return (
    <div className="flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 h-full">
      <div className="flex items-center p-6 border-b border-slate-800 gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">A</div>
        <h1 className="text-white font-semibold text-lg tracking-tight">AbsensiHub</h1>
      </div>
      
      <div className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Menu Utama</div>
        {navItems.map((item) => {
          if (item.adminOnly && user?.role !== 'admin') return null;
          
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-slate-800 text-white" 
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
              {item.name}
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="flex items-center w-full px-3 py-2 text-sm font-medium text-rose-400 rounded-md hover:bg-slate-800 hover:text-rose-300 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Keluar
        </button>
      </div>
    </div>
  );
};
