import React, { useEffect, useState } from 'react';
import Drawer from '@mui/material/Drawer';
import { Fragment } from 'react';
import CardStyled from '@/components/Card';
import SearchInput from '@/components/Input/searchInput';
import ReplyIcon from '@mui/icons-material/Reply';
import { ChatSvgMain } from '@/images/header/chatSvg';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import UserList from '../Header/NavBar/Chat/UserList';
import ChatHeader from '../Header/NavBar/Chat/ChatHeader';
import ChatMessages from '../Header/NavBar/Chat/ChatMessages';
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import _slice from 'lodash/slice';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { updateChatList, updateTeamList } from '@/redux/slices/userChatSlice';

import SocketService from '@/utils/socket';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

import ActionButton from '@/components/Table/actionButton';
import CloseIcon from '@mui/icons-material/Close';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ToolBar from '../ToolBar/ToolBar';
import _isEmpty from 'lodash/isEmpty';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { MapsUgc } from '@mui/icons-material';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import _filter from 'lodash/filter';

const CustomCardStyled = styled(CardStyled)`
  max-height: 100vh;
  transition: all 0.4s ease 0s;
  border-radius: 0;
  margin-bottom: 0;
  background-color: transparent !important;
  box-shadow: none !important;

  .user-section {
    overflow: auto;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

interface ChatDrawerProps {
  ChatsOpen: any;
  handleDrawerClose: () => void;
  filteredUsers: any;
  searchQuery: string;
  handleSearch: (event: React.ChangeEvent<HTMLInputElement>) => void;
  listLoading: boolean;
  onClear: () => void;
  allData: any;
}

const ChatDrawer: React.FC<ChatDrawerProps> = ({
  ChatsOpen,
  handleDrawerClose,
  filteredUsers,
  searchQuery,
  handleSearch,
  listLoading,
  onClear,
  allData,
}) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [msgSendloading, setMsgSendLoading] = useState(false);
  const errotToast = useErrorToast('error');
  const { t } = useTranslation();
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const serverErrorToast = useServerToast();
  const [getMessages, setGetMessages] = useState<any>([]);
  const [selectedUserChat, setSelectedUserChat] = useState<any>([]);
  const [showSearchField, SetShowSearchField] = useState<boolean>(false);
  const { dashboardChatListLoading, dashboardChatListData } = useSelector(
    (state: RootState) => state.userChatSlice
  );
  const ChatedUsersList = _filter(
    filteredUsers,
    (chUser) => chUser?.chatData?.length > 0
  );
  const [allMessages, setAllMessages] = useState<any>(false);
  const hideLeftSection = dashboardChatListData?.chatType === 'all-chat';

  const handleDrawerTransitionEnd = () => {};

  const handleBackToUserList = () => {
    !hideLeftSection ? handleDrawerClose() : setSelectedUser(null);
  };

  const formik = useFormik({
    initialValues: {
      title: '',
    },

    validationSchema: Yup.object().shape({
      title: Yup.string().required('Message is required'),
      // .matches(
      //   /^[a-zA-Z0-9\s~^%*+=\{\}\[\]|<>\/\\,.;"-]+$/,
      //   'Some special characters are not allowed'
      // ),
    }),

    onSubmit: async (values) => {
      if (formik.errors.title) {
        errotToast(formik.errors.title);
        return;
      }
      const userType = `U${selectedUserChat?.info[0]?.send_to}`;
      // return;
      setMsgSendLoading(true);
      const info = selectedUserChat?.info?.[0] || selectedUserChat?.info;
      const props =
        dashboardChatListData?.chatType === 'supportChat'
          ? {
              type: 'support',
              text: values?.title || '',
              org_id: user?.org_id || '',
              user_id: '-1',
              event_id: '-1',
            }
          : {
              text: values?.title || '',
              org_id: user?.org_id || '',
              c_type:
                dashboardChatListData?.chatType === 'all-chat'
                  ? info?.c_type
                  : dashboardChatListData?.chatType,
              send_to: info?.send_to || '',
              type:
                dashboardChatListData?.chatType === 'all-chat'
                  ? info?.c_type
                  : dashboardChatListData?.chatType,
              department_id: info?.dep_id || '',
              location_id: info?.loc_id || '',
              team_id:
                dashboardChatListData?.chatType === 'all-chat'
                  ? info?.team_id
                  : allData?.details?.id,
            };
      try {
        const sendMsgResponse = await addUpdateQuery('/chat/chat/create', {
          ...props,
        });

        if (sendMsgResponse) {
          formik.resetForm();
        }
        setMsgSendLoading(false);
        if (!hideLeftSection) {
          dispatch(
            updateTeamList({
              ...sendMsgResponse?.data?.data,
            })
          );
        } else {
          dispatch(
            updateChatList({
              ...sendMsgResponse?.data?.data,
              type: sendMsgResponse?.data?.data?.type,
              getAction: 'my-update',
            })
          );
        }
      } catch (error) {
        setMsgSendLoading(false);
        return serverErrorToast(error);
      }
    },
  });
  const handleUserSelect = async (chUser: any) => {
    if (
      (chUser && chUser?.idType?.startsWith('R')) ||
      chUser?.idType?.startsWith('U')
    ) {
      SocketService.socketCallback({
        userId: chUser?.idType.split('S')[1],
        sender: user?.id,
      });
    }

    formik.resetForm();
    const { idType, name, logo } = chUser;

    setSelectedUser({ name, logo, userId: idType });
  };

  const renderChatSection = () => {
    return !selectedUser && hideLeftSection ? (
      <Stack
        direction={'column'}
        justifyContent={'center'}
        height='inherit'
        alignItems={'center'}
        sx={{
          svg: {
            width: '100%',
            height: '100%',
          },
        }}
      >
        <Typography variant='h4' fontWeight='500' textAlign={'center'}>
          {t('Welcome Back!')} <br />
        </Typography>
        <Typography variant='h4' fontWeight='700' mt={1} textAlign={'center'}>
          {user?.full_name}
        </Typography>
        <Typography
          variant='h6'
          color='var(--module-card-light-text-color)'
          textAlign={'center'}
        >
          {t(`It’s great to see you again.`)}
        </Typography>
        <ChatSvgMain fillColor='var(--theme-color)' />
      </Stack>
    ) : (
      <Fragment>
        <ChatHeader
          selectedUser={selectedUser}
          isTeamChat={!hideLeftSection}
          teamHeaderData={allData?.details}
          onBackButtonClick={handleBackToUserList}
        />
        <ChatMessages
          messages={getMessages}
          selectedUser={selectedUser}
          selectedUserChat={selectedUserChat}
          setSelectedUserChat={setSelectedUserChat}
          isTeamChat={!hideLeftSection}
          teamMsgData={allData}
          formik={formik}
          formikLength={formik.values.title.length}
        />
      </Fragment>
    );
  };

  const renderLeftSection = () => {
    return (
      <CustomCardStyled
        height={'100%'}
        backgroundColor='none'
        mb='0'
        boxShadow='none'
        p={'0px'}
        radius={'0'}
      >
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
          gap={2}
          display={{ xs: 'flex', sm: 'none' }}
          mb={2}
        >
          <ToolBar currentTitle={'Chat'} isViewall={false} mb={'0'} />
          <ActionButton
            icon={<CloseIcon />}
            title='Close'
            onClick={handleDrawerClose}
            mr='0'
          />
        </Stack>
        <Grid
          container
          spacing={2}
          alignItems='center'
          mb={showSearchField ? 1 : 2}
        >
          <Grid size={{ xs: 8 }}>
            <Typography variant='h6' fontWeight='600'>
              {allMessages ? t('Add New Chat') : t('Chats')}
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 4 }}
            style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}
          >
            {!allMessages && (
              <ActionButton
                icon={showSearchField ? <CloseIcon /> : <PersonSearchIcon />}
                title={showSearchField ? 'Close Search' : 'Search'}
                mr='0'
                onClick={() => {
                  SetShowSearchField(!showSearchField);
                  onClear();
                }}
              />
            )}
            <ActionButton
              icon={allMessages ? <ReplyIcon /> : <MapsUgc />}
              title={allMessages ? 'Back To Chat' : 'Add New Chat'}
              mr='0'
              onClick={() => {
                setAllMessages(!allMessages);
              }}
            />
          </Grid>
        </Grid>

        {(showSearchField || allMessages) && (
          <SearchInput
            placeholder='Search...'
            width='100%'
            minWidth={'100%'}
            height={'54px'}
            value={searchQuery}
            onChange={handleSearch}
            onClear={onClear}
            backgroundColor='var(--card-background-color)'
            borderRadius={'12px'}
            closeIcon={true}
          />
        )}
        <CardStyled
          p='0'
          mb='0'
          marginTop={showSearchField ? 12 : 20}
          className='user-section hide-scroll-bar'
          maxHeight={
            isMobile
              ? 'calc(100dvh - 180px)'
              : showSearchField || allMessages
              ? 'calc(100vh - 180px)'
              : 'calc(100vh - 110px)'
          }
          boxShadow={'none'}
        >
          <UserList
            users={allMessages ? filteredUsers : ChatedUsersList}
            handleUserSelect={handleUserSelect}
            listLoading={listLoading}
          />
        </CardStyled>
      </CustomCardStyled>
    );
  };

  const renderChatLoadingSection = () => {
    return (
      <Grid container spacing={3} height='100vh'>
        {!hideLeftSection && (
          <Grid size={{ xs: 12, sm: 4 }}>
            <CardStyled
              p='24px'
              height='100%'
              mb='0'
              maxHeight='calc(100vh - 48px)'
              boxShadow='none'
            >
              {_map(new Array(5), (_, index) => (
                <Fragment key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '14px',
                    }}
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
                    sx={{
                      m: '14px 0',
                      borderColor: 'var(--light-text-color)',
                    }}
                  />
                </Fragment>
              ))}
            </CardStyled>
          </Grid>
        )}
        <Grid size={{ xs: 12, sm: !hideLeftSection ? 8 : 12 }}>
          <CardStyled
            p='24px'
            height='100%'
            mb='0'
            maxHeight='calc(100vh - 48px)'
            boxShadow='none'
          >
            <Skeleton width='100%'>
              <Typography>.</Typography>
            </Skeleton>
          </CardStyled>
        </Grid>
      </Grid>
    );
  };

  useEffect(() => {
    if (ChatsOpen) {
      if (!SocketService.socket) {
        SocketService.connect(user?.id);
      }
    } else {
      SocketService.disconnect();
    }
  }, [ChatsOpen]);

  return (
    <Fragment>
      <Drawer
        variant='temporary'
        anchor='right'
        open={ChatsOpen?.status}
        onTransitionEnd={handleDrawerTransitionEnd}
        onClose={handleDrawerClose}
        sx={{
          display: { xs: 'block', sm: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: { xs: '100vw', sm: '90vw', md: '55vw' },
            height: { xs: '100dvh', sm: '100vh' },
            padding: '24px',
            backgroundColor: 'var(--body-background-color)',
          },
        }}
      >
        {selectedUser && isMobile
          ? null
          : !hideLeftSection
          ? null
          : renderLeftSection()}
        {(selectedUser && isMobile && hideLeftSection) ||
        (isMobile && !hideLeftSection)
          ? renderChatSection()
          : null}

        {dashboardChatListLoading
          ? renderChatLoadingSection()
          : !isMobile && (
              <Grid container spacing={3}>
                {hideLeftSection ? (
                  <Grid size={{ xs: 12, sm: 4 }}>{renderLeftSection()}</Grid>
                ) : null}
                <Grid size={{ xs: 12, sm: hideLeftSection ? 8 : 12 }}>
                  <CardStyled
                    p='24px'
                    // height='100%'
                    mb='0'
                    height='calc(100vh - 48px)'
                    boxShadow='none'
                  >
                    {renderChatSection()}
                  </CardStyled>
                </Grid>
              </Grid>
            )}
      </Drawer>
    </Fragment>
  );
};

export default ChatDrawer;
