import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchSheetData, appendSheetData, updateSheetData } from '../services/googleSheetsService';
import { useAuthStore } from './useAuthStore';
import { Karyawan, Absensi } from '../types';
import { getTodayDateString } from '../utils/dateFormatter';

export const useKaryawan = () => {
  const { user } = useAuthStore();
  
  return useQuery({
    queryKey: ['karyawan'],
    queryFn: async () => {
      const rows = await fetchSheetData('karyawan!A2:E', user?.accessToken);
      return rows.map((row: any[]) => ({
        id: row[0] || '',
        nama: row[1] || '',
        email: row[2] || '',
        jabatan: row[3] || '',
        statusAktif: row[4] || '',
      })) as Karyawan[];
    },
  });
};

export const useAbsensiToday = () => {
  const { user } = useAuthStore();
  
  return useQuery({
    queryKey: ['absensi', getTodayDateString()],
    queryFn: async () => {
      const rows = await fetchSheetData('absensi!A2:G', user?.accessToken);
      const today = getTodayDateString();
      
      const parsed = rows.map((row: any[], index: number) => ({
        _rowIndex: index + 2, // +2 because A2 is row 2
        id: row[0] || '',
        tanggal: row[1] || '',
        userId: row[2] || '',
        status: row[3] || '',
        waktu: row[4] || '',
        keterangan: row[5] || '',
        diisiOleh: row[6] || '',
      }));
      
      return parsed.filter(a => a.tanggal === today);
    },
    refetchInterval: 5000, // Poll every 5 seconds
  });
};

export const useUpdateAbsensi = () => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      karyawanId,
      status,
      keterangan = '',
    }: {
      karyawanId: string;
      status: string;
      keterangan?: string;
    }) => {
      if (!user?.accessToken) throw new Error('Not authenticated');

      const today = getTodayDateString();
      const time = new Date().toISOString();
      const newId = `${today}-${karyawanId}`;

      // Fetch all to find if we append or update
      const rows = await fetchSheetData('absensi!A2:G', user.accessToken);
      
      const existingRowIndex = rows.findIndex(row => row[0] === newId);

      const rowData = [
        newId,
        today,
        karyawanId,
        status,
        time,
        keterangan,
        user.email,
      ];

      if (existingRowIndex >= 0) {
        // Update existing row
        const sheetRowNumber = existingRowIndex + 2;
        await updateSheetData(`absensi!A${sheetRowNumber}:G${sheetRowNumber}`, [rowData], user.accessToken);
      } else {
        // Append new row
        await appendSheetData('absensi!A:G', [rowData], user.accessToken);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['absensi', getTodayDateString()] });
    },
  });
};
