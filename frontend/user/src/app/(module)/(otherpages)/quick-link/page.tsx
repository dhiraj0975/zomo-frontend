'use client';

import { useState, useEffect } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import ModalStyled from '@/components/Modal';
import CardStyled from '@/components/Card';
import _map from 'lodash/map';
import FolderPopup from './folderPopup';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import RenderQuickLink from './component/RenderQuickLink';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { QuickLinkNewSvg } from './quickLinkSvg';
import useLangTranslation from '@/contexts/useLangTranslation';
import Typography from '@mui/material/Typography';
import InfoIcon from '@mui/icons-material/Info';

const SkeletonLoader = () => {
  return (
    <Grid container spacing={{ xs: 2, sm: 2, md: 3, lg: 3 }}>
      {_map(new Array(6), (_, index) => (
        <Grid size={{ xs: 6 }} key={index}>
          <Skeleton
            variant='rectangular'
            width={'100%'}
            height={20}
            sx={{
              minHeight: '127px',
              borderRadius: '10px',
            }}
          />
        </Grid>
      ))}
      {/* <Grid size={{ xs: 5 }}></Grid> */}
    </Grid>
  );
};

const QuickLink = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['QuickLink'],
    sub_menu: {
      QuickLink: ['QuickLink'],
    },
  });

  const { t } = useTranslation();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [videoOpen, setVideoOpen] = useState(false);
  const [quickLinkData, setQuickLinkData] = useState<any>([]);
  const [popupData, setPopupData] = useState<any>({});
  const [videoPopupData, setVideoPopupData] = useState<any>({});
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);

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

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await getListQuery('quick-link/quick-link/list', {
          user_id: user?.id,
          c_companies_id: user?.org_id,
          eligibility: 0,
        });
        if (response?.data?.success === 1) {
          setQuickLinkData(response?.data?.data);
          setLoading(false);
        }
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const folderonClose = () => {
    setOpen(false);
  };

  const videoOnClose = () => {
    setVideoOpen(false);
  };

  const handlePopup = (data: any) => {
    setOpen(true);
    setPopupData(data);
    setVideoPopupData(data);
  };

  const handleVideoPopup = (data: any) => {
    setVideoOpen(true);
    setVideoPopupData(data);
  };

  const setSelectedData: any = (data: any) => {
    setVideoOpen(true);
    setVideoPopupData(data);
  };

  const handleButtonClick = (data: any) => {
    if (data?.folder_id > 0) {
      handlePopup(data);
    } else if (data.is_video === 1) {
      handleVideoPopup(data);
      QuickLinkClick(data?.id);
    } else {
      window.open(data?.link, '_blank');
      QuickLinkClick(data?.id);
    }
  };

  const getYouTubeEmbedUrl = (url: any) => {
    const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\s&]+)/;
    const match = url?.match(regExp);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  const dataWithoutImage = popupData?.title?.replace(/<img[^>]*>/i, '');

  return (
    <>
      <ModalStyled
        open={videoOpen}
        onClose={videoOnClose}
        width={600}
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
        title={
          <span
            dangerouslySetInnerHTML={{
              __html: dataWithoutImage || '',
            }}
          />
        }
        closeButton={true}
        stickyHeader
      >
        <FolderPopup
          popupData={popupData}
          selectedData={setSelectedData}
          QuickLinkClick={QuickLinkClick}
        />
      </ModalStyled>

      <CardStyled
        ModelTitle={t(
          `Quicklink_${user?.org_id}`,
          matchedTitlesMap['Quicklink'] || 'Quicklink'
        )}
      >
        {loading ? (
          SkeletonLoader()
        ) : quickLinkData?.length === 0 ? (
          <Stack
            alignItems='center'
            justifyContent='center'
            sx={{ height: '100%' }}
          >
            <NoDataFoundSvg line1='No Data' line2='Available' />
          </Stack>
        ) : (
          <Grid
            container
            spacing={{ xs: 2, sm: 2, md: 3, lg: 3 }}
            alignItems={'flex-start'}
          >
            <Grid
              size={{ xs: 12 }}
              gap={1}
              display={'flex'}
              alignItems={'center'}
            >
              <InfoIcon
                sx={{
                  fontSize: '1.75rem',
                  fill: 'var(--theme-color)',
                  marginBottom: '4px',
                }}
              />{' '}
              <Typography fontSize={'1.125rem'} color='var(--theme-color)'>
                {t(
                  'QUICK_LINK_INFO_TEXT',
                  'Open any shared document, video, or external link. Documents will download, videos will play, and third-party links will redirect you to the relevant page'
                )}
                .
              </Typography>
            </Grid>
            <Grid
              size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
              // display={'flex'}
              // alignItems={'flex-start'}
            >
              <RenderQuickLink
                quickLinkData={quickLinkData}
                handleButtonClick={handleButtonClick}
              />
            </Grid>
            {/* {!isMobile && (
              <Grid
                size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
                textAlign={'center'}
                display={'flex'}
                alignSelf={'center'}
                justifyContent={'center'}
              >
                <QuickLinkNewSvg />
              </Grid>
            )} */}
          </Grid>
        )}
      </CardStyled>
    </>
  );
};

export default QuickLink;
