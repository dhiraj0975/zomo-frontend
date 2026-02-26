// Libraries
import { EMPTY_ARRAY, EMPTY_OBJECT, LIMIT } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _cloneDeep from 'lodash/cloneDeep';
import _findIndex from 'lodash/findIndex';
import _concat from 'lodash/concat';

interface InitialState {
  chatsList: object | any;
  locationsList: object | any;
  departmentsList: object | any;
  usersList: object | any;
  teamsList: object | any;
  eventUsersList: object | any;
  bannedWordList: object | any;
  chatSettingList: object | any;
  organizationChat: any;
  usersChat: any;
  departmentChat: any;
  locationChat: any;
  teamsChat: any;
  eventChat: any;
}

const getDefaultValues = () => ({
  list: EMPTY_ARRAY,
  paginate: {
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  },
  filters: false,
  sorting: EMPTY_OBJECT,
  refetch: false,
});

const getUpdatedChat = (data: any, newData: any) => {
  const chat = data ? _cloneDeep(data) : []; // safely clone the array
  const existingIndex = _findIndex(chat, { chat_id: newData?.chat_id });

  if (existingIndex !== -1) {
    // Merge new data into the existing chat item
    chat[existingIndex] = { ...chat?.[existingIndex], ...newData };
  } else {
    // Add new item
    chat?.push(newData);
  }
  return chat;
};

const initialState: InitialState = {
  chatsList: getDefaultValues(),
  locationsList: getDefaultValues(),
  departmentsList: getDefaultValues(),
  usersList: getDefaultValues(),
  teamsList: getDefaultValues(),
  eventUsersList: getDefaultValues(),
  bannedWordList: getDefaultValues(),
  chatSettingList: getDefaultValues(),
  organizationChat: EMPTY_ARRAY,
  usersChat: EMPTY_OBJECT,
  departmentChat: EMPTY_OBJECT,
  locationChat: EMPTY_OBJECT,
  teamsChat: EMPTY_OBJECT,
  eventChat: EMPTY_OBJECT,
};

const slice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setChatsPaginate(state, action: PayloadAction<any>) {
      state.chatsList = action.payload;
    },

    setChatsPaginateRefetch(state, action: PayloadAction<any>) {
      state.chatsList = {
        ...state.chatsList,
        refetch: action.payload,
      };
    },

    setLocationPaginate(state, action: PayloadAction<any>) {
      state.locationsList = action.payload;
    },

    setDepartmentPaginate(state, action: PayloadAction<any>) {
      state.departmentsList = action.payload;
    },

    setUserPaginate(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    setTeamPaginate(state, action: PayloadAction<any>) {
      state.teamsList = action.payload;
    },

    setEventUserPaginate(state, action: PayloadAction<any>) {
      state.eventUsersList = action.payload;
    },

    setOrganizationChat(state, action: PayloadAction<any>) {
      state.organizationChat = action.payload;
    },

    setUsersChat(state, action: PayloadAction<any>) {
      state.usersChat = action.payload;
    },

    setDepartmentsChat(state, action: PayloadAction<any>) {
      state.departmentChat = action.payload;
    },

    setLocationChat(state, action: PayloadAction<any>) {
      state.locationChat = action.payload;
    },

    setTeamChat(state, action: PayloadAction<any>) {
      state.teamsChat = action.payload;
    },

    setEventChat(state, action: PayloadAction<any>) {
      state.eventChat = action.payload;
    },

    setUpdatedChats(state, action: PayloadAction<any>) {
      const data = action.payload;
      const mapping: [keyof typeof data, string][] = [
        ['event_id', 'event'],
        ['user_id', 'user'],
        ['department_id', 'department'],
        ['location_id', 'location'],
        ['team_id', 'team'],
        ['org_id', 'organization'],
      ];
      const type =
        mapping.find(([key]) => Boolean(data?.[key]))?.[1] || data?.type;

      if (type === 'organization') {
        state.organizationChat = {
          ...state.organizationChat,
          list: getUpdatedChat(state.organizationChat.list, data),
        };
        return;
      }
      if (
        type === 'department' &&
        data?.department_id &&
        state.departmentChat?.[data?.department_id]
      ) {
        state.departmentChat = {
          ...(state.departmentChat || {}),
          [data?.department_id]: {
            ...state.departmentChat?.[data?.department_id],
            list: getUpdatedChat(
              state.departmentChat?.[data?.department_id]?.list,
              data
            ),
          },
        };
        return;
      }
      if (
        type === 'location' &&
        data?.location_id &&
        state.locationChat?.[data.location_id]
      ) {
        state.locationChat = {
          ...(state.locationChat || {}),
          [data?.location_id]: {
            ...state.locationChat?.[data?.location_id],
            list: getUpdatedChat(
              state.locationChat?.[data?.location_id]?.list,
              data
            ),
          },
        };
        return;
      }
      if (
        type === 'team' &&
        data?.team_id &&
        state.teamsChat?.[data?.team_id]
      ) {
        state.teamsChat = {
          ...(state.teamsChat || {}),
          [data?.team_id]: {
            ...state.teamsChat?.[data?.team_id],
            list: getUpdatedChat(state.teamsChat?.[data?.team_id]?.list, data),
          },
        };
        return;
      }

      if (type === 'user' && data?.user_id && data?.sender_id) {
        if (state.usersChat?.[data?.user_id]) {
          state.usersChat = {
            ...(state.usersChat || {}),
            [data?.user_id]: {
              ...state.usersChat?.[data?.user_id],
              list: getUpdatedChat(
                state.usersChat?.[data?.user_id]?.list,
                data
              ),
            },
          };
          return;
        }
        if (state.usersChat?.[data?.sender_id]) {
          state.usersChat = {
            ...(state.usersChat || {}),
            [data?.sender_id]: {
              ...state.usersChat?.[data?.sender_id],
              list: getUpdatedChat(
                state.usersChat?.[data?.sender_id]?.list,
                data
              ),
            },
          };
          return;
        }
      }
      if (type === 'event' && data?.user_id && data?.sender_id) {
        if (state.eventChat?.[data?.user_id]) {
          state.eventChat = {
            ...(state.eventChat || {}),
            [data?.user_id]: {
              ...state.eventChat?.[data?.user_id],
              list: getUpdatedChat(
                state.eventChat?.[data?.user_id]?.list,
                data
              ),
            },
          };
          return;
        }
        if (state.eventChat?.[data?.sender_id]) {
          state.eventChat = {
            ...(state.eventChat || {}),
            [data?.sender_id]: {
              ...state.eventChat?.[data?.sender_id],
              list: getUpdatedChat(
                state.eventChat?.[data?.sender_id]?.list,
                data
              ),
            },
          };
          return;
        }
      }
    },

    setDeleteChat(state, action: PayloadAction<any>) {
      const data = action.payload;
      const mapping: [keyof typeof data, string][] = [
        ['event_id', 'event'],
        ['user_id', 'user'],
        ['department_id', 'department'],
        ['location_id', 'location'],
        ['team_id', 'team'],
        ['org_id', 'organization'],
      ];
      const type =
        mapping.find(([key]) => Boolean(data?.[key]))?.[1] || data?.type;

      if (type === 'organization' && state.organizationChat) {
        state.organizationChat = {
          ...state.organizationChat,
          list: _filter(
            state.organizationChat?.list,
            (item: any) => item?.chat_id !== data?.chat_id
          ),
        };
        return;
      }
      if (
        type === 'department' &&
        data?.department_id &&
        state.departmentChat?.[data?.department_id]
      ) {
        state.departmentChat = {
          ...(state.departmentChat || {}),
          [data?.department_id]: {
            ...state.departmentChat?.[data?.department_id],
            list: _filter(
              [...(state.departmentChat?.[data?.department_id]?.list || [])],
              (item: any) => item?.chat_id !== data?.chat_id
            ),
          },
        };
        return;
      }

      if (
        type === 'location' &&
        data?.location_id &&
        state.locationChat?.[data.location_id]
      ) {
        state.locationChat = {
          ...(state.locationChat || {}),
          [data?.location_id]: {
            ...state.locationChat?.[data?.location_id],
            list: _filter(
              [...(state.locationChat?.[data?.location_id]?.list || [])],
              (item: any) => item?.chat_id !== data?.chat_id
            ),
          },
        };
        return;
      }
      if (
        type === 'team' &&
        data?.team_id &&
        state.teamsChat?.[data?.team_id]
      ) {
        state.teamsChat = {
          ...(state.teamsChat || {}),
          [data?.team_id]: {
            ...state.teamsChat?.[data?.team_id],
            list: _filter(
              [...(state.teamsChat?.[data?.team_id]?.list || [])],
              (item: any) => item?.chat_id !== data?.chat_id
            ),
          },
        };
        return;
      }
      if (
        type === 'user' &&
        data?.user_id &&
        state.usersChat?.[data?.user_id]
      ) {
        state.usersChat = {
          ...(state.usersChat || {}),
          [data?.user_id]: {
            ...state.usersChat?.[data?.user_id],
            list: _filter(
              [...(state.usersChat?.[data?.user_id]?.list || [])],
              (item: any) => item?.chat_id !== data?.chat_id
            ),
          },
        };
        return;
      }
      if (
        type === 'event' &&
        data?.user_id &&
        state.eventChat?.[data?.user_id]
      ) {
        state.eventChat = {
          ...(state.eventChat || {}),
          [data?.user_id]: {
            ...state.eventChat?.[data?.user_id],
            list: _filter(
              [...(state.eventChat?.[data?.user_id]?.list || [])],
              (item: any) => item?.chat_id !== data?.chat_id
            ),
          },
        };
        return;
      }
    },

    setBannedWordPaginate(state, action: PayloadAction<any>) {
      state.bannedWordList = action.payload;
    },

    setBannedWordPaginateRefetch(state, action: PayloadAction<any>) {
      state.bannedWordList = {
        ...state.chatsList,
        refetch: action.payload,
      };
    },

    setChatSettingPaginate(state, action: PayloadAction<any>) {
      state.chatSettingList = action.payload;
    },

    setChatSettingPaginateRefetch(state, action: PayloadAction<any>) {
      state.chatSettingList = {
        ...state.chatSettingList,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setChatsPaginate,
  setChatsPaginateRefetch,
  setLocationPaginate,
  setDepartmentPaginate,
  setUserPaginate,
  setTeamPaginate,
  setEventUserPaginate,
  setOrganizationChat,
  setUsersChat,
  setDepartmentsChat,
  setLocationChat,
  setTeamChat,
  setEventChat,
  setUpdatedChats,
  setBannedWordPaginate,
  setBannedWordPaginateRefetch,
  setChatSettingPaginate,
  setChatSettingPaginateRefetch,
  setDeleteChat,
} = slice.actions;

export default slice.reducer;
