import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const getUpcomingActivitiesSettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(`/up-coming-activities/setting/get-one`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateUpcomingActivitiesSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/up-coming-activities/setting/update'
      : '/up-coming-activities/setting/create',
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

export const manaualActivitiesPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    `/up-coming-activities/manual-up-comings/paginate`,
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateManualActivities = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/up-coming-activities/manual-up-comings/update'
      : '/up-coming-activities/manual-up-comings/create',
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

export const getOneManualActivity = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    `/up-coming-activities/manual-up-comings/get-one`,
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteManualActivity = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery(
    '/up-coming-activities/manual-up-comings/delete',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
