export interface Karyawan {
  id: string;
  nama: string;
  email: string;
  jabatan: string;
  statusAktif: string;
}

export interface Absensi {
  id: string;
  tanggal: string;
  userId: string;
  status: 'Hadir' | 'Sakit' | 'Izin' | 'Alpa' | '';
  waktu: string;
  keterangan: string;
  diisiOleh: string;
}

export interface UserProfile {
  email: string;
  name: string;
  picture: string;
  role: 'admin' | 'user';
  accessToken: string;
}
