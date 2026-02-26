'use client';

import { Fragment, useEffect, useMemo } from 'react';
import Fade from '@mui/material/Fade';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import React, { useState } from 'react';
import { ChatSvg } from '@/images/header';
import ChatDrawer from '@/components/Chat';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setChatDrawerToggle } from '@/redux/slices/commonSlice';
import { checkRole, findIdType } from '@common/helpers/defaults';
import { UNDEFINED } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import useAuth from '@/contexts/useAuth';
import { getDashboardChatList } from '@/redux/slices/userChatSlice';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';

const Chat: React.FC = () => {
  const { getListQuery } = useApiQueries();
  const { user, userRole } = useAuth();
  const { t } = useTranslation();

  const {
    dashboardChatListLoading,
    dashboardChatListMessage,
    dashboardChatListData,
  } = useSelector((state: RootState) => state.userChatSlice);

  const dispatch = useDispatch();
  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );

  useEffect(() => {
    if (
      chatDrawerToggle?.status &&
      (chatDrawerToggle?.chatType === 'all-chat' ||
        chatDrawerToggle?.chatType === 'supportChat') &&
      _isEmpty(dashboardChatListData?.dataChat) &&
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
    ) {
      dispatch(
        getDashboardChatList(getListQuery, {
          org_id: user?.org_id,
          chatType: chatDrawerToggle?.chatType,
        })
      );
    } else if (
      chatDrawerToggle?.status &&
      chatDrawerToggle?.chatType === 'organization' &&
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
    ) {
      dashboardChatListData?.chatType === 'organization'
        ? null
        : dispatch(
            getDashboardChatList(getListQuery, {
              org_id: user?.org_id,
              chatType: chatDrawerToggle?.chatType,
            })
          );
    } else if (
      chatDrawerToggle?.status &&
      chatDrawerToggle?.chatType === 'team' &&
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
    ) {
      dashboardChatListData?.chatType === 'team' &&
      chatDrawerToggle?.chatData?.data?.myTeamDetails?.id ===
        dashboardChatListData?.team_id
        ? null
        : dispatch(
            getDashboardChatList(getListQuery, {
              team_id:
                parseInt(chatDrawerToggle?.chatData?.data?.myTeamDetails?.id) ||
                UNDEFINED,
              org_id: user?.org_id,
              schedule_id:
                parseInt(chatDrawerToggle?.chatData?.sc?.id) || UNDEFINED,
              chatType: chatDrawerToggle?.chatType,
            })
          );
    }
  }, [chatDrawerToggle]);

  const usersList = useMemo(
    () =>
      _map(dashboardChatListData?.chatWith, (item: any, index: number) => {
        const chatNewData =
          item?.idType === 'organization'
            ? dashboardChatListData?.dataChat?.o_chat
            : item?.idType === 'location'
            ? dashboardChatListData?.dataChat?.l_chat
            : item?.idType === 'department'
            ? dashboardChatListData?.dataChat?.d_chat
            : item?.idType?.startsWith('T')
            ? dashboardChatListData?.dataChat?.t_chat?.[item?.idType]
            : dashboardChatListData?.dataChat?.u_chat?.[item?.idType];
        return {
          name: item?.name,
          idType: index,
          logo: item?.image || item?.logo || '',
          chatData: chatNewData?.chat || [],
          unreadCount: item?.unreadCount,
          unreadIds: item?.unreadIds,
        };
      }),
    [dashboardChatListData]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredUsers, setFilteredUsers] = useState(usersList);

  useEffect(() => {
    if (_isEmpty(searchQuery)) {
      setFilteredUsers(usersList);
      return;
    }
    const filtered = _filter(usersList, (data: any) =>
      _includes(data?.name?.toLowerCase(), searchQuery?.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [usersList, searchQuery]);

  const handleSearch = (event: any) => {
    const value = event?.target?.value || '';
    setSearchQuery(value);
  };

  const ChatDrawerToggle = () => {
    if (!chatDrawerToggle?.status) {
      dispatch(
        setChatDrawerToggle({
          chatData: null,
          status: !chatDrawerToggle?.status,
          chatType:
            user?.company?.setting?.chat_type == '0'
              ? 'all-chat'
              : 'supportChat',
        })
      );
    }
  };

  const handleChatsDrawerClose = () => {
    dispatch(
      setChatDrawerToggle({
        chatData: null,
        status: !chatDrawerToggle,
        chatType: '',
      })
    );
  };

  return (
    <Fragment>
      <Tooltip
        slots={{ transition: Fade }}
        slotProps={{
          transition: { timeout: 400 }, // Pass transition props here
        }}
        title={t('Chat')}
      >
        <IconButton
          onClick={ChatDrawerToggle}
          sx={{ p: '0.5rem', width: '2.5rem', height: '2.5rem' }}
        >
          <ChatSvg fillColor={'var(--icon-color)'} />
        </IconButton>
      </Tooltip>
      <ChatDrawer
        ChatsOpen={chatDrawerToggle}
        handleDrawerClose={handleChatsDrawerClose}
        filteredUsers={filteredUsers}
        allData={dashboardChatListData}
        searchQuery={searchQuery}
        handleSearch={handleSearch}
        listLoading={dashboardChatListLoading}
        onClear={() => {
          setFilteredUsers(usersList);
          setSearchQuery('');
        }}
      />
    </Fragment>
  );
};

export default Chat;
