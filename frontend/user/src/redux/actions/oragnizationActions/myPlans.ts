import { QueryFnType } from '@/api';

export const completeActivitiesPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('my-plan/complete-activity/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneActivities = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(`my-plan/complete-activity/get-one`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const activitiesStatusUpdate = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    `my-plan/complete-activity/update`,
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
