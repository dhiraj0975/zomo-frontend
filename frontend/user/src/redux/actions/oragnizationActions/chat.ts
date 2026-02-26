import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const chatsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat/chats', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const selectLocationPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat/select-location-chat', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const selectDepartmentPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat/select-department-chat', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const selectUserPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat/select-user-chat', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const selectTeamPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat/select-team-chat', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const selectEventUserPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat/event-chat-user-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getUnreadFromAssignments = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/chat/chat/get-unread-from-assignment',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sendMessages = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/chat/chat/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteMessage = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('/chat/chat/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const addUpdateReaction = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/chat/chat/add-reaction', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const fetchOrganizationChat = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/chat/chat/fetch-organization-chat', payload)
    .then(async () => {
      return await getListQuery('/chat/chat/organization-chat', payload)
        .then((response) => {
          return response.data;
        })
        .catch((error) => {
          return error;
        });
    })
    .catch((error) => {
      return error;
    });
};

export const fetchUsersChat = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/chat/chat/fetch-user-chat', payload)
    .then(async () => {
      return await getListQuery('/chat/chat/user-chat', payload)
        .then((response) => {
          return response.data;
        })
        .catch((error) => {
          return error;
        });
    })
    .catch((error) => {
      return error;
    });
};

export const fetchDepartmentChat = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/chat/chat/fetch-department-chat', payload)
    .then(async () => {
      return await getListQuery('/chat/chat/department-chat', payload)
        .then((response) => {
          return response.data;
        })
        .catch((error) => {
          return error;
        });
    })
    .catch((error) => {
      return error;
    });
};

export const fetchLocationChat = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/chat/chat/fetch-location-chat', payload)
    .then(async () => {
      return await getListQuery('/chat/chat/location-chat', payload)
        .then((response) => {
          return response.data;
        })
        .catch((error) => {
          return error;
        });
    })
    .catch((error) => {
      return error;
    });
};

export const fetchTeamChat = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/chat/chat/fetch-team-chat', payload)
    .then(async () => {
      return await getListQuery('/chat/chat/team-chat', payload)
        .then((response) => {
          return response.data;
        })
        .catch((error) => {
          return error;
        });
    })
    .catch((error) => {
      return error;
    });
};

export const fetchEventChat = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/chat/chat/user-personal-chat', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateBannedWord = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? '/chat/banned-word/update' : '/chat/banned-word/create',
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

export const getOneBannedWord = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/chat/banned-word/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const bannedWordPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/banned-word/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteBannedWord = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/chat/banned-word/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const chatSetttingsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/chat/chat-settings/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateChatSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/chat/chat-settings/update',
    // id ? '/chat/chat-settings/update' : '/chat/chat-settings/create',
    payload
    // id ? 'put' : UNDEFINED
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
