import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const getCampaignsList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/incentive/campaign/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getCampaignUsersList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/campaign/custom-point/get-org-users', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getCampaignsActivityList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'campaign/custom-point/get-campaign-activitys',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createCustomPoint = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/campaign/custom-point/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const customPointPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/campaign/custom-point/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const customPointDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/campaign/custom-point/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const downloadCustomPointTemplate = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/campaign/custom-point/download-templete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const UploadCustomPointTemplate = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/campaign/custom-point/custom-point-upload',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ImportCustomPointTemplate = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/custom-point/import-custom-point', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getMappingData = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/campaign/custom-point/mapping-data', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const cancelMappingData = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/campaign/custom-point/import-cancel', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const saveMappingData = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/campaign/custom-point/save-mapping-data',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const showMappingData = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/campaign/custom-point/show-mapping-data', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const importedPointsListUndo = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/campaign/custom-point/undo-request-data',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const requestedPointsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/campaign/custom-point/request-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const requestedPointsDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/campaign/custom-point/request-delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getPointSliderSetting = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/campaign/slider-settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdatePointSliderSetting = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/campaign/slider-settings/update'
      : '/campaign/slider-settings/create',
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

export const orgDashboardListData = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/campaign/front/campaign-data', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
