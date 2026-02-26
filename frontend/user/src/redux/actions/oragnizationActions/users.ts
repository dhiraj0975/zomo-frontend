import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const userDataPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('user/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const upateUsers = async (addUpdateQuery: QueryFnType, payload: any) => {
  return await addUpdateQuery('/user/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createAndUpdateUser = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? '/user/update' : '/user/create',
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

export const createAndUpdateUserSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? '/user/settings/update' : '/user/settings/create',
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

export const getSingleUser = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('/user/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getSingleUserSettings = async (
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

export const getHealthPlansList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/user/get-health-plan', payload)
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

// survey popup
export const surveyPopupPaginate = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('survey/popup/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateSurveyPopup = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? '/survey/popup/update' : '/survey/popup/create',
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

export const deleteSurveyPopup = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/survey/popup/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getSurveyPopup = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/survey/popup/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const surveyQuestionsPaginate = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('survey/questions/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteSurveyQuestion = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/survey/questions/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateSurveyQuestion = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? '/survey/questions/update' : '/survey/questions/create',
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

export const getSurveyQuestion = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/survey/questions/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const surveyAnsPaginate = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('survey/answers/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteSurveyAns = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/survey/answers/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateSurveyAns = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? '/survey/answers/update' : '/survey/answers/create',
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

export const getSurveyAns = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('/survey/answers/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const downloadCensusTemplate = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('user/employee-export', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const uploadCensusSheet = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('import-user-request/create', payload)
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
  return await getOneQuery('import-user-request/mapping-data', payload)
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
  return await addUpdateQuery('import-user-request/save-mapping-data', payload)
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
  return await addUpdateQuery('import-user-request/import-cancel', payload)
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
  return await getListQuery('import-user-request/show-mapping-data', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const censusImportProcess = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('census/import-user-process', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const importedUserHistoryPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('import-user-request/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const importedUserListUndo = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('import-user-request/undo-request-data', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const customCensusFieldPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'company/census-custom-fields/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createUpdateCensusField = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'company/census-custom-fields/update'
      : 'company/census-custom-fields/create',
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

export const deleteCensusField = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('company/census-custom-fields/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getCensusField = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('company/census-custom-fields/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getAssignedChampionPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/company/wellness-assignment/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getAssignedChampionList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('company/wellness-assignment/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneAssignedChampion = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('company/wellness-assignment/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getChampionUserList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('user/champions-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteAssignChampion = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('company/wellness-assignment/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const assignChampion = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('company/wellness-assignment/assign', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getChampionReportSettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/company/report-menu-settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateChampionReportSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/company/report-menu-settings/update',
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

export const censusProcessStep = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('census/import-user-process-step', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
