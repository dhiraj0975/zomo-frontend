import { QueryFnType } from '@/api';
import {
  setFitVideoListData,
  setFitVideoListError,
  setFitVideoListLoading,
} from '@/redux/slices/organizationSlices/mediaSlice';
import { dispatch } from '@/redux/store';
import { UNDEFINED } from '@common/constants/defaults';

// media starts here
export const getMediaCategoriseData = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('media/category/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getSingleCategories = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('media/category/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getMediaCategoriseList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('media/category/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateCategories = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'media/category/update' : 'media/category/create',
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

export const deleteMediaCategories = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('media/category/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getMediaContentData = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('media/post/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getSingleContent = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('media/post/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getMediaContentList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('media/post/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateMediaContent = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'media/post/update' : 'media/post/create',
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

export const deleteMediaContent = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('media/post/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

// fitness starts here
export const fitnessPagination = async (
  getPaginationQuery: QueryFnType,
  payload: any,
  type: string
) => {
  return await getPaginationQuery(`media-fitness/${type}/paginate`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateFitness = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  type: string,
  id: any
) => {
  return await addUpdateQuery(
    id ? `media-fitness/${type}/update` : `media-fitness/${type}/create`,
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

export const deleteFitness = async (
  deleteQuery: QueryFnType,
  payload: any,
  type: string
) => {
  return await deleteQuery(`media-fitness/${type}/delete`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getSingleFitness = async (
  getOneQuery: QueryFnType,
  payload: any,
  type: string
) => {
  return await getOneQuery(`media-fitness/${type}/get-one`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getFitnessList = async (
  getListQuery: QueryFnType,
  payload: any,
  type: string
) => {
  return await getListQuery(`media-fitness/${type}/list`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

//  emotional well-being starts here
export const getEmotionalWellBeingCategoriseData = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'emotional-wellbeing/category/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmotionalWellBeingSingleCategories = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('emotional-wellbeing/category/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmotionalWellBeingCategoriseList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('emotional-wellbeing/category/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateEmotionalWellBeingCategories = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id
      ? 'emotional-wellbeing/category/update'
      : 'emotional-wellbeing/category/create',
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

export const deleteEmotionalWellBeingCategories = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('emotional-wellbeing/category/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmotionalWellBeingPostData = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('emotional-wellbeing/post/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmotionalWellBeingSinglePost = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('emotional-wellbeing/post/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEmotionalWellBeingPostList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('emotional-wellbeing/post/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateEmotionalWellBeingPost = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'emotional-wellbeing/post/update' : 'emotional-wellbeing/post/create',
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

export const deleteEmotionalWellBeingContent = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('emotional-wellbeing/post/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getFitnessVideoList = (
  getListQuery: QueryFnType,
  payload: any
) => {
  dispatch(setFitVideoListLoading());
  return async () =>
    getListQuery('media-fitness/videos/list', payload)
      .then((response) => {
        const { data, success } = response.data;
        if (success === 1) {
          dispatch(setFitVideoListData(data));
        } else {
          dispatch(setFitVideoListError(response.data));
        }
      })
      .catch((error) => {
        dispatch(setFitVideoListError(error));
      });
};
