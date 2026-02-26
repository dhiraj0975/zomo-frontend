import { QueryFnType } from '@/api';
import {
  locationUsersError,
  locationUsersRequest,
  locationUsersSuccess,
  orgDataError,
  orgDataRequest,
  orgDataSuccess,
  orgMetaError,
  orgMetaRequest,
  orgMetaSuccess,
  orgSettingsError,
  orgSettingsRequest,
  orgSettingsSuccess,
  orgSupportsError,
  orgSupportsRequest,
  orgSupportsSuccess,
} from '@/redux/slices/organizationSlices/organizationSlice';
import { AppDispatch } from '@/redux/store';
import { UNDEFINED } from '@common/constants/defaults';

// edit organization
export const getOrganizationInformation = (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return (dispatch: AppDispatch) => {
    dispatch(orgDataRequest());
    getOneQuery('/organization/get-one', payload)
      .then((response) => {
        const { success, data } = response.data;
        if (success === 1) {
          dispatch(orgDataSuccess(data));
        } else {
          dispatch(orgDataError(response.data));
        }
      })
      .catch((error) => {
        dispatch(orgDataError(error));
      });
  };
};

export const getOrganizationSettings = (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return (dispatch: AppDispatch) => {
    dispatch(orgSettingsRequest());
    getOneQuery('/company/settings/get-one', payload)
      .then((response) => {
        const { success, data } = response.data;
        if (success === 1) {
          dispatch(orgSettingsSuccess(data));
        } else {
          dispatch(orgSettingsError(response.data));
        }
      })
      .catch((error) => {
        dispatch(orgSettingsError(error));
      });
  };
};

export const getOrganizationMeta = (getOneQuery: QueryFnType, payload: any) => {
  return (dispatch: AppDispatch) => {
    dispatch(orgMetaRequest());
    getOneQuery('/company/meta/get-one', payload)
      .then((response) => {
        const { success, data } = response.data;
        if (success === 1) {
          dispatch(orgMetaSuccess(data));
        } else {
          dispatch(orgMetaError(response.data));
        }
      })
      .catch((error) => {
        dispatch(orgMetaError(error));
      });
  };
};

export const organizationMeta = async (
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

export const organizationSettings = async (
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

export const updateOrganization = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/organization/update', payload, 'put')
    .then(async (response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateOrganizationSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/company/settings/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateOrganizationMeta = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/company/meta/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const handleDeleteEmailAttachment = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/company/meta/delete-attachment', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

// departments
export const getOrgnizationDepartments = async (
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

export const getSingleDepartment = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/department/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateOrganizationDepartment = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? '/department/update' : '/department/create',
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

export const deleteOrganizationDepartment = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/department/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

//locations
export const getOrganizationLocations = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/location/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getLocationsUsersList = (
  getListQuery: QueryFnType,
  payload: any
) => {
  return (dispatch: AppDispatch) => {
    dispatch(locationUsersRequest());
    getListQuery('/user/list', payload)
      .then((response) => {
        const { success, data } = response.data;
        if (success === 1) {
          dispatch(
            locationUsersSuccess({
              data: {
                list: data?.list,
                location: data?.location,
              },
            })
          );
        } else {
          dispatch(locationUsersError(response.data));
        }
      })
      .catch((error) => {
        dispatch(locationUsersError(error));
      });
  };
};

export const getOneLocation = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/location/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateOrganizationLocation = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? '/location/update' : '/location/create',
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

export const deleteOrganizationLocation = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/location/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

// supports
export const getContactSupportData = (
  getListQuery: QueryFnType,
  payload: any
) => {
  return (dispatch: AppDispatch) => {
    dispatch(orgSupportsRequest());
    getListQuery('/company/support/list', payload)
      .then((response) => {
        const { success, data } = response.data;
        if (success === 1) {
          dispatch(orgSupportsSuccess(data));
        } else {
          dispatch(orgSupportsError(response.data));
        }
      })
      .catch((error) => {
        dispatch(orgSupportsError(error));
      });
  };
};

export const addUpdateContactSupport = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? '/company/support/update' : '/company/support/create',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneContactSupport = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/support/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteContactSupport = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/company/support/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getSidebarMenusSettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/side-menu-settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateSidebarMenusSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/company/side-menu-settings/update',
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

// list of organizaton
export const getDepartmentsList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/department/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getLocationsList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/location/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getPlugins = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('/activeplugin/get', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sideMenuSetting = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/side-menu-settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const healthForm = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery(
    '/health-checkup/form-instructions/form-list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const censusCustomeFields = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/census-custom-fields/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const challengesReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/challenge/schedule-challenge/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const challengesGroupReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/challenge/groups/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const challengesTeamReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/challenge/teams/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const eventReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/events/event/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const eventSlotReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/events/event/get-slot-date-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const campaignsReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/incentive/campaign/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const myPlanReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/my-plan/plans/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const quizzesReportList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/quiz/quizzes/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
