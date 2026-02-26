import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const ehaSurveyTabPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('health-assessment/tabs/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEhaSurveyTab = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'health-assessment/tabs/update' : 'health-assessment/tabs/create',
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

export const getOneEhaSurveyTab = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('health-assessment/tabs/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEhaSurveyTabList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('health-assessment/tabs/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteEhaSurveyTab = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('health-assessment/tabs/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ehaSurveyTabReorder = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('health-assessment/tabs/change-order', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEhaSurveyQue = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'health-assessment/assessment-questions/update'
      : 'health-assessment/assessment-questions/create',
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

export const ehaSurveyQueList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'health-assessment/assessment-questions/list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ehaSurveyQuePaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'health-assessment/assessment-questions/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneEhaSurveyQue = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'health-assessment/assessment-questions/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteEhaSurveyQue = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery(
    'health-assessment/assessment-questions/delete',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ehaSurveyQueReorder = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'health-assessment/assessment-questions/change-order',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ehaSurveyOptionPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'health-assessment/assessment-options/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEhaSurveyOption = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'health-assessment/assessment-options/update'
      : 'health-assessment/assessment-options/create',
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

export const ehaSurveyOptionList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'health-assessment/assessment-options/list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneEhaSurveyOption = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'health-assessment/assessment-options/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteEhaSurveyOption = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery(
    'health-assessment/assessment-options/delete',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const ehaSurveyOptionReorder = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'health-assessment/assessment-options/change-order',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEhaSurveyResultList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('health-assessment/results/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ehaSurveyResultPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('health-assessment/results/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneEhaSurveyResult = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('health-assessment/results/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteEhaSurveyResult = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('health-assessment/results/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEhaSurveyResult = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'health-assessment/results/update'
      : 'health-assessment/results/create',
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

export const ehaSurveyResultReorder = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('health-assessment/results/change-order', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEhaSurveySettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? '/health-assessment/settings/update'
      : '/health-assessment/settings/create',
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

export const getOneEhaSurveySettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/health-assessment/settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const resetEha = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'health-assessment/assessments/HRA-Reset',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
