import { QueryFnType } from '@/api';

export const massMailRequestsDataPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/masscommnication/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createAndUpdateMassMail = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/masscommnication/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDefaultTemplate = async (addUpdateQuery: QueryFnType) => {
  return await addUpdateQuery('/masscommnication/default-data', {})
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteMassMail = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/masscommnication/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
