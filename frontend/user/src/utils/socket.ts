import { io, Socket } from 'socket.io-client';
import { dispatch } from '@/redux/store';
import { themeSettingsSuccess } from '@/redux/slices/organizationSlices/themeSettingsSlice';
import {
  fetchHealthForms,
  getCompanySettings,
  getUserMeta,
  setCompanySettings,
  setHealthForm,
  setPlugins,
  setSidemenu,
  setUserMeta,
} from './localStorage';
import {
  setActivePlugins,
  setCompanySettingsdata,
  setSideMenuSetting,
} from '@/redux/slices/commonSlice';
import {
  setpluginDataData,
  setsideMenuData,
  sethealthFormData,
} from '@/redux/slices/pluginSlice';
import { updateChatList, userOnlineStatus } from '@/redux/slices/userChatSlice';
import {
  setDeleteChat,
  setUpdatedChats,
} from '@/redux/slices/organizationSlices/chatSlice';

const socketUrl = process.env.NEXT_PUBLIC_API_URL;
const CHANNEL_NAME = 'socket-sync';
const socketChannel = new BroadcastChannel(CHANNEL_NAME);

const EVENT_TYPES = {
  MENU_SETTING: 'menu_setting',
  THEME_SETTING: 'theme_settings',
  COMPANY_SETTING: 'company_setting',
  ACTIVE_PLUGIN: 'active_plugin',
  FORM_SETTING: 'form_setting',
  CONNECTED: 'CONNECTED',
  DISCONNECTED: 'DISCONNECTED',
  CHAT: 'chat',
  CHAT_USER_STATUS: 'checkUserStatus',
  CHAT_USER_DELETE: 'delete-chat',
  CHAT_ADD_REACTION: 'add-reaction',
  CHAT_REMOVE_REACTION: 'remove-reaction',
};

type EventData = {
  data: any;
};

const SocketService = (() => {
  let socket: Socket | null = null;

  const connect = (userId: string) => {
    if (socket) return;

    socket = io(socketUrl, {
      query: { user_id: userId },
      transports: ['polling'],
    });

    socket.on('connect', () => {
      socketChannel.postMessage({
        type: EVENT_TYPES.CONNECTED,
        id: socket?.id,
      });
    });

    socket.on(EVENT_TYPES.MENU_SETTING, (data) =>
      handleEvent(EVENT_TYPES.MENU_SETTING, data, true)
    );
    socket.on(EVENT_TYPES.THEME_SETTING, (data) =>
      handleEvent(EVENT_TYPES.THEME_SETTING, data, true)
    );
    socket.on(EVENT_TYPES.COMPANY_SETTING, (data) =>
      handleEvent(EVENT_TYPES.COMPANY_SETTING, data, true)
    );
    socket.on(EVENT_TYPES.ACTIVE_PLUGIN, (data) =>
      handleEvent(EVENT_TYPES.ACTIVE_PLUGIN, data, true)
    );
    socket.on(EVENT_TYPES.FORM_SETTING, (data) =>
      handleEvent(EVENT_TYPES.FORM_SETTING, data, true)
    );
    socket.on(EVENT_TYPES.CHAT, (data) =>
      handleEvent(EVENT_TYPES.CHAT, data, true)
    );
    socket.on(EVENT_TYPES.CHAT_USER_STATUS, (response: any) => {
      handleEvent(EVENT_TYPES.CHAT_USER_STATUS, response, true);
    });
    socket.on(EVENT_TYPES.CHAT_USER_DELETE, (response: any) => {
      handleEvent(EVENT_TYPES.CHAT_USER_DELETE, response, true);
    });
    socket.on(EVENT_TYPES.CHAT_ADD_REACTION, (response: any) => {
      handleEvent(EVENT_TYPES.CHAT_ADD_REACTION, response, true);
    });
    socket.on(EVENT_TYPES.CHAT_REMOVE_REACTION, (response: any) => {
      handleEvent(EVENT_TYPES.CHAT_REMOVE_REACTION, response, true);
    });
  };

  const disconnect = () => {
    if (socket) {
      socket.removeAllListeners();
      socket.disconnect();
      socket = null;
      socketChannel.postMessage({ type: EVENT_TYPES.DISCONNECTED });
    }
  };

  const handleEvent = (type: string, data: EventData, broadcast: boolean) => {
    switch (type) {
      case EVENT_TYPES.MENU_SETTING:
        handleMenuSettings(data, broadcast);
        break;
      case EVENT_TYPES.THEME_SETTING:
        handleThemeSettings(data, broadcast);
        break;
      case EVENT_TYPES.COMPANY_SETTING:
        handleCompanySettings(data, broadcast);
        break;
      case EVENT_TYPES.ACTIVE_PLUGIN:
        handleActivePlugins(data, broadcast);
        break;
      case EVENT_TYPES.FORM_SETTING:
        handleFormSettings(data, broadcast);
        break;
      case EVENT_TYPES.CHAT:
        fetchUsersChat(data, broadcast);
        break;
      case EVENT_TYPES.CHAT_USER_STATUS:
        checkUserStatus(data, broadcast);
        break;
      case EVENT_TYPES.CHAT_USER_DELETE:
        chatUserDelete(data, broadcast);
        break;
      case EVENT_TYPES.CHAT_ADD_REACTION:
        chatUserAddReaction(data, broadcast);
        break;
      case EVENT_TYPES.CHAT_REMOVE_REACTION:
        chatUserRemoveReaction(data, broadcast);
        break;
      default:
        break;
    }
  };

  const handleMenuSettings = (data: EventData, broadcast: boolean) => {
    const menuSettings = data?.data?.showmenulist;
    if (menuSettings) {
      if (broadcast) {
        socketChannel.postMessage({ type: EVENT_TYPES.MENU_SETTING, data });
      }
      setSidemenu(menuSettings);
      dispatch(setSideMenuSetting(menuSettings));
      dispatch(setsideMenuData(menuSettings));
    }
  };

  const handleThemeSettings = (data: EventData, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.THEME_SETTING, data });
    }
    const userMeta = getUserMeta();
    setUserMeta({
      ...userMeta,
      company: {
        ...userMeta?.company,
        theme_setting: { ...userMeta?.company?.theme_setting, ...data.data },
      },
    });
    dispatch(
      themeSettingsSuccess({
        ...userMeta?.company?.theme_setting,
        ...data.data,
      })
    );
  };

  const handleCompanySettings = (data: EventData, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.COMPANY_SETTING, data });
    }
    const companySettings = getCompanySettings();
    const userMeta = getUserMeta();
    setUserMeta({
      ...userMeta,
      company: {
        ...userMeta.company,
        setting: { ...userMeta.company.setting, ...data.data },
      },
    });
    dispatch(
      setCompanySettingsdata({ ...userMeta.company.setting, ...data.data })
    );

    setCompanySettings({ ...companySettings, ...data.data });
  };

  const handleFormSettings = (data: any, broadcast: boolean) => {
    const healthForm = fetchHealthForms();
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.FORM_SETTING, data });
    }
    setHealthForm({ ...healthForm, ...data.data });
    dispatch(sethealthFormData({ ...healthForm, ...data.data }));
  };

  const handleActivePlugins = (data: EventData, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.ACTIVE_PLUGIN, data });
    }
    setPlugins(data.data);
    dispatch(setActivePlugins(data.data));
    dispatch(setpluginDataData(data.data));
  };

  // Chat
  const fetchUsersChat = (data: any, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.CHAT, data });
    }
    dispatch(setUpdatedChats(data?.data));
    dispatch(
      updateChatList({
        ...data?.data,
        type: data?.data?.type,
        getAction: 'update',
      })
    );
  };

  // Online Status
  const socketCallback = (data?: any) => {
    if (socket) {
      socket.emit(EVENT_TYPES.CHAT_USER_STATUS, data, () => {
        // Handle response if needed
      });
    }
  };
  const checkUserStatus = (data: any, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.CHAT_USER_STATUS, data });
      dispatch(userOnlineStatus(data));
    }
  };

  const chatUserDelete = (data: any, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.CHAT_USER_DELETE, data });
    }
    dispatch(setDeleteChat(data));
    dispatch(
      updateChatList({
        ...data,
        type: data?.type,
        getAction: 'delete',
      })
    );
  };

  const chatUserAddReaction = (data: any, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({ type: EVENT_TYPES.CHAT_ADD_REACTION, data });
    }
    const type = data?.user_id
      ? 'user'
      : data?.department_id
      ? 'department'
      : data?.company_id
      ? 'company'
      : data?.team_id
      ? 'team'
      : data?.location_id
      ? 'location'
      : data?.org_id
      ? 'organization'
      : '';

    dispatch(setUpdatedChats(data));
    dispatch(
      updateChatList({
        ...data,
        type: type,
        getAction: 'add-reaction',
        user: data?.payload?.align === 'right' ? 1 : 0,
      })
    );
  };

  const chatUserRemoveReaction = (data: any, broadcast: boolean) => {
    if (broadcast) {
      socketChannel.postMessage({
        type: EVENT_TYPES.CHAT_REMOVE_REACTION,
        data,
      });
      const type = data?.user_id
        ? 'user'
        : data?.department_id
        ? 'department'
        : data?.company_id
        ? 'company'
        : data?.team_id
        ? 'team'
        : data?.location_id
        ? 'location'
        : data?.org_id
        ? 'organization'
        : '';

      dispatch(setUpdatedChats(data));
      dispatch(
        updateChatList({
          ...data,
          type: type,
          getAction: 'add-reaction',
          user: data?.payload?.align === 'right' ? 1 : 0,
        })
      );
    }
  };

  socketChannel.onmessage = (event) => {
    const { type, data } = event.data;
    handleEvent(type, data, false);
  };

  return { connect, disconnect, socket, socketChannel, socketCallback };
})();

export default SocketService;
