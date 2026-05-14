import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useAuthStore } from '../../hooks/useAuthStore';
import { Navigate } from 'react-router-dom';

export const Layout = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex flex-col flex-1 w-0 overflow-hidden">
        <Header />
        <main className="flex-1 relative overflow-hidden flex flex-col focus:outline-none">
          <div className="max-w-7xl w-full mx-auto p-6 flex flex-col flex-1 overflow-hidden">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
