import { useState } from 'react';
import { useKaryawan, useAbsensiToday, useUpdateAbsensi } from '../../hooks/useGoogleSheets';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { StatusBadge } from './StatusBadge';
import { Button } from '../common/Button';
import { formatTime } from '../../utils/dateFormatter';

export const AbsensiTable = () => {
  const { data: karyawanList, isLoading: isLoadingKaryawan } = useKaryawan();
  const { data: absensiList, isLoading: isLoadingAbsensi } = useAbsensiToday();
  const { mutate: updateAbsensi, isPending } = useUpdateAbsensi();
  
  const [activeId, setActiveId] = useState<string | null>(null);

  if (isLoadingKaryawan || isLoadingAbsensi) {
    return <LoadingSpinner />;
  }

  // Filter only active employees/students
  const activeKaryawan = karyawanList?.filter(k => k.statusAktif === 'Aktif' || k.statusAktif === 'Y') || [];

  const handleAbsensi = (karyawanId: string, status: string) => {
    setActiveId(karyawanId);
    updateAbsensi(
      { karyawanId, status }, 
      { onSettled: () => setActiveId(null) }
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col flex-1 overflow-hidden">
      <div className="overflow-x-auto flex-1 outline-none">
        <table className="w-full text-left border-collapse outline-none">
          <thead className="bg-slate-50 sticky top-0 z-10">
            <tr className="border-b border-slate-200">
              <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider w-12">No</th>
              <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Nama Lengkap</th>
              <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kelas/Jabatan</th>
              <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider w-24">Waktu</th>
              <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Aksi Absensi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm overflow-y-auto">
            {activeKaryawan.map((k, index) => {
              const absen = absensiList?.find(a => a.userId === k.id);
              
              return (
                <tr key={k.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-slate-500">{String(index + 1).padStart(2, '0')}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{k.nama}</div>
                    <div className="text-[10px] text-slate-400">{k.email || '-'}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{k.jabatan || '-'}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={absen?.status || ''} />
                  </td>
                  <td className="px-4 py-3 text-slate-600 tabular-nums">
                    {absen?.waktu ? formatTime(new Date(absen.waktu)) : '--:--'}
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button 
                      className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold hover:bg-emerald-100 disabled:opacity-50"
                      onClick={() => handleAbsensi(k.id, 'Hadir')}
                      disabled={isPending && activeId === k.id}
                    >
                      H
                    </button>
                    <button 
                      className="px-2 py-1 bg-amber-50 text-amber-600 rounded text-[10px] font-bold hover:bg-amber-100 disabled:opacity-50"
                      onClick={() => handleAbsensi(k.id, 'Sakit')}
                      disabled={isPending && activeId === k.id}
                    >
                      S
                    </button>
                    <button 
                      className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-[10px] font-bold hover:bg-blue-100 disabled:opacity-50"
                      onClick={() => handleAbsensi(k.id, 'Izin')}
                      disabled={isPending && activeId === k.id}
                    >
                      I
                    </button>
                    <button 
                      className="px-2 py-1 bg-rose-50 text-rose-600 rounded text-[10px] font-bold hover:bg-rose-100 disabled:opacity-50"
                      onClick={() => handleAbsensi(k.id, 'Alpa')}
                      disabled={isPending && activeId === k.id}
                    >
                      A
                    </button>
                  </td>
                </tr>
              );
            })}
            
            {activeKaryawan.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  Tidak ada data karyawan/murid aktif.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-auto p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
        <div className="flex gap-4">
          <span>Menampilkan {activeKaryawan.length} data</span>
        </div>
      </div>
    </div>
  );
};
