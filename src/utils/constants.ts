export const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID || '';
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
export const API_KEY = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY || '';
export const ALLOWED_DOMAIN = import.meta.env.VITE_ALLOWED_DOMAIN || '';
export const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || '').split(',').map((e: string) => e.trim());

export const SHEETS = {
  KARYAWAN: 'karyawan',
  ABSENSI: 'absensi',
  USERS: 'users',
};
