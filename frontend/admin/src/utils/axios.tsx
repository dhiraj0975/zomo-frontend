// Libraries
import axios from 'axios';

// Utils
import { REQUEST_CANCELED } from '@/utils/constants';

const axiosInstance = axios.create({
  // baseURL: process.env.NEXT_PUBLIC_API_URL,
  baseURL: 'http://192.168.1.139:3002',
});

axiosInstance.interceptors.response.use(
  (response: any) => response,
  (error: any) => Promise.reject(error || REQUEST_CANCELED)
);

export default axiosInstance;
