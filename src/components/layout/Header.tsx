import { useAuthStore } from '../../hooks/useAuthStore';
import { getTodayDateString, formatDate } from '../../utils/dateFormatter';

export const Header = () => {
  const { user } = useAuthStore();
  
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-slate-800">
          {formatDate(getTodayDateString(), 'EEEE, dd MMMM yyyy')}
        </h1>
        <div className="flex items-center gap-2 px-2 py-1 bg-emerald-50 rounded-full border border-emerald-100 hidden md:flex">
          <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_0_2px_rgba(16,185,129,0.2)]"></div>
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Live Syncing</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex flex-col items-end hidden sm:flex">
          <span className="text-sm font-medium text-slate-900">{user?.name}</span>
          <span className="text-xs text-slate-500">{user?.role === 'admin' ? 'Administrator' : 'User'}</span>
        </div>
        {user?.picture ? (
          <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden flex-shrink-0">
            <img 
              src={user.picture} 
              alt={user.name} 
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold flex-shrink-0">
            {user?.name?.charAt(0) || 'U'}
          </div>
        )}
      </div>
    </header>
  );
};
