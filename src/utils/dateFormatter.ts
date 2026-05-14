import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatDate = (date: Date | string | number, formatStr: string = 'dd MMM yyyy') => {
  return format(new Date(date), formatStr, { locale: id });
};

export const formatTime = (date: Date | string | number) => {
  return format(new Date(date), 'HH:mm', { locale: id });
};

export const getTodayDateString = () => {
  return format(new Date(), 'yyyy-MM-dd');
};
