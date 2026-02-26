'use client';

// Libraries
import { createContext, useEffect, useReducer } from 'react';

// Utils
import axios, { setSession } from '@/utils/axiosInstance';
import {
  setUserMeta,
  getAccessToken,
  getRefreshToken,
  getUserMeta,
  clearAllLocalStorage,
} from '@/utils/localStorage';
import { RESET_STORE, NULL } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';

// Redux
import { store } from '@/redux/store';
interface InitialState {
  isAuthenticated: boolean;
  isInitialized: boolean;
  user: object | any;
  userRole: number | null;
  logoutFlag: boolean;
  callbackPath: {
    pathname: string | null;
    role: number | null;
  };
}

const initialState: InitialState = {
  isAuthenticated: false,
  isInitialized: false,
  user: NULL,
  userRole: NULL,
  logoutFlag: false,
  callbackPath: {
    pathname: NULL,
    role: NULL,
  },
};

const handlers: any = {
  INITIALIZE: (state: any, action: any) => {
    const { isAuthenticated, user, userRole } = action.payload;
    return {
      ...state,
      isAuthenticated,
      isInitialized: true,
      user,
      userRole,
      logoutFlag: false,
      callbackPath: NULL,
    };
  },
  UPDATE_PROFILE: (state: any, action: any) => {
    const { user } = action.payload;
    return {
      ...state,
      user,
    };
  },
  LOGOUT: (state: any, action: any) => {
    const { logoutFlag, callbackPath } = action.payload;
    return {
      ...state,
      isAuthenticated: false,
      isInitialized: true,
      user: NULL,
      userRole: NULL,
      logoutFlag,
      callbackPath,
    };
  },
};

const reducer = (state: any, action: any) =>
  handlers[action.type] ? handlers[action.type](state, action) : state;

const AuthContext = createContext({
  ...initialState,
  method: 'jwt',
  initialize: () => Promise.resolve(),
  login: (
    email: string,
    password: string,
    serverErrorToast: (message: any) => void,
    setLoading: (loading: boolean) => void
  ) => Promise.resolve(),
  updateProfile: (newData: any) => Promise.resolve(),
  logout: (email: string, pathname?: string) => Promise.resolve(),
});

function AuthProvider({ children }: any) {
  const { getDetails } = useApiQueries();
  const [state, dispatch] = useReducer(reducer, initialState);

  const autoLogout = () => {
    clearAllLocalStorage();
    dispatch({
      type: 'LOGOUT',
      payload: {
        logoutFlag: false,
        callbackPath: NULL,
      },
    });
  };

  const initialize = async (userMeta?: any) => {
    try {
      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();
      const userDetails = userMeta || getUserMeta();

      if (accessToken) {
        setSession(accessToken, refreshToken);
        if (
          window?.location?.pathname?.split('/')?.[1] === 'download-document'
        ) {
          return dispatch({
            type: 'INITIALIZE',
            payload: {
              isAuthenticated: true,
              user: NULL,
              userRole: NULL,
            },
          });
        }
        if (userDetails?.role_id) {
          return dispatch({
            type: 'INITIALIZE',
            payload: {
              isAuthenticated: true,
              user: userDetails || NULL,
              userRole: userDetails?.role_id,
            },
          });
        }
        return autoLogout();
      } else {
        return autoLogout();
      }
    } catch (error) {
      return autoLogout();
    }
  };

  useEffect(() => {
    initialize();
  }, []);

  const login = async (
    email: string,
    password: string,
    serverErrorToast: (message: any) => void,
    setLoading: (loading: boolean) => void
  ) => {
    try {
      const response = await axios.post('/auth/login', {
        email,
        password,
        role_id: 1,
      });
      if (!response?.data?.success) {
        setLoading(false);
        serverErrorToast(response);
        return response;
      }
      setSession(
        response?.data?.data?.accessToken,
        response?.data?.data?.refreshToken
      );
      setUserMeta(response?.data?.data?.user_meta);
      initialize(response?.data?.data?.user_meta);
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
      return error;
    }
  };

  const updateProfile = async (newData: any) => {
    setUserMeta(newData);
    dispatch({
      type: 'UPDATE_PROFILE',
      payload: {
        user: newData,
      },
    });
  };

  const logout = (email: string, pathname?: string) => {
    if (email) axios.post('/auth/logout', { email });
    clearAllLocalStorage();
    store.dispatch({ type: RESET_STORE });
    dispatch({
      type: 'LOGOUT',
      payload: {
        logoutFlag: true,
        callbackPath: {
          pathname: pathname || NULL,
          role: state?.userRole || NULL,
        },
      },
    });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        method: 'jwt',
        initialize,
        login,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
