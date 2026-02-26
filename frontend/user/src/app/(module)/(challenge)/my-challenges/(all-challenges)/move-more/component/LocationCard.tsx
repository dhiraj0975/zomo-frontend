'use client';

// Libraries
import Image from 'next/image';
import _map from 'lodash/map';
import styled from '@emotion/styled';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Common Components
import Carousel from '@/components/Carousal';
import ProgressBar from '@/components/ProgressBar';

// Images
import { AssesmentIcon } from '@/images/module';

// Styles
import Typography from '@mui/material/Typography';

// Contexts
import CustomTooltip from '@/components/Tooltip';
import {
  ImageIcon,
  InfoIcon,
  InsertLinkIcon,
  LocationOnIcon,
} from '@/images/module/challengeIcons/movemore';
import { useTranslation } from '@/contexts/LangContext';
import { useState } from 'react';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';

const commonStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexDirection: 'column',
};

const StyledCarousalBox = styled(Box)`
  border-radius: 12px;
  width: 100%;
  height: 100%;
  background-color: var(--card-background-color);
`;

const LocationCard = ({
  data,
  item,
  from,
  handleOpen,
  refreshList,
}: {
  data: any;
  item: any;
  from: 'individual' | 'team';
  handleOpen?: (imgData: any, imgName: any) => void;
  refreshList?: any;
}) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const handleSteplogWebsiteClick = async (newItem: any) => {
    if (newItem) {
      setLoading(true);
      try {
        const listDataResponse = await getListQuery(
          'challenge/schedule-challenge/unlock-park-location',
          {
            schedule_id: data?.sc?.id,
            park_id: newItem?.id,
            join_id: data?.id,
          }
        );
        if (listDataResponse?.data?.success === 1) {
          successToast(listDataResponse?.data?.message);
          refreshList();
        }
      } catch (error) {
        errotToast(error);
        serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    }
  };

  const InfoRow = ({
    icon: Icon,
    text,
    link,
    showPopup,
    imgData,
    imgName,
    setOnclick,
  }: any) => {
    return (
      <Box
        sx={commonStyles}
        onClick={() => {
          if (showPopup) {
            handleOpen && handleOpen(imgData, imgName);
          } else if (setOnclick) {
            handleSteplogWebsiteClick(setOnclick);
            window.open(link, '_blank');
            return null;
          } else {
            window.open(link, '_blank');
          }
        }}
      >
        <CustomTooltip
          title={text}
          bgColor='var(--body-background-color)'
          placement='top'
        >
          <IconButton
            sx={{
              ':hover': {
                background: `var(--linear-gradient)`,
                svg: {
                  circle: {
                    stroke: 'var(--white-color)',
                  },
                  path: {
                    fill: 'var(--white-color)',
                  },
                },
              },
            }}
          >
            <Icon />
          </IconButton>
        </CustomTooltip>
      </Box>
    );
  };

  return (
    <StyledCarousalBox>
      <Box
        sx={{
          padding: '24px',
          maxWidth: 370,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Box
            sx={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              height: '148px',
              marginBottom: '16px',
              '&::before':
                item?.is_complete === 1
                  ? {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      zIndex: 1,
                      borderRadius: '12px',
                    }
                  : {},
            }}
          >
            <Image
              src={`${item?.normal_image}`}
              alt='placeholder'
              width={100}
              height={100}
              style={{
                borderRadius: '8px',
                width: '100%',
                height: '148px',
                backgroundPosition: 'center',
                objectFit: 'cover',
              }}
              unoptimized
            />
            {item?.is_complete === 1 && (
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'column',
                  color: 'black',
                  zIndex: 2,
                }}
              >
                <CheckCircleIcon
                  sx={{
                    color: 'var(--primary-button-background-color)',
                    fontSize: '45px',
                    backgroundColor: '#fff',
                    borderRadius: '50%',
                    borderColor: 'var(--primary-button-background-color)',
                  }}
                />
                {/* <AssesmentIcon
                  fillColor='var(--icon-color)'
                  fillShirt='#fff'
                  width={45}
                  height={45}
                /> */}
                <Typography
                  fontSize={'1.625rem'}
                  fontWeight={500}
                  mt={'14px'}
                  color='#fff'
                  textAlign='center'
                >
                  {t('Completed')}
                </Typography>
              </Box>
            )}
          </Box>
          {/* {from === 'individual' && (
            <ProgressBar
              progress={item?.is_progress || (item?.is_complete === 1 && '100')}
              height={6}
            />
          )} */}
          <ProgressBar
            progress={item?.is_progress || (item?.is_complete === 1 && '100')}
            height={6}
          />
          <Stack
            direction='row'
            justifyContent='space-between'
            alignItems={'center'}
          >
            <Typography
              variant={'h3'}
              fontWeight={500}
              color='var(--primary-button-background-color)'
              textTransform='capitalize'
              style={{ wordBreak: 'break-word' }}
            >
              {item?.name}
            </Typography>
            {item?.corner && (
              <Image
                src={item?.corner}
                alt='corner'
                width={50}
                height={50}
                className='image-border-radius-50'
              />
            )}
          </Stack>
        </Box>
        <Grid container mt={1.5}>
          <Grid size={{ xs: 4 }}>
            <Typography variant='caption' color='var(--input-text-color)'>
              {t('Total Miles')}
            </Typography>
            <Typography variant='body1' fontWeight={600} mt={0.5}>
              {item?.in_miles?.toLocaleString()} /{' '}
              {item?.miles?.toLocaleString()}
            </Typography>
          </Grid>
          <Grid size={{ xs: 8 }}>
            <Typography variant='caption' color='var(--input-text-color)'>
              {t('Total Steps/Movement')}
            </Typography>
            <Typography variant='body1' fontWeight={600} mt={0.5}>
              {item?.in_steps?.toLocaleString()} /{' '}
              {item?.steps?.toLocaleString()}
            </Typography>
          </Grid>
        </Grid>
        {from === 'individual' && (
          <Grid
            container
            mt={3}
            alignItems={'flex-end'}
            justifyContent={'space-between'}
          >
            {data?.sc?.move_more_show_info === 0 &&
              InfoRow({
                icon: InfoIcon,
                text: item?.info_button || 'Info',
                link: item?.info,
              })}
            {data?.sc?.move_more_show_website === 0 &&
              InfoRow({
                icon: InsertLinkIcon,
                text: item?.website_button || 'Website',
                link: item?.website,
                setOnclick: data?.sc?.lock_steplog_website_click === 1 && item,
              })}
            {data?.sc?.move_more_show_map === 0 &&
              InfoRow({
                icon: LocationOnIcon,
                text: item?.map_button || 'Map',
                link: item?.map,
              })}
            {data?.sc?.move_more_show_images === 0 &&
              InfoRow({
                icon: ImageIcon,
                text: item?.image_button || 'Images',
                imgData: item?.image_data,
                imgName: item?.name,
                showPopup: true,
              })}
          </Grid>
        )}
      </Box>
    </StyledCarousalBox>
  );
};

export default LocationCard;
