'use client';

import { Fragment, useState } from 'react';
import Avatar from '@mui/material/Avatar';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import { dispatch, RootState, useSelector } from '@/redux/store';
import _isEmpty from 'lodash/isEmpty';
import moment from 'moment';
import _split from 'lodash/split';
import { updateChatList } from '@/redux/slices/userChatSlice';
import { useApiQueries } from '@/api';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _find from 'lodash/find';
import _last from 'lodash/last';

interface User {
  name: string;
  message: string;
  time: string;
  useravtar: string;
}

interface UserListProps {
  users: any;
  handleUserSelect: (user: User) => void;
  listLoading: boolean;
}

const UserList: React.FC<UserListProps> = ({
  users,
  handleUserSelect,
  listLoading,
}) => {
  const {
    dashboardChatListLoading,
    dashboardChatListMessage,
    dashboardChatListData,
    checkChatScrolling,
  } = useSelector((state: RootState) => state.userChatSlice);
  const { addUpdateQuery, getListQuery } = useApiQueries();

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleMarkRead = async (user: any) => {
    if (!user?.unreadIds || user?.unreadIds?.length === 0) return;
    const result = _split(user?.idType, 'S').pop();
    const convertedUserId = user?.idType?.startsWith('R')
      ? `U${result}`
      : user?.idType;

    const params = {
      id: user?.unreadIds,
    };

    const response: any = await addUpdateQuery('chat/chat/mark-read', params);

    dispatch(
      updateChatList({
        user,
        type: convertedUserId,
        getAction: 'mark-read',
      })
    );
    setSelectedUser(user);
  };

  return (
    <Fragment>
      {dashboardChatListMessage && _isEmpty(dashboardChatListData) ? (
        <Typography variant='body2' padding={{ xs: 2, sm: 3 }}>
          No List Found. Please try again later.
        </Typography>
      ) : listLoading ? (
        _map(new Array(5), (_, index) => (
          <Fragment key={index}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', padding: '14px' }}
            >
              <Box sx={{ margin: 1 }}>
                <Skeleton variant='circular'>
                  <Avatar />
                </Skeleton>
              </Box>

              <Box sx={{ width: '100%' }}>
                <Skeleton width='100%'>
                  <Typography>.</Typography>
                </Skeleton>
              </Box>
            </Box>
            <Divider
              sx={{ m: '14px 0', borderColor: 'var(--light-text-color)' }}
            />
          </Fragment>
        ))
      ) : !users?.length ? (
        <Typography variant='body2' padding={{ xs: 2, sm: 3 }}>
          No Search Result Found. Please try again.
        </Typography>
      ) : (
        _map(users, (item: any, index: number) => {
          const unreadIds = item?.unreadIds || [];
          const lastChat: any = _last(item?.chatData);

          const updateChat =
            _includes(unreadIds, lastChat?.chat_id) &&
            lastChat?.getAction === 'my-update'
              ? lastChat
              : null;

          const hasMyOwnSentChat = !!updateChat || false;
          const result = _split(item?.idType, 'S').pop();
          const convertedUserId = item?.idType?.startsWith('R')
            ? `U${result}`
            : item?.idType;
          const chatType =
            item?.idType === 'organization'
              ? dashboardChatListData?.dataChat?.o_chat
              : item?.idType === 'location'
              ? dashboardChatListData?.dataChat?.l_chat
              : item?.idType === 'department'
              ? dashboardChatListData?.dataChat?.d_chat
              : item?.idType?.startsWith('T')
              ? dashboardChatListData?.dataChat?.t_chat?.[item?.idType]
              : dashboardChatListData?.dataChat?.u_chat?.[convertedUserId];

          const lastMsgArray = chatType?.chat?.length - 1 || 0;
          const lastMsg = chatType?.chat?.[lastMsgArray];

          if (item?.length === 0) return null;
          return (
            <Fragment key={index}>
              <ListItem
                onClick={() => {
                  handleUserSelect(item);
                  setSelectedUser(item);
                  handleMarkRead(item);
                }}
                sx={{
                  backgroundColor:
                    selectedUser === item
                      ? 'var(--body-background-color)'
                      : 'transparent',

                  padding: '14px',
                  cursor: 'pointer',
                  '&.MuiButtonBase-root:hover': {
                    bgcolor: 'transparent',
                  },
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    sx={{ width: '40px', height: '40px' }}
                    alt='Profile Picture'
                    src={item?.logo}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={item?.name}
                  secondary={lastMsg?.text}
                  slotProps={{
                    primary: {
                      variant: 'body1',
                      style: {
                        color:
                          selectedUser === item
                            ? 'var(--theme-color)'
                            : 'var(--body-text-color)',
                        fontWeight: '500',
                        fontFamily: 'var(--font-family)',
                        fontSize: '0.9rem',
                        maxWidth: '90%',
                      },
                    },
                    secondary: {
                      variant: 'caption',
                      style: { color: 'var(--body-text-color)' },
                    },
                  }}
                />
                <ListItemText
                  primary={
                    lastMsg && lastMsg?.record_date
                      ? moment(lastMsg?.record_date).format('hh:mm')
                      : ''
                  }
                  secondary={
                    !hasMyOwnSentChat && item?.unreadCount > 0
                      ? `${item?.unreadCount}`
                      : ''
                  }
                  sx={{
                    textAlign: 'end',
                  }}
                  slotProps={{
                    primary: {
                      variant: 'caption1',
                      style: {
                        color: 'var(--body-text-color)',
                        fontFamily: 'var(--font-family)',
                        fontSize: '0.7rem',
                        textAlign: 'right',
                      },
                    },
                    secondary: !hasMyOwnSentChat
                      ? {
                          variant: 'caption1',
                          style: {
                            color: 'var(--white-color)',
                            fontFamily: 'var(--font-family)',
                            fontSize: '0.7rem',
                            textAlign: 'center',
                            fontWeight: '500',
                            padding: '2px 6px',
                            borderRadius: '50px',
                            backgroundColor:
                              item?.unreadCount > 0
                                ? 'var(--theme-color)'
                                : 'transparent',
                            minWidth: '20px',
                            height: '20px',
                            lineHeight: '20px',
                            display: 'inline-block',
                            alignSelf: 'center',
                            justifyContent: 'flex-end',
                            verticalAlign: 'middle',
                          },
                        }
                      : {},
                  }}
                />
              </ListItem>
              <Divider
                sx={{
                  borderColor: 'var(--light-text-color)',
                }}
              />
            </Fragment>
          );
        })
      )}
    </Fragment>
  );
};

export default UserList;
