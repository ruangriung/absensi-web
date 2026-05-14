import { useAuthStore } from '../hooks/useAuthStore';
import { Navigate } from 'react-router-dom';
import { GoogleLoginButton } from '../components/auth/GoogleLoginButton';
import { GOOGLE_CLIENT_ID, API_KEY, SPREADSHEET_ID } from '../utils/constants';

export const LoginPage = () => {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const isConfigured = GOOGLE_CLIENT_ID && API_KEY && SPREADSHEET_ID;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-sm border border-slate-200">
        <div>
          <h2 className="mt-2 text-center text-2xl font-bold text-slate-800 tracking-tight">
            AbsensiHub
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500">
            Masuk dengan akun Google untuk melanjutkan.
          </p>
        </div>
        
        {!isConfigured && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-md text-sm">
            <strong>Perhatian:</strong> Aplikasi belum dikonfigurasi. Silakan tambahkan kredensial di konfigurasi Environment AI Studio:
            <ul className="list-disc ml-5 mt-2 text-xs">
              {!GOOGLE_CLIENT_ID && <li>VITE_GOOGLE_CLIENT_ID</li>}
              {!API_KEY && <li>VITE_GOOGLE_SHEETS_API_KEY</li>}
              {!SPREADSHEET_ID && <li>VITE_SPREADSHEET_ID</li>}
            </ul>
          </div>
        )}

        <div className="mt-8">
          <GoogleLoginButton />
        </div>
        
        <div className="mt-6 border-t border-slate-100 pt-6">
          <p className="text-xs text-center text-slate-400 font-medium">
            Hanya email yang telah terdaftar atau dalam domain yang diizinkan yang dapat melakukan absensi.
          </p>
        </div>
      </div>
    </div>
  );
};
