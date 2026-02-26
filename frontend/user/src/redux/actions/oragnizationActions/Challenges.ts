import { QueryFnType } from '@/api';
import { NULL, UNDEFINED } from '@common/constants/defaults';

export const getChallengesList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'challenge/schedule-challenge/active-challenge-list',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneChallenge = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('challenge/challenge/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneErrorList = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('/user/get-error-code-list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

// schedule-challenge start
export const scheduleChallengePaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'challenge/schedule-challenge/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateScheduleChallenge = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'challenge/schedule-challenge/update'
      : 'challenge/schedule-challenge/create',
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

export const deleteScheduleChallenge = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/schedule-challenge/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const copyScheduleChallenge = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'challenge/schedule-challenge/copy',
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

export const getOneScheduleChallenge = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(`challenge/schedule-challenge/get-one`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// schedule-challenge end

// aggrement start
export const addUpdateAgreement = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'challenge/schedule-challenge-agreement/update'
      : 'challenge/schedule-challenge-agreement/create',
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
// aggrement end

// invite user start
export const inviteUsersForChallenge = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('challenge/invite-temp/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteInvitedUser = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/invite-temp/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// invite user end

// groups start
export const createGroup = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'challenge/groups/update' : 'challenge/groups/create',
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

export const groupPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('challenge/groups/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteGroup = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('challenge/groups/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const groupListing = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('challenge/groups/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneGroup = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('challenge/groups/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// groups ends

// teams start
export const createTeams = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'challenge/teams/update' : 'challenge/teams/create',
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

export const teamsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('challenge/teams/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteTeams = async (deleteQuery: QueryFnType, payload: any) => {
  return await deleteQuery('challenge/teams/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const teamsListing = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery('challenge/teams/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneTeams = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery('challenge/teams/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const mergeTeamsQuery = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('challenge/teams/merge-team', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addRemoveCaptain = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery(
    'challenge/schedule-challenge/add-remove-captain',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const teamMembersPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/challenge/team-members/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const teamMembersListing = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('challenge/team-members/team-members', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getUsersList = async (getListQuery: QueryFnType, payload: any) => {
  return await getListQuery(
    '/challenge/schedule-challenge/search-user',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addTeamMembers = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'challenge/team-members/update'
      : 'challenge/schedule-challenge/add-team-member',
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

export const teamMemberReorder = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/challenge/schedule-challenge/reorder-team-member',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteTeamMembers = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery(
    '/challenge/schedule-challenge/add-team-member',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// teams ends

// move more Parks start
export const createMoveMoreParks = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'challenge/move-more-parks/update',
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

export const deleteMoveMoreParks = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/move-more-parks/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// move more parks end

// recipe submission start
export const recipeSubmissionPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('challenge/recipe/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneRecipeSubmission = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('challenge/recipe/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteRecipeSubmission = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/recipe/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// recipe submission end

// healthy habit activity start
export const createHealthyHabitActivity = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id
      ? 'challenge/health-activity/update'
      : 'challenge/health-activity/create',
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
export const getOneHealthyHabitActivity = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('challenge/health-activity/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const deleteHealthyHabitActivity = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/health-activity/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const healthyHabitActivityPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('challenge/health-activity/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const healthyHabitActivityActions = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    'challenge/health-activity/activate-deactivate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const downloadUserTemplate = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    '/challenge/schedule-challenge/download-templete',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const importUsers = async (getOneQuery: QueryFnType, payload: any) => {
  return await getOneQuery(
    '/challenge/schedule-challenge/challenge-user-upload',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteActivitiesCredit = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/health-users-activity/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const activitiesCreditPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    'challenge/health-users-activity/paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
// healthy habit activity end

// bingo layout start

export const bingoCardsPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('challenge/cards/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createBingoCards = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'challenge/cards/update' : 'challenge/cards/create',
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

export const getOneBingoCard = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('challenge/cards/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteBingoCard = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/cards/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const copyBingoCard = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('challenge/cards/copy', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const bingoCardsListing = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('challenge/cards/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getGlobalCardsList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/challenge/cards/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const copyBingoGlobalCard = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('challenge/cards/global-copy', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const bingoSquaresPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('challenge/squares/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const bingoSquaresList = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('challenge/squares/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createBingoSquares = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'challenge/squares/update' : 'challenge/squares/create',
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

export const getOneBingoSquares = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('challenge/squares/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteBingoSquares = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/squares/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createBingoWeeksLabel = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    'challenge/bingo-week-labels/update',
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
// bingo layout end

export const deleteCheckPoint = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/step-checkpoints/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteCommitmentPoint = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('challenge/commitment-levels/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getEndDateFromStartDate = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery(
    'challenge/schedule-challenge/get-challenge-date',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const downloadCustomPointTemplate = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery(
    '/challenge/health-request/download-template',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const uploadActivitiesCensus = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/challenge/health-request/miles-point-upload',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const uploadedActivitiesPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/challenge/health-request/paginate', payload)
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
  return await getOneQuery('/challenge/health-request/mapping-data', payload)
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
  return await addUpdateQuery(
    '/challenge/health-request/import-cancel',
    payload
  )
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
  return await addUpdateQuery(
    '/challenge/health-request/save-mapping-data',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const ImportCustomPointTemplate = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/custom-point/import-miles-custom-point',
    payload
  )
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
  return await getListQuery(
    '/challenge/health-request/show-mapping-data',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const importedPointsListUndo = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/challenge/health-request/undo-request-data',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const requestedPointsDelete = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/challenge/health-request/request-delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const requestedTagsList = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/challenge/tags/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
export const addTagsRequest = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/challenge/tags/create', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
