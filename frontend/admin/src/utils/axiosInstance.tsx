// Libraries
import axios from 'axios';

// Utils
import { REQUEST_CANCELED } from '@common/constants/defaults';

// Utils
import {
  setAccessToken,
  setRefreshToken,
  removeAccessToken,
  removeRefreshToken,
  removeUserMeta,
} from '@/utils/localStorage';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'https://devapi.zomohealth.com',
});

axiosInstance.interceptors.response.use(
  (response: any) => response,
  (error: any) => Promise.reject(error || REQUEST_CANCELED)
);

// Session handler
export const setSession = (
  accessToken: string | null,
  refreshToken: string | null
) => {
  if (accessToken) {
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  } else {
    removeAccessToken();
    removeRefreshToken();
    removeUserMeta();
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

export default axiosInstance;
