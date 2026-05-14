import { useState, FormEvent } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Layout } from '../components/layout/Layout';
import { useKaryawan } from '../hooks/useGoogleSheets';
import { useAuthStore } from '../hooks/useAuthStore';
import { Button } from '../components/common/Button';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { appendSheetData, updateSheetData, fetchSheetData } from '../services/googleSheetsService';
import { Navigate } from 'react-router-dom';

export const AdminPage = () => {
  const { user } = useAuthStore();
  const { data: karyawanList, isLoading } = useKaryawan();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ id: '', nama: '', email: '', jabatan: '', statusAktif: 'Aktif' });
  const [isEditing, setIsEditing] = useState(false);

  const addUpdateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      if (!user?.accessToken) throw new Error('Not auth');
      const rows = await fetchSheetData('karyawan!A2:E', user.accessToken);
      const index = rows.findIndex(r => r[0] === data.id);
      
      const rowData = [data.id, data.nama, data.email, data.jabatan, data.statusAktif];
      
      if (isEditing && index >= 0) {
        const sheetRowNumber = index + 2;
        await updateSheetData(`karyawan!A${sheetRowNumber}:E${sheetRowNumber}`, [rowData], user.accessToken);
      } else {
        await appendSheetData('karyawan!A:E', [rowData], user.accessToken);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['karyawan'] });
      setFormData({ id: '', nama: '', email: '', jabatan: '', statusAktif: 'Aktif' });
      setIsEditing(false);
    }
  });

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.nama) return;
    addUpdateMutation.mutate(formData);
  };

  const handleEdit = (karyawan: any) => {
    setFormData(karyawan);
    setIsEditing(true);
  };

  return (
    <Layout>
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Admin Panel</h1>
          <p className="mt-1 text-sm text-slate-500">Kelola data karyawan atau murid.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        <div className="lg:col-span-1 bg-white p-5 rounded-xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-lg font-medium mb-4 text-slate-800">{isEditing ? 'Edit Data' : 'Tambah Data'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div>
              <label className="block text-slate-600 mb-1 font-medium">ID (Unik)</label>
              <input 
                type="text" 
                value={formData.id} 
                onChange={e => setFormData({...formData, id: e.target.value})}
                disabled={isEditing}
                className="w-full border border-slate-200 rounded-md px-3 py-2 disabled:bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500" 
                required
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Nama Lengkap</label>
              <input 
                type="text" 
                value={formData.nama} 
                onChange={e => setFormData({...formData, nama: e.target.value})}
                className="w-full border border-slate-200 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" 
                required
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Email</label>
              <input 
                type="email" 
                value={formData.email} 
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full border border-slate-200 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Kelas/Jabatan</label>
              <input 
                type="text" 
                value={formData.jabatan} 
                onChange={e => setFormData({...formData, jabatan: e.target.value})}
                className="w-full border border-slate-200 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Status</label>
              <select 
                value={formData.statusAktif} 
                onChange={e => setFormData({...formData, statusAktif: e.target.value})}
                className="w-full border border-slate-200 rounded-md px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit" isLoading={addUpdateMutation.isPending} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                {isEditing ? 'Simpan Edit' : 'Tambah Baru'}
              </Button>
              {isEditing && (
                <Button 
                  type="button" 
                  variant="secondary" 
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({ id: '', nama: '', email: '', jabatan: '', statusAktif: 'Aktif' });
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  Batal
                </Button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="overflow-x-auto flex-1 outline-none">
              <table className="w-full text-left border-collapse outline-none">
                <thead className="bg-slate-50 sticky top-0 z-10">
                  <tr className="border-b border-slate-200">
                    <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">ID</th>
                    <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Nama Lengkap</th>
                    <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Jabatan</th>
                    <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm overflow-y-auto">
                  {karyawanList?.map(k => (
                    <tr key={k.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-slate-600">{k.id}</td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900">{k.nama}</div>
                        <div className="text-[10px] text-slate-400">{k.email || '-'}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{k.jabatan || '-'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${k.statusAktif === 'Aktif' ? 'bg-[#DEF7EC] text-[#03543F]' : 'bg-[#FDE8E8] text-[#9B1C1C]'}`}>
                          {k.statusAktif}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(k)} className="text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 font-bold px-3">Edit</Button>
                      </td>
                    </tr>
                  ))}
                  {(!karyawanList || karyawanList.length === 0) && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-slate-500">Belum ada data.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};
