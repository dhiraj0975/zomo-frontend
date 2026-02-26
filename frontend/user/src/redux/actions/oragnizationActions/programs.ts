import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const getHealthInstructionData = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('health-checkup/form-instructions/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateHealthInstruction = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? 'health-checkup/form-instructions/update'
      : 'health-checkup/form-instructions/create',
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

export const previewPDF = async (addUpdateQuery: QueryFnType, payload: any) => {
  return await addUpdateQuery(
    'health-checkup/form-instructions/pdf-preview',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const resetHRA = async (addUpdateQuery: QueryFnType, payload: any) => {
  return await addUpdateQuery(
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

export const getQuestionnaireSettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    '/health-checkup/questionnaire-settings/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateQuestionnaireSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? '/health-checkup/questionnaire-settings/update'
      : '/health-checkup/questionnaire-settings/create',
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

export const additionalQuestionnaireUserPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'health-checkup/questionnaire-users/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneAdditionalQuestionnaireUser = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'health-checkup/questionnaire-users/get-one',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDepartmentsFromLocationId = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'health-checkup/download-forms/dept-loc-list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createFormDownload = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('health-checkup/download-forms/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const FormDownloadPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'health-checkup/download-forms/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDownloadFormFile = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('health-checkup/download-forms/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sendFormMail = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'health-checkup/form-instructions/send-forms',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sendFormRequestPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'incentive/incentivereports/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sendFormRequestedUserPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'health-checkup/form-send-request-user/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
