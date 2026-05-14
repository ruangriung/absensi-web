import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Layout } from '../components/layout/Layout';
import { useAuthStore } from '../hooks/useAuthStore';
import { fetchSheetData } from '../services/googleSheetsService';
import { StatusBadge } from '../components/absensi/StatusBadge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { formatDate, formatTime } from '../utils/dateFormatter';
import { Button } from '../components/common/Button';

export const LaporanPage = () => {
  const { user } = useAuthStore();
  const [filterDate, setFilterDate] = useState('');
  
  const { data: allAbsensi, isLoading } = useQuery({
    queryKey: ['absensi-all'],
    queryFn: async () => {
      const rows = await fetchSheetData('absensi!A2:G', user?.accessToken);
      return rows.map((row: any[]) => ({
        id: row[0] || '',
        tanggal: row[1] || '',
        userId: row[2] || '',
        status: row[3] || '',
        waktu: row[4] || '',
        keterangan: row[5] || '',
        diisiOleh: row[6] || '',
      })).reverse(); // Show latest first
    },
    enabled: !!user?.accessToken,
  });

  const { data: karyawanList } = useQuery({
    queryKey: ['karyawan'],
    queryFn: async () => {
      const rows = await fetchSheetData('karyawan!A2:E', user?.accessToken);
      return rows.map((row: any[]) => ({
        id: row[0] || '',
        nama: row[1] || '',
      }));
    },
    enabled: !!user?.accessToken,
  });

  const filteredData = allAbsensi?.filter(item => {
    if (filterDate && item.tanggal !== filterDate) return false;
    return true;
  }) || [];

  const handleExportCSV = () => {
    if (!filteredData.length) return;
    
    const headers = ['Tanggal', 'ID Murid/Karyawan', 'Nama', 'Status', 'Waktu', 'Keterangan', 'Diisi Oleh'];
    const csvContent = [
      headers.join(','),
      ...filteredData.map(item => {
        const nama = karyawanList?.find(k => k.id === item.userId)?.nama || '-';
        return `${item.tanggal},${item.userId},"${nama}",${item.status},${item.waktu},"${item.keterangan}",${item.diisiOleh}`;
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `laporan-absensi${filterDate ? `-${filterDate}` : ''}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Laporan Absensi</h1>
          <p className="mt-1 text-sm text-slate-500">Melihat riwayat absensi keseluruhan.</p>
        </div>
        
        <div className="flex gap-4 items-center">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Filter Tanggal</label>
            <input 
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="border border-slate-200 rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 bg-white"
            />
          </div>
          <div className="pt-[18px]">
            <Button onClick={handleExportCSV} className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm" size="sm">Export Excel</Button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col flex-1 overflow-hidden">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="overflow-x-auto flex-1 outline-none">
            <table className="w-full text-left border-collapse outline-none">
              <thead className="bg-slate-50 sticky top-0 z-10">
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tanggal</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Nama</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Waktu</th>
                  <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Diisi Oleh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm overflow-y-auto">
                {filteredData.map((item, idx) => {
                  const nama = karyawanList?.find(k => k.id === item.userId)?.nama || item.userId;
                  return (
                    <tr key={`${item.id}-${idx}`} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-slate-600">{formatDate(item.tanggal)}</td>
                      <td className="px-4 py-3 font-medium text-slate-900">{nama}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3 text-slate-600 tabular-nums">
                        {item.waktu ? formatTime(new Date(item.waktu)) : '-'}
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-xs">{item.diisiOleh}</td>
                    </tr>
                  )
                })}
                {filteredData.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                      Tidak ada data absensi ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};
