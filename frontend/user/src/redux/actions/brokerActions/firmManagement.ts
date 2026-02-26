// Utils
import { UNDEFINED } from '@common/constants/defaults';

// API
import { QueryFnType } from '@/api';

// Regions Start
export const getRegions = async (
  getPaginationQuery: QueryFnType,
  payload: {
    page: number;
    limit: number;
    company_id: string;
    order_by?: string;
    order?: string;
    search_str?: string;
  }
) => {
  return await getPaginationQuery('/region/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteRegions = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('/region/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getUsersList = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('/user/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getBrokersList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/broker/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const assignBrokers = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/broker/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const statesList = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('/location/state-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const citiesList = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('/location/city-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteStateAndCity = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/region/state-city/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateRegions = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? '/region/update' : '/region/create',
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

export const getRegionDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/region/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// Regions End

// Regional Administrators And Brokers Start
export const getRoleWiseUsers = async (
  getPaginationQuery: QueryFnType,
  payload: {
    page: number;
    limit: number;
    company_id: string;
    order_by?: string;
    order?: string;
    search_str?: string;
  }
) => {
  return await getPaginationQuery('/user/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateRoleWiseUser = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/user/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getUserDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/user/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getUserSettingsDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/user/settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// Regional Administrators And Brokers End

// Client List Start
export const getBrokersPaginationList = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/broker/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOrganizationDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/organization/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getCompanySettingsDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getCompanyMetaDetails = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/meta/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getBrokerUsers = async (
  getPaginationQuery: QueryFnType,
  payload: {
    page: number;
    limit: number;
    company_id: string;
    order_by?: string;
    order?: string;
    search_str?: string;
  }
) => {
  return await getPaginationQuery('/broker/broker-users', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteAssignBrokers = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/broker/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getBrokerUsersList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/user/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const assignBroker = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('/broker/assign', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getAssignedBrokerList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/company/wellness-assignment/list', payload)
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
  return await getPaginationQuery('/broker/broker-location-paginate', payload)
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
  return await getPaginationQuery('/broker/broker-department-paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteAssignBrokerType = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/broker/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getClientManagementDepartments = async (
  getPaginationQuery: QueryFnType,
  payload: {
    page: number;
    limit: number;
    company_id: string;
    order_by?: string;
    order?: string;
    search_str?: string;
  }
) => {
  return await getPaginationQuery('/department/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateClientManagementDepartment = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/department/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getClientManagementLocations = async (
  getPaginationQuery: QueryFnType,
  payload: {
    page: number;
    limit: number;
    company_id: string;
    order_by?: string;
    order?: string;
    search_str?: string;
  }
) => {
  return await getPaginationQuery('/location/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateClientManagementLocation = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/location/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getUsersLocation = async (
  getPaginationQuery: QueryFnType,
  payload: {
    page: number;
    limit: number;
    company_id: string;
    order_by?: string;
    order?: string;
    search_str?: string;
  }
) => {
  return await getPaginationQuery('/user/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// Client Management End

// Documents Start
export const getDataManagementsList = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/data-management/files/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

// Documents End
