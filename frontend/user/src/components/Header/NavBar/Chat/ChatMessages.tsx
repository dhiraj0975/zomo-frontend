'use client';

import '../../../../styles/modules/chat.css';
import React, {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import { keyframes, styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import _map from 'lodash/map';
import { ChatSvgMain } from '@/images/header/chatSvg';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useTranslation } from '@/contexts/LangContext';
import moment from 'moment';
import Image from 'next/image';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { chatReactionData } from '@common/mocks/defaults';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  getDashboardChatList,
  setCheckChatScrolling,
  updateChatList,
  updateTeamList,
} from '@/redux/slices/userChatSlice';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _concat from 'lodash/concat';
import _filter from 'lodash/filter';
import ChatFooter from './ChatFooter';
import ChatSkeletonLoader from './ChatSkeletonLoader';
import _flatMap from 'lodash/flatMap';
import _isArray from 'lodash/isArray';
import CustomTooltip from '@/components/Tooltip';
import _truncate from 'lodash/truncate';

const ReactionStyBox = styled(Stack)`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  &:hover {
    scale: 1.2;
    transition: all 0.2s ease-in-out;
  }
`;

const StyledMenu = styled(Menu)`
  .MuiPaper-root {
    background-color: transparent;
    color: #fff;
    box-shadow: 4px 20px 8px -23px #00000040;
    border-radius: 50px;
  }

  .MuiMenu-list {
    display: flex;
    background-color: black;
    padding: 0px;
  }
  .MuiMenuItem-root {
    padding: 8px;
    margin: 0px;
    transition: transform 0.3s ease-in-out, top 0.3s ease-in-out; /* Smooth transition */

    &:nth-of-type(6) {
      padding: 1px;
      background-color: var(--card-background-color);
    }

    &:hover > svg {
      transform: scale(1.1) translateY(-4px); /* Scale & move slightly upward */
      background-color: #001218;
    }
  }
`;

const popFromLeft = keyframes`
  0% {
    transform: translateX(-50px) scale(0.8);
    opacity: 0;
  }
  100% {
    transform: translateX(0) scale(1);
    opacity: 1;
  }
`;

const StyledMsgBox = styled(Box)`
  max-width: 80%;
  min-width: 20%;
  word-break: break-word;
  padding: 8px 8px 8px 15px;
  border-radius: 10px;
  position: relative;
  opacity: 0;
  animation: ${popFromLeft} 0.3s ease-out forwards;
`;

const DateDivider = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px 0;
  position: relative;
  &:before,
  &:after {
    content: '';
    flex: 1;
    border-bottom: 1px solid var(--light-text-color);
    margin: 0 10px;
  }
`;

const StyledMainChatBox = styled(Box)`
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const StyledFooterBox = styled(Box)`
  background-color: var(--card-background-color);
  z-index: 10;
  position: sticky;
  bottom: 0;
  left: 0;
  width: 100%;

  @media (max-width: 600px) {
    background-color: var(--body-background-color);
  }
`;

const ChatMessages = ({
  messages,
  selectedUser,
  selectedUserChat,
  setSelectedUserChat,
  teamMsgData,
  isTeamChat,
  formik,
}: any) => {
  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  let lastDate = '';
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { t } = useTranslation();
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteChatId, setDeleteChatId] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const [msgSelected, setMsgSelected] = useState<any>([]);
  const {
    dashboardChatListData,
    checkChatScrolling,
    dashboardChatListLoading,
  } = useSelector((state: RootState) => state.userChatSlice);
  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const [selectedMsg, setSelectedMsg] = useState<any>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [chatRespoUserList, setChatRespoUserList] = useState<any>(null);
  const hideLeftSection = dashboardChatListData?.chatType === 'all-chat';

  const result = selectedUser?.userId.split('S').pop();
  const convertedUserId = selectedUser?.userId?.startsWith('R')
    ? `U${result}`
    : selectedUser?.userId;

  useEffect(() => {
    if (!loadingMore && chatEndRef.current) {
      const container = chatEndRef.current.parentElement; // scrollable container
      if (container) {
        container.scrollTo({
          top: container.scrollHeight - 700, // 100px above the bottom
          behavior: 'instant',
        });
      }
    }
  }, [selectedUser, selectedUserChat, dashboardChatListData]);

  const deleteChat = async (chat: any) => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery('/chat/chat/delete', {
        id: chat?.chat_id,
        sender_id: chat?.sender_id,
        type: chat?.user_id_format,
      });
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        setDeleteOpen(false);
        if (!hideLeftSection) {
          dispatch(
            updateTeamList({
              ...chat,
              getAction: 'delete',
            })
          );
        } else {
          dispatch(
            updateChatList({
              ...chat,
              getAction: 'my-delete',
            })
          );
        }
      }
    } catch (error) {
      serverErrorToast(error);
      setDeleteOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleChatDelete = (item: any, messages: any) => {
    setDeleteChatId(item);
    setDeleteOpen(true);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>, item: any) => {
    setAnchorEl(event.currentTarget as HTMLButtonElement);
    setSelectedMsg(item);
  };

  useEffect(() => {
    if (anchorEl === null) {
      setMsgSelected([]);
    }
  }, [anchorEl]);

  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    const chatNewData =
      selectedUser?.userId === 'organization'
        ? dashboardChatListData?.dataChat?.o_chat
        : selectedUser?.userId === 'location'
        ? dashboardChatListData?.dataChat?.l_chat
        : selectedUser?.userId === 'department'
        ? dashboardChatListData?.dataChat?.d_chat
        : selectedUser?.userId?.startsWith('T')
        ? dashboardChatListData?.dataChat?.t_chat?.[selectedUser?.userId]
        : dashboardChatListData?.dataChat?.u_chat?.[convertedUserId];
    setSelectedUserChat(chatNewData);
  }, [selectedUser, dashboardChatListData]);

  const handleMsgReaction = async (reaction: string, item: any, type?: any) => {
    // if (type == 'remove' && item?.sender_id == user?.id) return;
    const props = {
      id: item?.chat_id,
      reactions: reaction,
      type: type,
      align: item?.user == 1 || item?.align === 'right' ? 'right' : 'left',
    };
    try {
      const sendMsgResponse = await addUpdateQuery('/chat/chat/add-reaction', {
        ...props,
      });

      if (sendMsgResponse?.data?.success === 1) {
        const setData = {
          ...item,
          reactions:
            type === 'remove'
              ? _filter(item.reactions, (data: any) => data !== reaction)
              : _concat(item.reactions, reaction),
          getAction: 'add-reaction',
        };
        if (!hideLeftSection) {
          dispatch(updateTeamList(setData));
        }
      } else {
        serverErrorToast(sendMsgResponse?.data);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const handleOnScroll = async (e: React.UIEvent<HTMLDivElement>) => {
    const container: any = e.currentTarget;

    if (
      container.scrollTop <= 50 &&
      !loadingMore &&
      dashboardChatListData?.page < dashboardChatListData?.pages
    ) {
      setLoadingMore(true);
      dispatch(setCheckChatScrolling(false));

      const prevScrollHeight = container.scrollHeight;

      try {
        const nextPage = teamMsgData?.page + 1;
        await dispatch(
          getDashboardChatList(getListQuery, {
            team_id: teamMsgData?.details?.id,
            org_id: user?.org_id,
            page: nextPage,
            schedule_id: teamMsgData?.schedule_id,
            chatType: chatDrawerToggle?.chatType,
            type: 'pagination',
          })
        );

        dispatch(
          updateTeamList({
            list: dashboardChatListData?.list,
            page: nextPage,
            pages: dashboardChatListData?.pages,
            total: dashboardChatListData?.total,
            limit: dashboardChatListData?.limit,
          })
        );

        // Wait for DOM update before adjusting scroll position
        setTimeout(() => {
          const newScrollHeight = container.scrollHeight;
          container.scrollTop = newScrollHeight - prevScrollHeight;
          // dispatch(setCheckChatScrolling(false));
        }, 100);
      } catch (err) {
        dispatch(setCheckChatScrolling(false));
      } finally {
        // dispatch(setCheckChatScrolling(false));
        setLoadingMore(false);
      }
    }
  };

  const handleHover = async ({ item }: any) => {
    // if (item?.chat_id === chatRespoUserList?.chatId) {
    //   return;
    // }
    // setLoading(true);
    try {
      const chatRespoUser = await deleteQuery('/chat/chat/view-reaction', {
        id: item?.chat_id,
        org_id: user?.org_id,
      });
      if (chatRespoUser?.data?.success === 1) {
        setChatRespoUserList({
          Data: chatRespoUser?.data?.data,
          chatId: item?.chat_id,
        });
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const finalReactionUserList = _flatMap(
    chatRespoUserList?.Data,
    (users, reaction) =>
      _map(users, (user) => ({
        userName: `${user.first_name} ${user.last_name}`,
        reaction: _find(chatReactionData, (data) => data?.id === reaction)
          ?.reaction,
      }))
  );

  return (
    <StyledMainChatBox
      className='hide-scroll-bar'
      height={{ xs: 'calc(100dvh - 100px)', sm: 'calc(100dvh - 165px)' }}
      paddingX={{ xs: isTeamChat ? '0px' : '24px', sm: 0 }}
      justifyContent={
        teamMsgData?.list?.length >= 8 || selectedUserChat?.chat?.length >= 8
          ? 'inherit'
          : 'flex-end'
      }
      position={'relative'}
      // onScroll={(e) => {
      //   handleOnScroll(e);
      // }}
      onScroll={handleOnScroll}
    >
      <DeleteConfirmationModal
        openModal={deleteOpen}
        toggle={() => setDeleteOpen(false)}
        deleteRecord={() => deleteChat(deleteChatId)}
        content={t('Are you sure you want to delete this message?')}
        loading={loading}
      />
      {_isEmpty(isTeamChat ? teamMsgData?.list : selectedUserChat?.chat) &&
      !dashboardChatListLoading ? (
        <Stack
          sx={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            svg: {
              width: '100%',
              height: 'auto',
            },
          }}
        >
          <Typography variant='h6' color='var(--module-card-light-text-color)'>
            {t('No messages')}
          </Typography>
          <Box
            sx={{
              width: '50%',
              height: '500%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <ChatSvgMain fillColor='var(--theme-color)' />
          </Box>
        </Stack>
      ) : (
        <Fragment>
          {dashboardChatListLoading && !loadingMore
            ? [...Array(5)].map((_, i) => (
                <ChatSkeletonLoader key={i} itsRight={i % 2 !== 0} />
              ))
            : _map(
                isTeamChat ? teamMsgData?.list : selectedUserChat?.chat,
                (item: any, index) => {
                  const reactionsArray =
                    item?.reactions?.length <= 1
                      ? [item?.reactions[0]]
                      : item?.reactions;

                  const itsRight = item?.sender_id === user?.id;
                  const messageDate = moment(
                    item?.date || item?.msg_date,
                    'MMM D, YYYY h:mma'
                  ).format('MMM D, YYYY');

                  const messageTime = moment(
                    item?.date || item?.msg_date,
                    'MMM D, YYYY h:mma'
                  ).format('h:mm a');

                  const showDateDivider = messageDate !== lastDate;
                  lastDate = messageDate;

                  return (
                    <Fragment key={index}>
                      {showDateDivider && (
                        <DateDivider>
                          <Typography
                            variant='caption'
                            color='var(--light-text-color)'
                          >
                            {messageDate}
                          </Typography>
                        </DateDivider>
                      )}
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'flex-start',
                          marginBottom: 1,
                        }}
                      >
                        {itsRight ? null : (
                          <Image
                            src={item?.image}
                            alt='user'
                            width={35}
                            height={35}
                            style={{
                              borderRadius: '50%',
                              marginRight: '10px',
                              marginTop: '25px',
                              border: '1px solid var(--theme-color)',
                            }}
                          />
                        )}
                        <Box width={'100%'}>
                          {itsRight ? null : (
                            <Typography
                              variant='caption'
                              color={'var(--card-text-color)'}
                            >
                              {item?.name}
                            </Typography>
                          )}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: itsRight
                                ? 'flex-end'
                                : 'flex-start',
                            }}
                          >
                            <StyledMsgBox
                              sx={{
                                boxShadow:
                                  msgSelected[0] === index
                                    ? '0px 12px 12px 0px #00000040'
                                    : 'none',
                                backgroundColor: itsRight
                                  ? 'var(--theme-color)'
                                  : 'var(--theme-opacity-10)',

                                marginBottom:
                                  item?.reactions?.length >= 1
                                    ? '25px'
                                    : '10px',
                              }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  gap: 2,
                                  alignItems: 'flex-start',
                                  width: '100%',
                                  justifyContent: 'space-between',
                                }}
                              >
                                <Typography
                                  textAlign={'left'}
                                  color={
                                    itsRight
                                      ? 'var(--theme-text-color)'
                                      : 'var(--card-text-color)'
                                  }
                                >
                                  {item?.text}
                                </Typography>

                                <>
                                  <IconButton
                                    aria-label='more'
                                    id='long-button'
                                    aria-controls={
                                      open
                                        ? `long-menu-${item?.chat_id}`
                                        : undefined
                                    }
                                    aria-expanded={open ? 'true' : undefined}
                                    aria-haspopup='true'
                                    onClick={(e) => handleClick(e, item)}
                                    sx={{ padding: '0px' }}
                                  >
                                    <MoreHorizIcon
                                      sx={{
                                        width: 18,
                                        height: 18,
                                        color: itsRight
                                          ? 'var(--theme-text-color)'
                                          : 'var(--card-text-color)',
                                      }}
                                    />
                                  </IconButton>
                                  {selectedMsg?.chat_id === item?.chat_id && (
                                    <StyledMenu
                                      id={`long-menu-${item?.chat_id}`}
                                      anchorEl={anchorEl}
                                      open={Boolean(anchorEl)}
                                      onClose={handleClose}
                                      anchorOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                      }}
                                      transformOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'right',
                                      }}
                                    >
                                      {_map(chatReactionData, (option, index) =>
                                        !itsRight &&
                                        (option?.id === 'reac-6' ||
                                          option?.id === 'blank') ? null : (
                                          <MenuItem
                                            onClick={() => {
                                              handleClose();
                                              if (
                                                option?.id === 'reac-6' &&
                                                item
                                              ) {
                                                handleChatDelete(
                                                  item,
                                                  messages
                                                );
                                              } else {
                                                handleMsgReaction(
                                                  option?.id,
                                                  item
                                                );
                                              }
                                            }}
                                            key={index}
                                          >
                                            {option?.reaction}
                                          </MenuItem>
                                        )
                                      )}
                                    </StyledMenu>
                                  )}
                                </>
                              </Box>
                              <Typography
                                fontSize='10px'
                                color={
                                  itsRight
                                    ? 'var(--theme-text-color)'
                                    : 'var(--card-text-color)'
                                }
                                sx={{
                                  display: 'flex',
                                  justifyContent: 'flex-end',
                                }}
                              >
                                {moment(
                                  item?.date || item?.msg_date,
                                  'MMM D, YYYY h:mma'
                                ).format('HH:mm')}
                              </Typography>
                              {!_isEmpty(item?.reactions) ? (
                                <Stack
                                  direction={'row'}
                                  sx={{
                                    position: 'absolute',
                                    bottom: '-17px',
                                    right: itsRight ? 0 : 'auto',
                                    left: itsRight ? 'auto' : 0,
                                    marginRight: itsRight ? '15px' : 0,
                                    marginLeft: itsRight ? 0 : '15px',
                                    gap: 0.5,
                                  }}
                                >
                                  {_map(
                                    item?.reactions,
                                    (reaction: string, index: number) => {
                                      const matchedReaction = _find(
                                        chatReactionData,
                                        (data) => data?.id === reaction
                                      );

                                      if (
                                        !matchedReaction ||
                                        reaction === 'blank'
                                      )
                                        return null;

                                      return (
                                        <CustomTooltip
                                          key={reaction}
                                          bgColor='var(--body-background-color)'
                                          placement='top'
                                          title={
                                            _isArray(finalReactionUserList) &&
                                            finalReactionUserList.length > 0 ? (
                                              <div className='reaction-user-list'>
                                                {_map(
                                                  _filter(
                                                    finalReactionUserList,
                                                    {
                                                      reaction:
                                                        matchedReaction?.reaction,
                                                    }
                                                  ),
                                                  (data: any, idx: number) => (
                                                    <div
                                                      key={idx}
                                                      className='reaction-user'
                                                    >
                                                      {_truncate(
                                                        data?.userName || '',
                                                        { length: 12 }
                                                      )}
                                                      {data?.reaction || ''}
                                                    </div>
                                                  )
                                                )}
                                              </div>
                                            ) : null
                                          }
                                        >
                                          <ReactionStyBox
                                            onMouseEnter={() => {
                                              handleHover({
                                                item: item,
                                              });
                                            }}
                                            key={reaction}
                                            sx={{
                                              border: itsRight
                                                ? '1px solid var(--body-background-color)'
                                                : '1px solid var(--primary-button-background-color)',
                                            }}
                                            onClick={() => {
                                              handleMsgReaction(
                                                reaction,
                                                item,
                                                'remove'
                                              );
                                            }}
                                          >
                                            {matchedReaction?.reaction}
                                          </ReactionStyBox>
                                        </CustomTooltip>
                                      );
                                    }
                                  )}
                                </Stack>
                              ) : null}
                            </StyledMsgBox>
                          </Box>
                        </Box>
                      </Box>
                      <div ref={chatEndRef} />
                    </Fragment>
                  );
                }
              )}
          <div ref={chatEndRef} />
        </Fragment>
      )}
      <StyledFooterBox>
        <ChatFooter formik={formik} isTeamChat={isTeamChat} />
      </StyledFooterBox>
    </StyledMainChatBox>
  );
};

export default ChatMessages;
