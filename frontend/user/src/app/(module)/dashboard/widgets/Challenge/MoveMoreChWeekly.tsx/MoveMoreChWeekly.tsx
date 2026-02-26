'use client';

import CardStyled from '@/components/Card';
import React, { Fragment, useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  YAxis,
} from 'recharts';
import ToolBar from '@/components/ToolBar/ToolBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from '@/contexts/LangContext';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import { NULL } from '@common/constants/defaults';
import { tooltipProps } from '@/components/Charts/TooltipConfig';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import Image from 'next/image';
import ProgressBar from '@/components/ProgressBar';
import ShowImagesModal from '@/components/ChallengesIcon/showImagesModal';
import _slice from 'lodash/slice';
import CustomTooltip from '@/components/Tooltip';
import {
  ImageIcon,
  InfoIcon,
  InsertLinkIcon,
  LocationOnIcon,
} from '@/images/module/challengeIcons/movemore';
import StyledToggleButton from '@/components/Button/ToggleButton';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { fetchMyChallengeWidgetsList } from '@/redux/slices/userSlices/myChallengeSlice';
import { dispatch } from '@/redux/store';
import useAuth from '@/contexts/useAuth';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledCardBox = styled(Stack)`
  padding: 20px;
  background: var(--module-card-back-color);
  color: var(--body-text-color);
  border-radius: 16px;
`;

const commonStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexDirection: 'column',
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: any;
  label?: string;
}

const MoveMoreChWeekly = ({ data }: any) => {
  const allData = data?.data || {};
  const { user } = useAuth();
  const { t } = useTranslation();
  const { getListQuery } = useApiQueries();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const serverErrorToast = useServerToast();

  const isMobile = useMediaQuery(
    '@media (min-width: 320px) and (max-width: 700px)'
  );
  const isLaptop = useMediaQuery(
    '@media (min-width: 900px) and (max-width: 1240px)'
  );

  const [swip, setSwip] = useState<any>(0);
  const [switchValue, setSwitchValue] = useState<any>(0);
  const [graphdata, setGraphData] = useState<any>({
    name: NULL,
    progress: NULL,
  });
  const [modelOpen, setModelOpen] = useState(false);
  const [popUpData, setPopUpData] = useState<any>({ imgData: [], imgName: '' });

  const getStepLabel = (value: number) => {
    if (data?.sc?.rank_type === 'average_steps') {
      return isMobile
        ? getSingularPluralLabel(value, t('Avg Steps'), t('Avg Step'), true)
        : getSingularPluralLabel(
            value,
            t('Average Steps'),
            t('Average Step'),
            true
          );
    }
    return getSingularPluralLabel(
      value,
      t('Total Steps'),
      t('Total Step'),
      true
    );
  };

  useEffect(() => {
    const finalData = _map(data?.data?.weekinfo, (item: any, index: any) => ({
      progress: parseInt(item?.progress) || 0,
      week_goal: parseInt(item?.week_goal) || 0,
      weekName:
        isMobile || isLaptop
          ? `${t('W')} ${item?.week_number || '0'}`
          : `${t('Week')} ${item?.week_number || '00'}`,
      userProgress:
        data?.sc?.rank_type === 'average_steps'
          ? item?.weeksavg
          : item?.weeksteps,
    }));
    const sliceData = _slice(finalData, 0, 10);
    setGraphData(sliceData);

    if (data?.sc?.move_more_display === 1) {
      setSwip(1);
    }
  }, [data, isMobile, isLaptop]);

  const handleSteplogWebsiteClick = async (newItem: any) => {
    if (newItem) {
      try {
        const listDataResponse = await getListQuery(
          'challenge/schedule-challenge/unlock-park-location',
          {
            schedule_id: data?.sc?.id,
            park_id: newItem?.data?.MoveMoreParkData?.id,
            join_id: data?.id,
          }
        );
        if (listDataResponse?.data?.success === 1) {
          successToast(listDataResponse?.data?.message);
          dispatch(
            fetchMyChallengeWidgetsList(getListQuery, {
              challenge_id: data?.sc?.id,
              user_id: user?.id,
              org_id: user?.org_id,
              show_type: 2,
            })
          );
        }
      } catch (error) {
        errotToast(error);
        serverErrorToast(error);
      }
    }
  };

  const handleToggleChange = (
    event: React.MouseEvent<HTMLElement>,
    newValue: number | null
  ) => {
    if (newValue === null) {
      return;
    }
    setSwitchValue(newValue);
    setSwip(newValue);
  };

  const handleOpen = (imgData: any, imgName: string) => {
    setModelOpen(true);
    setPopUpData({ imgData, imgName });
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
            handleOpen(imgData, imgName);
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
              width: '22px',
              height: '22px',
              padding: '0',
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

  const CustomGraphTooltip: React.FC<CustomTooltipProps> = ({
    active,
    payload,
    label = '',
  }) => {
    const { t } = useTranslation();
    if (active && payload && payload?.length) {
      const actualPayload = payload[1];
      const progressPayload = payload[0];
      const weekGoal = payload[0]?.payload?.week_goal || 0;
      const userProgress = payload[0]?.payload?.userProgress || 0;

      if (actualPayload && progressPayload) {
        return (
          <Box className='custom-tooltip' sx={tooltipProps?.custom}>
            <Typography variant='caption' className='label'>
              {t(label)}
            </Typography>
            <Typography
              className='progress'
              fontSize={'0.75rem'}
              color={'#D9214E'}
            >
              {`${t('Progress')}: ${t(
                getStepLabel(userProgress?.toLocaleString())
              )}` || 0}
            </Typography>
            <Typography
              className='progress'
              fontSize={'0.75rem'}
              color={'var(--theme-color)'}
            >
              {`${t('Goal')}: ${t(getStepLabel(weekGoal?.toLocaleString()))}` ||
                0}
            </Typography>
          </Box>
        );
      }
    }

    return null;
  };

  return (
    <Fragment>
      <ShowImagesModal
        title={allData?.MoveMoreParkData?.name || 'Images'}
        open={modelOpen}
        onClose={() => setModelOpen(false)}
        data={popUpData?.imgData}
      />
      <CardStyled width='100%'>
        <ToolBar
          id='move-more-challenge'
          currentTitle={data?.challengeDetails?.customname}
          href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
          customName='View Challenge'
        />
        {data?.sc?.move_more_display === 2 ? (
          <Stack
            direction='row'
            alignItems='center'
            justifyContent={'right'}
            mb={2}
          >
            <StyledToggleButton
              value={switchValue}
              onChange={handleToggleChange}
              height={'38px'}
              mb={'0'}
              options={[
                { value: 0, label: 'weeks' },
                { value: 1, label: 'Current Location' },
              ]}
            />
          </Stack>
        ) : (
          NULL
        )}
        {swip ? (
          <Box>
            <ProgressBar
              progress={data?.data?.overall_progress || 0}
              height={8}
              leftText={` ${data?.data?.overall_average_steps_str || '00'}`}
              tlSize={'12px'}
              rightText={`${data?.data?.total_locations_str || '00'}`}
              trSize={'12px'}
              bottomRightText={`${data?.data?.overall_total_steps_str || '00'}`}
              brSize={'12px'}
            />
            {!_isEmpty(allData?.MoveMoreParkData) && (
              <StyledCardBox
                direction={'row'}
                gap={1.5}
                justifyContent={'space-evenly'}
                mt={1}
              >
                <Stack
                  sx={{
                    img: {
                      objectFit: 'contain',
                      width: { xs: '100%', md: '120px' },
                      maxWidth: { xs: '120px', md: '120px' },
                      minWidth: { xs: '120px', md: '120px' },
                      height: { xs: '100%', md: '110px' },
                      maxHeight: { xs: '120px', md: '120px' },
                    },
                  }}
                >
                  <Image
                    src={allData?.MoveMoreParkData?.normal_image}
                    width={100}
                    height={110}
                    alt={''}
                    className='image-border-radius-6'
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: '6px',
                    }}
                    unoptimized
                  />
                </Stack>
                <Stack
                  gap={0.75}
                  // to fix https://linear.app/zomo-health/issue/ZOMO-527/12-visit-the-world-challenge-responsive.
                  sx={{
                    //   maxWidth: { xs: 'auto', md: '500px' },
                    //   minWidth: { xs: 'auto', md: '500px' },
                    width: '100%',
                  }}
                >
                  <Typography color={'var(--body-text-color)'}>
                    {allData?.MoveMoreParkData?.name}
                  </Typography>
                  <Stack
                    display={'flex'}
                    flexDirection={'row'}
                    flexWrap={'wrap'}
                    gap={2}
                    alignItems='center'
                    justifyContent={'space-between'}
                  >
                    {data?.sc?.move_more_show_info === 0 &&
                      InfoRow({
                        icon: InfoIcon,
                        text: allData?.MoveMoreParkData?.info_button || 'Info',
                        link: allData?.MoveMoreParkData?.info,
                      })}
                    {data?.sc?.move_more_show_website === 0 &&
                      InfoRow({
                        icon: InsertLinkIcon,
                        text:
                          allData?.MoveMoreParkData?.website_button ||
                          'Website',
                        link: allData?.MoveMoreParkData?.website,
                        setOnclick:
                          data?.sc?.lock_steplog_website_click === 1 && data,
                      })}
                    {data?.sc?.move_more_show_map === 0 &&
                      InfoRow({
                        icon: LocationOnIcon,
                        text: allData?.MoveMoreParkData?.map_button || 'Map',
                        link: allData?.MoveMoreParkData?.map,
                      })}
                    {data?.sc?.move_more_show_images === 0 &&
                      InfoRow({
                        icon: ImageIcon,
                        text:
                          allData?.MoveMoreParkData?.image_button || 'Images',
                        imgData: allData?.MoveMoreParkData?.image_data,
                        imgName: data?.name,
                        showPopup: true,
                      })}
                  </Stack>
                  <ProgressBar
                    progress={allData?.MoveMoreParkData?.is_progress || 0}
                    height={8}
                    bottomLeftText={allData?.MoveMoreParkData?.in_steps_str}
                    blSize={'12px'}
                    blWeight={500}
                    brSize={'12px'}
                    brWeight={500}
                    bottomRightText={allData?.MoveMoreParkData?.steps_str}
                  />
                </Stack>
              </StyledCardBox>
            )}
          </Box>
        ) : (
          <Box
            sx={{
              '.recharts-tooltip-cursor': {
                fill: 'var(--theme-color)',
                opacity: 0.1,
              },
            }}
            height={{ xs: 200, md: 280 }}
          >
            <ResponsiveContainer>
              <BarChart
                data={_slice(graphdata, 0, 10)}
                barSize={20}
                margin={{
                  top: 20,
                  left: -4,
                  right: 0,
                  bottom: 0,
                }}
              >
                <XAxis
                  tick={{ fontSize: '0.75rem', fill: 'var(--body-text-color)' }}
                  dataKey='weekName'
                  fontSize={'0.875rem'}
                  fontWeight={400}
                  fill='var(--body-text-color)'
                  className='padding-top-6'
                  interval={0}
                />
                <YAxis
                  yAxisId='left'
                  tick={{ fontSize: '0.75rem', fill: 'var(--body-text-color)' }}
                  fontSize='0.875rem'
                  fontWeight={400}
                  fill='var(--body-text-color)'
                  tickFormatter={(value) =>
                    `${value} ${value > 1 ? t('Steps') : t('Step')}`
                  }
                />

                <YAxis
                  yAxisId='right'
                  orientation='right'
                  domain={[0, 100]}
                  hide={true}
                />
                <Tooltip content={<CustomGraphTooltip />} {...tooltipProps} />
                <Bar
                  yAxisId='right'
                  dataKey='progress'
                  fill='#d9214e'
                  barSize={isMobile ? 6 : 10}
                  minPointSize={2}
                  width={8}
                  radius={[4, 4, 0, 0]}
                  background={{ fill: '#d9214e33' }}
                />
                <Bar
                  yAxisId='left'
                  dataKey='week_goal'
                  fill='var(--theme-color)'
                  barSize={isMobile ? 6 : 10}
                  minPointSize={2}
                  width={8}
                  radius={[4, 4, 0, 0]}
                  background={{ fill: 'var(--theme-opacity-20)' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardStyled>
    </Fragment>
  );
};

export default MoveMoreChWeekly;
