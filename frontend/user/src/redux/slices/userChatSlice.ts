// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import { QueryFnType } from '@/api';
import { EMPTY_ARRAY } from '@common/constants/defaults';
import _filter from 'lodash/filter';
import _concat from 'lodash/concat';
import _map from 'lodash/map';

interface InitialState {
  dashboardChatListLoading: boolean;
  dashboardChatListMessage: any;
  dashboardChatListData: any;
  updateChatList: any;
  dashboardChatListError: any;
  userOnlineStatusLoading: boolean;
  userOnlineStatusMessage: any;
  userOnlineStatusData: any;
  checkChatScrolling?: boolean;
}

const initialState: InitialState = {
  dashboardChatListLoading: false,
  dashboardChatListMessage: null,
  dashboardChatListData: [],
  updateChatList: null,
  dashboardChatListError: null,
  userOnlineStatusLoading: false,
  userOnlineStatusMessage: null,
  userOnlineStatusData: [],
  checkChatScrolling: false,
};

const slice = createSlice({
  name: 'UserChatData',
  initialState,
  reducers: {
    setDashboardChatListLoading(state, action) {
      state.dashboardChatListLoading = action.payload;
    },

    setDashboardChatListData(state, action: PayloadAction<any>) {
      state.dashboardChatListLoading = false;
      state.dashboardChatListData = action.payload;
      state.dashboardChatListMessage = null;
    },

    hasDashboardChatListError(state, action: PayloadAction<any>) {
      state.dashboardChatListLoading = false;
      state.dashboardChatListMessage = action.payload;
    },

    updateChatList(state, action: PayloadAction<any>) {
      const newMessage = action.payload;
      const getAction = newMessage?.getAction;

      const userId =
        getAction == 'my-update' ||
        getAction == 'my-delete' ||
        newMessage?.user == 1
          ? newMessage?.user_id
          : newMessage?.sender_id;

      const type =
        newMessage?.type == 'user' || newMessage?.c_type == 'user'
          ? `U${userId}`
          : newMessage?.type == 'team'
          ? `T${newMessage?.team_id}`
          : newMessage?.type;

      const dataChat = state.dashboardChatListData?.dataChat;
      const chatWith = state.dashboardChatListData?.chatWith;

      const chatCategories: Record<string, any> = {
        o: dataChat?.o_chat,
        d: dataChat?.d_chat,
        l: dataChat?.l_chat,
        t: dataChat?.t_chat?.[`T${newMessage?.team_id}`],
        T: dataChat?.t_chat?.[type],
        R: dataChat?.u_chat?.[type],
        u: dataChat?.u_chat?.[type],
        U: dataChat?.u_chat?.[type],
      };

      const chatData = chatCategories[type?.charAt(0)];

      if (!chatData) return;

      switch (getAction) {
        case 'delete':
        case 'my-delete': {
          const chatIdToDelete = newMessage?.chat_id;
          chatData.chat = _filter(
            chatData?.chat,
            (chat: any) => chat?.chat_id !== chatIdToDelete
          );
          break;
        }

        case 'update':
        case 'my-update': {
          const filteredChats = _filter(
            chatData?.chat,
            (chat: any) => chat?.chat_id !== newMessage?.chat_id
          );

          chatData.chat = _concat(filteredChats, newMessage);

          const userChat = chatWith?.[type];
          if (!userChat) return;
          userChat.unreadCount = (userChat.unreadCount || 0) + 1;
          userChat.unreadIds = userChat.unreadIds || [];
          userChat.unreadIds.push(newMessage.chat_id);
          break;
        }
        case 'add-reaction': {
          chatData.chat = _map(chatData?.chat, (chat: any) => {
            if (chat?.chat_id === newMessage?.chat_id) {
              return { ...chat, reactions: newMessage.reactions };
            }
            return chat;
          });
          break;
        }

        case 'remove-reaction': {
          chatData.chat = _map(chatData?.chat, (chat: any) => {
            if (chat?.chat_id === newMessage?.chat_id) {
              return { ...chat, reactions: newMessage.reactions };
            }
            return chat;
          });
          break;
        }

        case 'mark-read': {
          const userChat = chatWith?.[type];

          if (!userChat) return;

          userChat.unreadCount = 0;
          userChat.unreadIds = [];
          break;
        }

        default:
          break;
      }
    },

    updateTeamList(state, action: PayloadAction<any>) {
      const payload = action.payload;

      const getAction = payload?.getAction;
      const newMessage = payload;

      // Handle specific actions like delete, update, add-reaction
      switch (getAction) {
        case 'delete': {
          const chatIdToDelete = newMessage?.chat_id;
          state.dashboardChatListData.list =
            state.dashboardChatListData.list.filter(
              (chat: any) => chat?.chat_id !== chatIdToDelete
            );
          break;
        }

        case 'update': {
          const filteredChats = state.dashboardChatListData.list.filter(
            (chat: any) => chat?.chat_id !== newMessage?.chat_id
          );
          state.dashboardChatListData.list = [...filteredChats, newMessage];
          break;
        }

        case 'add-reaction': {
          state.dashboardChatListData.list =
            state.dashboardChatListData.list.map((chat: any) => {
              if (chat?.chat_id === newMessage?.chat_id) {
                return { ...chat, reactions: newMessage.reactions };
              }
              return chat;
            });
          break;
        }

        default: {
          // Default behavior: handle pagination and new messages
          if (Array.isArray(payload.list)) {
            const reversedList = [...payload.list];
            state.dashboardChatListData.list = [
              ...state.dashboardChatListData.list,
              ...reversedList,
            ];

            // Update pagination meta
            state.dashboardChatListData.page = payload.page;
            state.dashboardChatListData.pages = payload.pages;
            state.dashboardChatListData.total = payload.total;
            state.dashboardChatListData.limit = payload.limit;
          } else {
            if (!state.dashboardChatListData?.list) {
              state.dashboardChatListData.list = [payload];
            } else {
              state.dashboardChatListData.list.push(payload);
            }

            if (typeof state.dashboardChatListData.total === 'number') {
              state.dashboardChatListData.total += 1;
            }
          }
        }
      }
    },

    setCheckChatScrolling(state, action: PayloadAction<any>) {
      state.checkChatScrolling = action.payload;
    },

    userOnlineStatus(state, action: PayloadAction<any>) {
      state.userOnlineStatusLoading = false;
      state.userOnlineStatusData = action.payload;
      state.userOnlineStatusMessage = null;
    },
  },
});

export const {
  updateChatList,
  userOnlineStatus,
  updateTeamList,
  setCheckChatScrolling,
} = slice.actions;

export default slice.reducer;

export const getDashboardChatList = (
  getListQuery: QueryFnType,
  props?: any
) => {
  return async () => {
    dispatch(
      slice.actions.setDashboardChatListLoading(
        props?.type === 'refresh' || props?.type === 'pagination' ? false : true
      )
    );
    try {
      const response = await getListQuery(
        props?.chatType === 'team'
          ? '/chat/chat/team-chat'
          : props?.chatType === 'organization'
          ? '/chat/chat/organization-chat'
          : '/chat/chat/dashboard-chat',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        if (props?.type === 'refresh') {
          dispatch(slice.actions.setDashboardChatListData(data || EMPTY_ARRAY));
          return data;
        }
        dispatch(slice.actions.setCheckChatScrolling(true));
        dispatch(slice.actions.setDashboardChatListData({ ...data, ...props }));
      } else {
        dispatch(slice.actions.hasDashboardChatListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.hasDashboardChatListError(error));
    }
  };
};
