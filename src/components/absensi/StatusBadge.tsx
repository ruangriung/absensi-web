import { cn } from '../common/Button';

export const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    Hadir: "bg-[#DEF7EC] text-[#03543F]",
    Sakit: "bg-[#FEF3C7] text-[#92400E]",
    Izin: "bg-[#E1EFFE] text-[#1E429F]",
    Alpa: "bg-[#FDE8E8] text-[#9B1C1C]",
  };

  const style = map[status] || "bg-gray-100 text-gray-800 border-gray-200";

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide", style)}>
      {status || 'Belum Absen'}
    </span>
  );
};
