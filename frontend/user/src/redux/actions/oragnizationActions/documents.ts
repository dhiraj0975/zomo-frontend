import { QueryFnType } from '@/api';
import {
  setDocumentListData,
  setDocumentListError,
  setDocumentListLoading,
} from '@/redux/slices/organizationSlices/documentSlice';
import { dispatch } from '@/redux/store';
import { UNDEFINED } from '@common/constants/defaults';

export const documentsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/data-management/document/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteDocument = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/data-management/document/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateDocument = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/data-management/document/update'
      : '/data-management/document/create',
    payload,
    id ? 'put' : UNDEFINED
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneDocument = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/data-management/document/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const filesPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('data-management/files/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteFile = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('data-management/files/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateFile = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'data-management/files/update' : 'data-management/files/create',
    payload,
    id ? 'put' : UNDEFINED
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneFile = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('data-management/files/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDocumentList = (getListQuery: QueryFnType, payload: any) => {
  dispatch(setDocumentListLoading());
  return async () =>
    getListQuery('data-management/document/list', payload)
      .then((response) => {
        const { data, success } = response.data;
        if (success === 1) {
          dispatch(setDocumentListData(data));
        } else {
          dispatch(setDocumentListError(response.data));
        }
      })
      .catch((error) => {
        dispatch(setDocumentListError(error));
      });
};
