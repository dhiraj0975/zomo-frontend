'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useTranslation } from '@/contexts/LangContext';
import ModalStyled from '@/components/Modal';
import { UNDEFINED } from '@common/constants/defaults';
import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import FolderPopup from '@/app/(module)/(otherpages)/quick-link/folderPopup';
import RenderQuickLink from '@/app/(module)/(otherpages)/quick-link/component/RenderQuickLink';
import Typography from '@mui/material/Typography';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import styled from '@emotion/styled';

const StyledBox = styled(Box)({
  border: '1px dashed var(--border-color-light)',
  backgroundColor: 'var(--transparent)',
  padding: '24px',
  borderRadius: '12px',
  width: '100%',
  height: '100%',
});

const Loading = () => {
  return (
    <Stack direction={'row'} gap={3}>
      {_map([...Array(3)], (_, index) => (
        <StyledBox key={index}>
          <Stack direction={'row'} gap={1} marginBottom={{ xs: 1.75, md: 2 }}>
            <Skeleton variant='rectangular' width='24px' height='24px' />
            <Skeleton
              variant='rectangular'
              width='100%'
              height='24px'
              sx={{ borderRadius: '8px' }}
            />
          </Stack>
          <Skeleton
            variant='rectangular'
            height={'24px'}
            width={'100%'}
            sx={{ borderRadius: '8px' }}
          />
        </StyledBox>
      ))}
    </Stack>
  );
};

const QuickLinks = ({ data, mainLoading }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const [videoOpen, setVideoOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const [videoPopupData, setVideoPopupData] = useState<any>({});

  const handlePopup = (data: any) => {
    setOpen(true);
    setPopupData(data);
    setVideoPopupData(data);
  };

  const handleVideoPopup = (data: any) => {
    setVideoOpen(true);
    setVideoPopupData(data);
  };

  const folderonClose = () => setOpen(false);
  const videoOnClose = () => setVideoOpen(false);
  const setSelectedData = (data: any) => {
    setVideoOpen(true);
    setVideoPopupData(data);
  };
  const QuickLinkClick = async (id: any) => {
    try {
      const response = await addUpdateQuery(
        '/quick-link/quick-link-clicks/create',
        {
          quicklink_id: id,
        }
      );
      if (response?.data?.success === 1) {
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const handleButtonClick = (data: any) => {
    if (data.folder_id > 0) {
      handlePopup(data);
    } else if (data.is_video === 1) {
      QuickLinkClick(data?.id);
      handleVideoPopup(data);
    } else {
      QuickLinkClick(data?.id);
      window.open(data?.link, '_blank');
    }
  };

  const getYouTubeEmbedUrl = (url: any) => {
    const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\s&]+)/;
    const match = url?.match(regExp);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  return (
    <Box>
      <ModalStyled
        open={videoOpen}
        onClose={videoOnClose}
        width={800}
        titleName
        title={videoPopupData?.title}
        closeButton={true}
      >
        <iframe
          src={getYouTubeEmbedUrl(videoPopupData?.link)}
          width='100%'
          height='350'
          allow='autoplay; fullscreen'
          allowFullScreen
          style={{
            borderRadius: '8px',
            marginTop: '10px',
            marginBottom: '10px',
            border: 'none',
          }}
        />
      </ModalStyled>

      <ModalStyled
        open={open}
        onClose={folderonClose}
        width={600}
        titleName
        title={popupData?.title}
        closeButton={true}
        stickyHeader
      >
        <FolderPopup
          popupData={popupData}
          selectedData={setSelectedData}
          QuickLinkClick={QuickLinkClick}
        />
      </ModalStyled>

      <CardStyled width='100%' height='auto'>
        <ToolBar
          currentTitle='Quick Links'
          href='./quick-link'
          isViewall={_size(data) >= 6 ? true : false}
          customName='View All Quicklinks'
        />
        <Box>
          {mainLoading ? (
            <Loading />
          ) : data === UNDEFINED || !data || data?.length <= 0 ? (
            <Box>
              <Stack>
                <Typography
                  color='var(--module-card-light-text-color)'
                  textAlign='center'
                  mt={'3px'}
                >
                  {t('No Quicklink Available')}
                </Typography>
              </Stack>
            </Box>
          ) : (
            <RenderQuickLink
              quickLinkData={data}
              handleButtonClick={handleButtonClick}
              mt={{ xs: 1, md: 2 }}
              StyledBoxmb='15px'
              dataLimit={6}
              dashboard={true}
            />
          )}
        </Box>
      </CardStyled>
    </Box>
  );
};

export default QuickLinks;
