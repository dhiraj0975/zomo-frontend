import { QueryFnType } from '@/api';

export const getAssignedOrganizationPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/company/wellness-assignment/wellness-organization-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getAssignedLocationPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/company/wellness-assignment/wellness-location-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getAssignedDepartmentPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/company/wellness-assignment/wellness-department-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateOrganizationLogo = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/company/wellness-assignment/update',
    payload,
    'put'
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getAssignedOrganizationLogo = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/wellness-assignment/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
