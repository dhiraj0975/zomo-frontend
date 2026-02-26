import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const getCategoriesData = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/category/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getActivitiesList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/activity/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getActivitiesData = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/activity/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddEditActvity = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'activity/update' : 'activity/create',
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

export const singleActivityData = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('activity/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getActivityFormData = async (
  getPaginationQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await getPaginationQuery(
    reimbursement
      ? 'reimbursement/create-forms/paginate'
      : 'activitytracker/create-forms/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getActivityFormList = async (
  getListQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await getListQuery(
    reimbursement
      ? 'reimbursement/create-forms/form-list'
      : 'activitytracker/create-forms/form-list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateActivityForm = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any,
  reimbursement?: boolean
) => {
  return await addUpdateQuery(
    id
      ? reimbursement
        ? 'reimbursement/create-forms/update'
        : 'activitytracker/create-forms/update'
      : reimbursement
      ? 'reimbursement/create-forms/create'
      : 'activitytracker/create-forms/create',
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

export const singleActivityFormData = async (
  getOneQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await getOneQuery(
    reimbursement
      ? 'reimbursement/create-forms/get-one'
      : 'activitytracker/create-forms/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteActivityForm = async (
  deleteQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await deleteQuery(
    reimbursement
      ? 'reimbursement/create-forms/delete'
      : 'activitytracker/create-forms/delete',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getActivitiesReviewData = async (
  getPaginationQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await getPaginationQuery(
    reimbursement
      ? 'reimbursement/submit-forms/paginate'
      : 'activitytracker/submit-forms/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const singleActivityReviewData = async (
  getOneQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await getOneQuery(
    reimbursement
      ? 'reimbursement/submit-forms/get-one'
      : 'activitytracker/submit-forms/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateActivityReview = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await addUpdateQuery(
    reimbursement
      ? 'reimbursement/submit-forms/update'
      : 'activitytracker/submit-forms/update',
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

export const multipleActivityReviewUpdate = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  reimbursement?: boolean
) => {
  return await addUpdateQuery(
    reimbursement
      ? 'reimbursement/submit-forms/multiple-approve'
      : 'activitytracker/submit-forms/multiple-approve',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
