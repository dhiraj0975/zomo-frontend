import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const eventsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('events/event/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const eventAndCategoryList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('events/event/org-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteEvent = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('events/event/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const reorderingEvents = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('events/event/change-order', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEvents = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'events/event/update' : 'events/event/create',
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

export const getOneEvent = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('events/event/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEventsCategoriesList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('events/category/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateEventCategory = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'events/category/update' : 'events/category/create',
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

export const getOneEventCategory = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('events/category/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteEventCategory = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('events/category/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const slotsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('events/slots/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateSlots = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id: any
) => {
  return await addUpdateQuery(
    id ? 'events/slots/update' : 'events/slots/create',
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

export const getOneSlot = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('events/slots/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteSlots = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('/events/slots/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const slotTimePaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('events/slots-timings/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteSlotTime = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('events/slots-timings/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const slotTimeUpdateStatus = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'events/slots-timings/update-status',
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

export const generateSlotTime = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/events/slots-timings/generate-timeslot',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const attendeeList = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('/events/event/attendee-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const markAttendance = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('events/event/mark-attendance', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const unregisterUserBookingPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'events/user-booking-lists/unregister-list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteUsersBooking = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('events/user-booking-lists/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const eventOrgListPaginate = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/events/event/org-list-paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
