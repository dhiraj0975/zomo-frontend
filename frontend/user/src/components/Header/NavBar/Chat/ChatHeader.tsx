import { Fragment, useMemo } from 'react';
import Box from '@mui/material/Box';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import { styled } from '@mui/material/styles';
import { ElipseSvg } from '@/images/header';
import { useTranslation } from '@/contexts/LangContext';
import { NULL } from '@common/constants/defaults';
import { RootState, useSelector } from '@/redux/store';
import _split from 'lodash/split';
import _filter from 'lodash/filter';
import { BackIcon } from '@/images/module';
import useAuth from '@/contexts/useAuth';
import Image from 'next/image';

const StyledListItem = styled(ListItem)`
  padding: 0;
  margin-bottom: 2;
  &.MuiButtonBase-root:hover {
    background-color: transparent !important;
  }
`;

interface ChatHeaderProps {
  selectedUser?: any;
  onBackButtonClick: () => void;
  teamHeaderData?: any;
  isTeamChat?: boolean;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  selectedUser,
  onBackButtonClick,
  teamHeaderData,
  isTeamChat = false,
}) => {
  const { t } = useTranslation();
  const handleBackToUserList = () => {
    onBackButtonClick();
  };

  const {
    userOnlineStatusLoading,
    userOnlineStatusMessage,
    userOnlineStatusData,
  } = useSelector((state: RootState) => state.userChatSlice);
  const { user } = useAuth();

  const selectedUserId = _split(selectedUser?.userId, 'S')[1];

  const userOnlineStatus = useMemo(() => {
    return userOnlineStatusData.find(
      (item: any) => item?.userId === selectedUserId
    );
  }, [userOnlineStatusData, selectedUserId]);
  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const isOrgUser = !isTeamChat && selectedUser?.userId !== 'organization';
  const Logostyle = useMemo<React.CSSProperties>(() => {
    return {
      borderRadius: isOrgUser ? '50%' : '0',
      width: isOrgUser ? '50px' : '100%',
      height: isOrgUser ? '50px' : 'auto',
      maxHeight: '60px',
      objectFit: 'cover' as React.CSSProperties['objectFit'],
    };
  }, [isTeamChat, selectedUser?.userId]);

  return (
    <Box sx={{ width: '-webkit-fill-available', height: 'auto' }}>
      <StyledListItem
        sx={{
          gap: { xs: 1.5, sm: 3 },
          padding: { xs: isTeamChat ? '0px' : '24px 24px 0 24px', sm: 0 },
        }}
      >
        <IconButton
          onClick={handleBackToUserList}
          aria-label='Back'
          sx={{
            display: { lg: isTeamChat ? 'block' : 'none', sm: 'block' },
            padding: 0,
          }}
        >
          <BackIcon
            fillColor='var(--body-text-color)'
            fillShirt='transparent'
          />
        </IconButton>
        <ListItemAvatar>
          <Image
            width={50}
            height={50}
            alt={
              chatDrawerToggle?.chatType === 'supportChat'
                ? 'Support'
                : isTeamChat
                ? teamHeaderData?.tname || user?.company?.company_name
                : selectedUser?.name
            }
            src={
              chatDrawerToggle?.chatType === 'supportChat'
                ? '/images/icons/support.png'
                : isTeamChat
                ? teamHeaderData?.logo ||
                  user?.company?.company_logo ||
                  '/images/logo/company/avatar_0001.png'
                : selectedUser?.logo && selectedUser?.logo != ''
                ? selectedUser?.logo
                : '/images/logo/company/avatar_0001.png'
            }
            style={Logostyle}
          />
        </ListItemAvatar>
        <ListItemText
          primary={
            chatDrawerToggle?.chatType === 'supportChat'
              ? 'Support'
              : isTeamChat
              ? teamHeaderData?.tname || user?.company?.company_name
              : selectedUser && selectedUser?.name
          }
          secondary={
            selectedUser?.userId?.startsWith('R') ? (
              <Fragment>
                <ElipseSvg
                  fillColor={userOnlineStatus?.isConnected ? '#11C15B' : 'red'}
                />
                &nbsp;&nbsp;
                {userOnlineStatus?.isConnected ? t('Online') : t('Offline')}
              </Fragment>
            ) : (
              NULL
            )
          }
          slotProps={{
            primary: {
              variant: 'subtitle1',
            },
            secondary: {
              variant: 'subtitle2',
            },
          }}
        />
      </StyledListItem>
      <Divider
        sx={{
          borderColor: 'var(--light-text-color)',
          my: 1,
        }}
      />
    </Box>
  );
};

export default ChatHeader;
