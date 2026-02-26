import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

// Assets api start
export const addAssets = async (addUpdateQuery: QueryFnType, payload: any) => {
  return await addUpdateQuery('communication/email-assets/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const assetsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'communication/email-assets/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteAssets = async (deleteQuery: QueryFnType, id: any) => {
  return await deleteQuery(`communication/email-assets/delete`, {
    key: id,
  })
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// Assets api end

// Them api start
export const getCommunicationTheme = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('communication/email-theme-color/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateCommunicationTheme = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'communication/email-theme-color/update',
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
// Theme api end

// Campaigns api start
export const campaignsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'communication/email-campaign-requests/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneCampaign = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'communication/email-campaign-requests/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCampaign = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? 'communication/email-campaign-requests/update'
      : 'communication/email-campaign-requests/create',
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

export const getEmailContacts = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'communication/email-campaign-requests/get-email-contects',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getFromMails = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/communication/email-campaign-requests/get-from-emails',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCommunicationSchedule = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/communication/email-campaign-requests/step-two',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateCampaignStatus = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/communication/email-campaign-requests/change-status',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDefTemplateItems = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'communication/email-campaign-requests/get-default-template-items',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDefTemplateSubItems = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'communication/email-campaign-requests/get-default-template-sub-items',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmailCampaignRequests = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'communication/email-campaign-requests/view-campaign',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmailCampaignRequestsDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'communication/email-campaign-requests/details-campaign',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sendTextEmail = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'communication/email-campaign-requests/send-test-mail',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

// Campaigns api end

// Templates api start
export const templatesPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/communication/email-campaign-templates/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const templatesStatusUpdate = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/communication/email-campaign-templates/status',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneTemplate = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    '/communication/email-campaign-templates/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateTemplate = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/communication/email-campaign-templates/update'
      : '/communication/email-campaign-templates/create',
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

export const copyTemplate = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'communication/email-campaign-templates/copy-template',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
