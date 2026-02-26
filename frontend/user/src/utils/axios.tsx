import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

axiosInstance.interceptors.response.use(
  (response: any) => response,
  // (error: any) =>
  //   Promise.reject(
  //     (error.response && error.response.data) || 'Something went wrong'
  //   )
  (error: any) => Promise.reject(error)
);

export default axiosInstance;
