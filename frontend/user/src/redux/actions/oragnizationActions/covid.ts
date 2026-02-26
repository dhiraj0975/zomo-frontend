import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const getOneCovidSettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCovidSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'covid/settings/update' : 'covid/settings/create',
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

export const covidQuestionPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('covid/questions/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneCovidQuestion = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/questions/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getCovidQuestionList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('covid/questions/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCovidQuestions = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'covid/questions/update' : 'covid/questions/create',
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

export const covidQuestionsDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('covid/questions/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const covidAnswersPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('covid/answers/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneCovidAnswer = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/answers/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCovidAnswer = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'covid/answers/update' : 'covid/answers/create',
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

export const covidAnswersDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('covid/answers/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const covidSurveyUsersPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('covid/user-answers/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneCovidSurveyUsers = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/user-answers/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const covidPassportSettings = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/passport-settings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCovidPassportSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'covid/passport-settings/update' : 'covid/passport-settings/create',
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

export const userCovidPassportPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('covid/passport-users/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const updateCovidPassportStatus = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('covid/passport-users/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const covidPassportDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('covid/passport-users/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneUserCovidPassport = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/passport-users/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const covidVaccinationPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('covid/vaccination-type/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneCovidVaccination = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('covid/vaccination-type/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateCovidVaccination = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'covid/vaccination-type/update' : 'covid/vaccination-type/create',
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

export const covidVaccinationDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('covid/vaccination-type/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
