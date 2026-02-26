import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const quickLinksPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/quick-link/quick-link/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getQuickLinksList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/quick-link/quick-link/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const reorderQuickLinks = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/quick-link/quick-link/change-order', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateQuickLink = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? '/quick-link/quick-link/update' : '/quick-link/quick-link/create',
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

export const getOneQuickLink = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(`/quick-link/quick-link/get-one`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteQuickLink = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/quick-link/quick-link/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const quickLinksFoldersPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/quick-link/quick-link-folders/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteQuickLinkFolder = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/quick-link/quick-link-folders/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getQuickLinkFoldersList = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/quick-link/quick-link-folders/list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateQuickLinkFolder = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/quick-link/quick-link-folders/update'
      : '/quick-link/quick-link-folders/create',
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

export const getOneQuickLinkFolder = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(`/quick-link/quick-link-folders/get-one`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getQuickLinksListRecord = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/quick-link/quick-link/list-record', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
