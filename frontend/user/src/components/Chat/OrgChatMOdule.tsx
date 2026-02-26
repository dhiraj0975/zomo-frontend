'use client';

// packages
import React, {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import dynamic from 'next/dynamic';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Skeleton from '@mui/material/Skeleton';
import { useFormik } from 'formik';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _set from 'lodash/set';
import _filter from 'lodash/filter';
import _concat from 'lodash/concat';
import _size from 'lodash/size';
import styled from '@emotion/styled';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AddReactionIcon from '@mui/icons-material/AddReaction';

// utils
import { UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { chatReactionData } from '@common/mocks/defaults';

// components
import { useDispatch } from '@/redux/store';
import TextFieldStyled from '@/components/Input';
import { SendSvg } from '@/images/header';
import {
  addUpdateReaction,
  deleteMessage,
  sendMessages,
} from '@/redux/actions/oragnizationActions/chat';
import { ChatSvgMain } from '@/images/header/chatSvg';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import {
  setDeleteChat,
  setUpdatedChats,
} from '@/redux/slices/organizationSlices/chatSlice';
import FallBackImg from '../FallBackImage/FallBackImg';
import DeleteConfirmationModal from '../Modal/DeleteConfirmation';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import _throttle from 'lodash/throttle';
import { RootState, useSelector } from '@/redux/store';

// Lazy load Emoji Picker to prevent SSR issues
const Picker: any = dynamic(() => import('emoji-picker-react'), { ssr: false });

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

    &:nth-child(6) {
      padding: 1px;
      background-color: var(--card-background-color);
    }

    &:hover > svg {
      transform: scale(1.1) translateY(-4px); /* Scale & move slightly upward */
      background-color: #001218;
    }
  }
`;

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
    scale: 1.5;
    transition: all 0.2s ease-in-out;
  }
`;

const ChatLoader = () => {
  return (
    <Stack gap={2}>
      {_map(new Array(2), (_, index) => (
        <Stack
          key={index}
          alignItems={index % 2 === 0 ? 'flex-start' : 'flex-end'}
        >
          <Skeleton variant='rectangular' height={100} width={500} />
          <Skeleton
            variant='rectangular'
            sx={{
              width: 800,
              height: 100,
              mt: 2,
            }}
          />
        </Stack>
      ))}
    </Stack>
  );
};

const ChatModule = ({
  messages,
  type,
  org_id,
  department_id,
  location_id,
  team_id,
  user_id,
  event_id,
  loading,
  refresh,
  loadMoreLoading,
}: {
  messages: any;
  type: 'team' | 'user' | 'organization' | 'department' | 'location' | 'event';
  org_id?: number;
  department_id?: number;
  location_id?: number;
  team_id?: number;
  user_id?: number;
  event_id?: number;
  loading?: boolean;
  refresh?: any;
  loadMoreLoading?: boolean;
}) => {
  const { addUpdateQuery, deleteQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Chat'],
    },
  });

  const { user } = useAuth();
  const { theme } = useSelector((state: RootState) => state.commonSlice);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const chatRef = useRef<HTMLDivElement | null>(null);

  const { t } = useTranslation();
  const [addLoading, setAddLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const open = Boolean(anchorEl);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [deleteChatId, setDeleteChatId] = useState<any>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const successToast = useErrorToast('success');
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const [prevScrollHeight, setPrevScrollHeight] = useState<number | null>(null);

  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setShowPicker(false);
      }
    };

    if (showPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPicker]);

  useEffect(() => {
    if (!_isEmpty(messages?.list) && !scrolledToEnd) {
      chatEndRef.current?.scrollIntoView({ behavior: 'instant' });
      setScrolledToEnd(true);
    }
  }, [messages, scrolledToEnd]);

  useEffect(() => {
    const chatContainer = chatRef.current;
    if (!chatContainer) return;

    const hasMore = messages?.page === messages?.pages ? false : true;

    const handleScroll = _throttle(() => {
      if (chatContainer.scrollTop === 0 && !loadMoreLoading && hasMore) {
        setPrevScrollHeight(chatContainer.scrollHeight);
        refresh(messages?.page + 1, true);
      }
    }, 200);

    chatContainer.addEventListener('scroll', handleScroll);

    return () => {
      chatContainer.removeEventListener('scroll', handleScroll);
    };
  }, [loadMoreLoading, refresh, messages]);

  useLayoutEffect(() => {
    const chatContainer = chatRef.current;

    if (
      prevScrollHeight !== null &&
      chatContainer &&
      loadMoreLoading === false
    ) {
      chatContainer.scrollTop = chatContainer.scrollHeight - prevScrollHeight;
      setPrevScrollHeight(null);
    }
  }, [messages, prevScrollHeight, loadMoreLoading]);

  const formik = useFormik({
    initialValues: {
      message: '',
    },
    onSubmit: async (values) => {
      if (!values.message) return;
      setAddLoading(true);
      let payload: any = {
        text: values.message,
        type: type === 'event' ? 'user' : type,
        org_id: org_id || UNDEFINED,
        department_id: department_id || UNDEFINED,
        location_id: location_id || UNDEFINED,
        team_id: team_id || UNDEFINED,
        user_id: user_id || UNDEFINED,
        event_id: event_id || UNDEFINED,
      };

      const res = await sendMessages(addUpdateQuery, payload);
      if (res?.success === 1) {
        const payload = {
          type: type,
          department_id: department_id || UNDEFINED,
          location_id: location_id || UNDEFINED,
          team_id: team_id || UNDEFINED,
          user_id: user_id || UNDEFINED,
          ...res?.data,
        };
        dispatch(setUpdatedChats(payload));
        setScrolledToEnd(false);
        formik.resetForm();
      } else {
        serverErrorToast(res);
      }
      setAddLoading(false);
    },
  });

  const handleEmojiSelect = (emojiObject: any) => {
    formik.setFieldValue('message', formik.values.message + emojiObject.emoji);
  };

  const handleMentionClick = (mention: any) => {
    formik.setFieldValue('message', `@${mention} :`);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>, item: any) => {
    setAnchorEl(event.currentTarget as HTMLButtonElement);
    setSelectedItem(item);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChatDelete = (item: any) => {
    setDeleteChatId(item);
    setDeleteOpen(true);
  };

  const deleteChat = async (chat: any) => {
    setDeleteLoading(true);

    const res = await deleteMessage(deleteQuery, {
      id: chat?.chat_id,
      sender_id: chat?.sender_id,
      type: type,
    });
    if (res?.success === 1) {
      successToast(res?.message);
      setDeleteOpen(false);
      const payload = {
        chat_id: chat?.chat_id,
        type: type,
        department_id: department_id || UNDEFINED,
        location_id: location_id || UNDEFINED,
        team_id: team_id || UNDEFINED,
        user_id: user_id || UNDEFINED,
        event_id: event_id || UNDEFINED,
      };
      dispatch(setDeleteChat(payload));
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  const handleMsgReaction = async (
    reaction: string,
    item: any,
    reactionType?: any
  ) => {
    const payload = {
      id: item?.chat_id,
      reactions: reaction,
      type: reactionType,
    };
    const res = await addUpdateReaction(addUpdateQuery, payload);
    if (res?.success === 1) {
      const payload = {
        ...item,
        reactions:
          reactionType === 'remove'
            ? _filter(item.reactions, (data: any) => data !== reaction)
            : _concat(item.reactions, reaction),
        type: type,
        department_id: department_id || UNDEFINED,
        location_id: location_id || UNDEFINED,
        team_id: team_id || UNDEFINED,
        user_id: user_id || UNDEFINED,
        event_id: event_id || UNDEFINED,
      };
      dispatch(setUpdatedChats(payload));
    } else {
      serverErrorToast(res);
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteOpen}
        toggle={() => setDeleteOpen(false)}
        deleteRecord={() => deleteChat(deleteChatId)}
        content={t('Are you sure you want to delete this message?')}
        loading={deleteLoading}
      />
      <Stack
        ref={chatRef}
        gap={{ xs: 1, md: 2 }}
        className='overflow-y-auto'
        sx={{
          paddingBottom: '10px',
          height: { xs: 'calc(100dvh - 16.25rem)', md: 'calc(100vh - 24rem)' },
        }}
      >
        {/* {loadMoreLoading && (
          <Stack alignItems={'center'} justifyContent={'center'}>
            <CircularProgress
              size={30}
              sx={{
                color: 'var(--theme-color)',
              }}
            />
          </Stack>
        )} */}
        {loading ? (
          <ChatLoader />
        ) : _isEmpty(messages?.list) ? (
          <Stack
            sx={{
              height: '90%',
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
            <Typography
              variant='h6'
              color='var(--module-card-light-text-color)'
            >
              {t('No messages')}
            </Typography>
            <ChatSvgMain fillColor='var(--theme-color)' />
          </Stack>
        ) : (
          _map(messages?.list, (item: any, index: number) => {
            const isRight = item?.sender_id === user?.id;
            return (
              <Fragment key={index}>
                <Stack
                  alignItems={isRight ? 'flex-end' : 'flex-start'}
                  mb={!_isEmpty(item?.reactions) ? 1 : 0}
                >
                  <Stack
                    direction={'row'}
                    gap={1.5}
                    sx={{
                      backgroundColor: isRight
                        ? 'var(--theme-color)'
                        : 'var(--theme-opacity-10)',
                      borderRadius: isRight
                        ? '10px 10px 0 10px'
                        : '10px 10px 10px 0',
                      padding: '15px',
                      width: 'fit-content',
                      maxWidth: { xs: '100%', md: '70%' },
                      position: 'relative',
                    }}
                  >
                    <FallBackImg
                      src={item?.image}
                      fallbackSrc={'/images/logo/company/avatar_0001.png'}
                      alt='Member Image'
                      height={50}
                      width={50}
                      fallbackSrcSize={{ width: 50, height: 50 }}
                      className='image-border-radius-50'
                    />
                    <Stack justifyContent={'space-between'}>
                      <Typography>
                        <Typography
                          component={'span'}
                          fontWeight={500}
                          sx={{
                            cursor: 'pointer',
                            color: isRight
                              ? 'var(--card-background-color)'
                              : undefined,
                            ':hover': {
                              textDecoration: 'underline',
                              color: isRight
                                ? 'var(--link-opacity)'
                                : 'var(--link-color)',
                            },
                          }}
                          onClick={() => handleMentionClick(item?.name)}
                          lineHeight={1}
                        >
                          {item?.name}
                        </Typography>
                        <Typography
                          component={'span'}
                          variant='caption'
                          color={
                            isRight
                              ? 'var(--card-background-color)'
                              : 'var(--placeholder-text-color)'
                          }
                          ml={1}
                        >
                          {item?.msg_date || item?.date}
                        </Typography>
                      </Typography>
                      <Typography
                        component='span'
                        sx={
                          isRight
                            ? { color: 'var(--card-background-color)' }
                            : {}
                        }
                      >
                        {item?.text}
                      </Typography>
                    </Stack>
                    <Stack>
                      <IconButton
                        aria-label='more'
                        id='long-button'
                        aria-controls={
                          open ? `long-menu-${item?.chat_id}` : undefined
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
                            color: isRight
                              ? 'var(--card-background-color)'
                              : 'var(--placeholder-text-color)',
                          }}
                        />
                      </IconButton>
                      {selectedItem?.chat_id === item?.chat_id && (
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
                            !isRight &&
                            (option?.id === 'reac-6' ||
                              option?.id === 'blank') ? null : (
                              <MenuItem
                                onClick={() => {
                                  handleClose();
                                  if (option?.id === 'reac-6' && item) {
                                    handleChatDelete(item);
                                  } else {
                                    handleMsgReaction(option?.id, item);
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
                    </Stack>
                    {!_isEmpty(item?.reactions) ? (
                      <Stack
                        direction={'row'}
                        sx={{
                          position: 'absolute',
                          bottom: '-17px',
                          right: isRight ? 0 : 'auto',
                          left: isRight ? 'auto' : 0,
                          marginRight: isRight ? '15px' : 0,
                          marginLeft: isRight ? 0 : '15px',
                          gap: 0.5,
                        }}
                      >
                        {_map(
                          item?.reactions,
                          (reaction: string, index: number) => {
                            const matchedReaction = chatReactionData.find(
                              (data) => data?.id === reaction
                            );

                            return (
                              <ReactionStyBox
                                key={index}
                                sx={{
                                  border: isRight
                                    ? '1px solid var(--body-background-color)'
                                    : '1px solid var(--primary-button-background-color)',
                                }}
                                onClick={() => {
                                  handleMsgReaction(reaction, item, 'remove');
                                }}
                              >
                                {matchedReaction?.reaction}
                              </ReactionStyBox>
                            );
                          }
                        )}
                      </Stack>
                    ) : null}
                  </Stack>
                </Stack>
              </Fragment>
            );
          })
        )}
        <div ref={chatEndRef} />
      </Stack>
      {/* form */}
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        noValidate
        direction='row'
        alignItems={'center'}
        gap={1}
        position={'relative'}
      >
        <IconButton onClick={() => setShowPicker(!showPicker)}>
          <AddReactionIcon
            sx={{
              color: 'var(--primary-button-background-color)',
              fontSize: '30px',
            }}
          />
        </IconButton>
        {showPicker && (
          <Stack
            ref={pickerRef}
            sx={{ position: 'absolute', bottom: 60, left: 10, zIndex: 10 }}
          >
            <Picker
              onEmojiClick={handleEmojiSelect}
              theme={
                theme === 'light' ? 'light' : theme === 'dark' ? 'dark' : 'auto'
              }
              emojiSize={22}
            />
          </Stack>
        )}
        <TextFieldStyled
          name='message'
          placeHolder='Type Something...'
          formik={formik}
          variant='outlined'
          multiline
          maxRows={4}
          fullWidth
          minHeight={40}
          height={'fit-content'}
          onKeyDown={(e: any) => {
            if (e?.key === 'Enter' && !e?.shiftKey && !e?.ctrlKey) {
              e?.preventDefault();
              formik.handleSubmit();
            }
          }}
        />
        <IconButton
          aria-label='submit'
          disabled={!formik.isValid || loading || addLoading}
          type='submit'
        >
          <SendSvg fillColor='var(--primary-button-background-color)' />
        </IconButton>
      </Stack>
    </Fragment>
  );
};

export default ChatModule;
