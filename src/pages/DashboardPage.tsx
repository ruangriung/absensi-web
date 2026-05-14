import { Layout } from '../components/layout/Layout';
import { AbsensiTable } from '../components/absensi/AbsensiTable';

export const DashboardPage = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-800">Dashboard Absensi</h1>
        <p className="mt-1 text-sm text-slate-500 relative z-20">
          Kelola kehadiran karyawan/murid untuk hari ini secara real-time.
        </p>
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <AbsensiTable />
      </div>
    </Layout>
  );
};
