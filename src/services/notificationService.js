import toast from 'react-hot-toast';

export const notificationService = {
  success(message) {
    toast.success(message, { duration: 2800 });
  },
  error(message) {
    toast.error(message, { duration: 3600 });
  },
  info(message) {
    toast(message, { icon: 'ℹ️', duration: 2800 });
  },
};