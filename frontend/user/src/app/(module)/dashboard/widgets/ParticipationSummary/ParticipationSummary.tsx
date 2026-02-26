'use client';

// Components
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import ToolBar from '@/components/ToolBar/ToolBar';
import Tabs from '@/components/Tabs';
import _includes from 'lodash/includes';

import Link from 'next/link';
import Button from '@/components/Button';
// Material-UI
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import TableCell from '@mui/material/TableCell';
import useMediaQuery from '@mui/material/useMediaQuery';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

// React and Next.js
import React, { Fragment, useEffect, useState } from 'react';

// Utils and Constants
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import _isEmpty from 'lodash/isEmpty';
import {
  BUTTON_TYPE,
  DATA_NOT_FOUND,
  EMPTY_OBJECT,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

// Redux
import { getCampaignRewardDashData } from '@/redux/slices/dashboardSlice';
import { dispatch, RootState } from '@/redux/store';
import { useSelector } from 'react-redux';

// Local Components
import { useServerToast } from '@/utils/serverError';
import GlobalModel from '@/components/Modal/GlobalModel';
import CustomTable from '@/components/Table';
import RenderHTMLText from '@/components/HTMLText';
import HTMLText from '@/components/HTMLText/RenderHtml';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import SwitchButton from '@/components/Switch';
import { useApiQueries } from '@/api';

const ParticipationSummary = ({
  data,
  setPopupOpen,
  widgetLoading,
  leaderBoardShow,
}: any) => {
  const { getListQuery } = useApiQueries();
  const [activeTab, setActiveTab] = useState(0);
  const { t } = useTranslation();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const [alertPopup, setAlertPopup] = useState(false);
  const [alertmsg, setAlertmsg] = useState(false);
  const [popup, setPopup] = useState(false);
  const [popupData, setPopupData] = useState<any>(EMPTY_OBJECT);

  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const {
    campaignRewardDashLoading,
    campaignRewardDashMessage,
    campaignRewardDashData,
  } = useSelector((state: RootState) => state.dashboardReducer);
  const [switchValue, setSwitchValue] = useState(0);
  const [userActivitys, setUserActivitys] = useState<any[]>([]);
  const [userRewardPoints, setUserRewardPoints] = useState<any[]>([]);

  useEffect(() => {
    if (_isEmpty(campaignRewardDashData) && campaignRewardDashMessage) {
      serverErrorToast(campaignRewardDashMessage);
    }
  }, [campaignRewardDashMessage]);

  useEffect(() => {
    const fetchSequential = async () => {
      if (
        _includes(activePlugins, 'Incentive') &&
        data?.data?.length > 0 &&
        _isEmpty(campaignRewardDashMessage)
      ) {
        if (data?.dashboardTabSetting == 1) {
          await dispatch(
            getCampaignRewardDashData(getListQuery, {
              company_id: user?.org_id,
              campaign_id: data?.data?.[activeTab]?.id,
              call_from: '1',
            })
          );
        } else {
          for (const item of data?.data) {
            // WAIT UNTIL previous dispatch completes
            await dispatch(
              getCampaignRewardDashData(getListQuery, {
                company_id: user?.org_id,
                campaign_id: item?.id,
                call_from: '1',
              })
            );
          }
        }
      }
    };

    fetchSequential();
  }, [data]);

  useEffect(() => {
    if (data?.dashboardTabSetting == 1) return;
    const mergedArray = Object.values(campaignRewardDashData)
      .map((item: any) => item.rewards)
      .flat(Infinity);

    const filteredArray = _filter(mergedArray, (item) => {
      return item?.userActivitys && item?.userActivitys.length > 0;
    });

    // 🔥 Merge all userActivitys arrays into one list
    const finalActivities = filteredArray
      .map((item) => item.userActivitys)
      .flat();

    setUserActivitys(finalActivities);
  }, [campaignRewardDashData]);

  const matchedData = campaignRewardDashData[data?.data?.[activeTab]?.id];

  const setDefaultData = (switchValue: any) => {
    if (switchValue === 0) {
      const userActivitys = _map(
        matchedData?.rewards,
        (item) => item?.userActivitys
      ).flat(Infinity);

      const userRewardPoints = _map(
        matchedData?.rewards,
        (item) => item?.currentPoints
      ).flat(Infinity);

      setUserActivitys(userActivitys);
      setUserRewardPoints(userRewardPoints);
    }
    if (switchValue === 1) {
      const spouseActivitys = _map(
        matchedData?.rewards,
        (item) => item?.spouseActivitys
      ).flat(Infinity);
      const spouseRewardPoints = _map(
        matchedData?.rewards,
        (item) => item?.spouseRewardPoints
      ).flat(Infinity);
      setUserActivitys(spouseActivitys);
      setUserRewardPoints(spouseRewardPoints);
    }
  };

  useEffect(() => {
    if (matchedData) setDefaultData(switchValue);
  }, [matchedData]);

  const handleTabChange = (value: number) => {
    const newId = data?.data?.[value]?.id; // Get the ID for the selected tab
    const isDataAlreadyPresent = campaignRewardDashData[newId]; // Check if data exists
    setActiveTab(value);

    if (!_includes(activePlugins, 'Incentive') || isDataAlreadyPresent) return;

    dispatch(
      getCampaignRewardDashData(getListQuery, {
        company_id: user?.org_id,
        campaign_id: newId,
        call_from: '1',
      })
    );
  };

  const transformedTabs = _map(data?.data, (label: any) => ({
    label: label?.tab_titled,
    icon: undefined,
    id: label?.id,
  }));

  const handleActivityPopup = (summary: any) => {
    setPopupData(summary);
    setPopup(true);
  };

  const renderActivitys = (activitys: any) => {
    const mergedArray = Object.values(campaignRewardDashData)
      .map((item: any) => item)
      .flat(Infinity);

    return (
      <CustomTable
        col={
          mergedArray?.[0]?.tableTitles || [
            'Tasks/ Activities',
            'Required/ Optional',
            'Due Date',
            'Status',
            'Completion Date',
          ]
        }
        rowCount={10}
        pagination={false}
        padding={'8px'}
        minWidth={'1500'}
      >
        {widgetLoading || campaignRewardDashLoading ? (
          _map(new Array(5), (_, rowIndex) => (
            <TableRow key={rowIndex}>
              {_map(new Array(5), (_, index) => (
                <TableCell
                  component='th'
                  scope='row'
                  key={index}
                  width={index == 0 ? '50%' : index == 0 ? '17%' : 'auto'}
                >
                  <Skeleton sx={{ bgcolor: 'var(--skeletan-color)' }} />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : !activitys || _size(activitys) === 0 || activitys?.length === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={6} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(activitys, (row) => (
            <TableRow key={row?.id}>
              <TableCell width={'50%'}>
                <Typography
                  variant='subtitle1'
                  fontWeight={500}
                  sx={{
                    cursor: 'pointer',
                    gap: 0.75, // Optional spacing between text and chip
                  }}
                  color='var(--link-color)'
                  onClick={() => {
                    if (
                      (row?.activitys && row?.activitys !== NULL) ||
                      (row?.path?.[0]?.viewOn === 'popup' &&
                        row?.path?.[0]?.viewOn !== '')
                    ) {
                      return handleActivityPopup(row);
                    }
                  }}
                >
                  {(!row?.activitys && row?.path?.[0]?.viewOn === '') ||
                  row?.path?.[0]?.viewOn === NULL ? (
                    <Link
                      href={row?.path?.[0]?.path || EMPTY_STRING}
                      className='link'
                    >
                      {row?.activity_name}
                    </Link>
                  ) : (
                    <HTMLText className='link' text={row?.activity_name} />
                  )}
                </Typography>
              </TableCell>
              <TableCell width={'17%'}>
                <ChipStyled
                  label={row?.type_original}
                  className={row?.type_original}
                  width='auto'
                  height='auto'
                  sx={{
                    direction: 'rtl',
                  }}
                  fontSize={isMobile || isTablet ? 10 : 12}
                  radius='8'
                  // backgroundColor={'#EBEBEB'}
                  // textColor={'#25282B'}
                  maxWidth={'auto'}
                  lineheight={1.5}
                  component={'span'}
                />
              </TableCell>
              <TableCell width={'10%'}>{row?.endDate || '-'}</TableCell>
              <TableCell width={'10%'}>
                <ChipStyled
                  label={row?.status}
                  className={row?.completionDate ? 'approved' : 'pending'}
                  width='fit-content'
                  height='auto'
                  fontSize={isMobile || isTablet ? 10 : 12}
                  lineheight={1.5}
                  whiteSpace='nowrap'
                  minWidth={'fit-content'}
                />
              </TableCell>
              <TableCell>{row?.completionDate || '-'}</TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    );
  };

  const handleAlert = (buttonalert: any) => {
    setAlertPopup(true);
    setAlertmsg(buttonalert);
  };

  const handleSwitchChange = (newValue: number) => {
    setSwitchValue(newValue);
    setDefaultData(newValue);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={alertPopup}
        title='Note'
        toggle={() => setAlertPopup(false)}
        description={alertmsg}
        action={() => {
          setAlertPopup(false);
        }}
        buttonName='OK'
        closeBtnName='Cancel'
      />

      <GlobalModel
        openModal={popup}
        title={popupData?.activity_name}
        toggle={() => setPopup(false)}
        closeButton={true}
      >
        {popupData?.activitys && popupData?.activitys !== NULL ? (
          <CustomTable
            col={[
              { title: 'Activities' },
              { title: 'Max Points' },
              { title: 'Earned Points' },
            ]}
            rowCount={data?.data?.length}
            pagination={false}
            totalPages={1}
            totalRecords={data?.data?.length}
          >
            {_size(data) === 0 ? (
              <TableRow>
                <TableCell
                  component='th'
                  scope='row'
                  colSpan={8}
                  align='center'
                >
                  {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
                </TableCell>
              </TableRow>
            ) : (
              _map(popupData?.activitys, (rowData, index) => {
                return (
                  <TableRow key={rowData?.order}>
                    <TableCell width='30%'>
                      <Box
                        color='var(--primary-button-background-color)'
                        sx={{ cursor: 'pointer' }}
                        onClick={() => {
                          if (
                            (rowData?.activitys &&
                              rowData?.activitys !== NULL) ||
                            (rowData?.path?.[0]?.viewOn === 'popup' &&
                              rowData?.path?.[0]?.viewOn !== '')
                          ) {
                            handleActivityPopup(rowData);
                          }
                        }}
                      >
                        {(!rowData?.activitys &&
                          rowData?.path?.[0]?.viewOn === '') ||
                        rowData?.path?.[0]?.viewOn === NULL ? (
                          <Link
                            href={rowData?.path?.[0]?.path || EMPTY_STRING}
                            target='_blank'
                          >
                            <RenderHTMLText
                              text={rowData?.activity_name}
                              wordBreak='break-word'
                            />
                          </Link>
                        ) : (
                          <RenderHTMLText
                            text={rowData?.activity_name}
                            wordBreak='break-word'
                          />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell width={'10%'}>{rowData?.maxPoints}</TableCell>
                    <TableCell width={'10%'}>{rowData?.earnPoints}</TableCell>
                  </TableRow>
                );
              })
            )}
          </CustomTable>
        ) : (
          <Fragment>
            <RenderHTMLText
              text={popupData?.activity_description}
              wordBreak='break-word'
              variant='body1'
              fontWeight={500}
              mb={1}
            />
            <Grid container>
              {_map(popupData?.path?.[0]?.buttonData, (button: any, index) => {
                return (
                  <Fragment key={index}>
                    <Button
                      type={BUTTON_TYPE.SUBMIT}
                      text={button?.name}
                      width={119}
                      mr={10}
                      href={button?.link}
                      onClick={() => {
                        button?.message && handleAlert(button?.message);
                      }}
                      target={button?.link !== '#' ? '_blank' : ''}
                    />
                  </Fragment>
                );
              })}
            </Grid>
          </Fragment>
        )}
      </GlobalModel>

      <CardStyled width='100%' height='100%'>
        <ToolBar
          currentTitle={t('Participation Summary')}
          isViewall={false}
          customView={
            matchedData?.spouseShow === 1 && (
              <Stack width='100%' alignItems={'flex-end'} mb={{ xs: 2, md: 0 }}>
                <Stack direction={'row'} alignItems={'center'}>
                  <Typography
                    fontWeight={switchValue === 0 ? 500 : 400}
                    mr={{ xs: 1, md: 1.75 }}
                    color={
                      switchValue === 0
                        ? 'var(--primary-button-background-color)'
                        : 'var(--module-card-light-text-color)'
                    }
                    textAlign={'right'}
                    style={{ wordBreak: 'normal' }}
                  >
                    {matchedData?.userTabName}
                  </Typography>
                  <SwitchButton
                    checked={switchValue === 1}
                    onSwitchChange={(newValue: any) => {
                      handleSwitchChange(newValue ? 1 : 0);
                    }}
                    value={switchValue}
                    inModulesuse={true}
                  />
                  <Typography
                    fontWeight={switchValue === 1 ? 500 : 400}
                    color={
                      switchValue === 1
                        ? 'var(--primary-button-background-color)'
                        : 'var(--module-card-light-text-color)'
                    }
                  >
                    {matchedData?.spouseTabName}
                  </Typography>
                </Stack>
              </Stack>
            )
          }
        />
        {data.length === 0 || data === UNDEFINED ? (
          <Stack>
            <Typography
              variant='body1'
              fontWeight={400}
              color='var(--module-card-light-text-color)'
              textAlign='center'
            >
              {t('No Participation Summary Found.')}
            </Typography>
          </Stack>
        ) : data?.dashboardTabSetting === 1 ? (
          <Fragment>
            <Tabs
              list={transformedTabs}
              activeTab={activeTab}
              alignItems='center'
              fullBorderBottom='1px solid var(--input-border-color)'
              orientation='horizontal'
              handleTabChange={handleTabChange}
              minheight={0}
              minWidth={'70px'}
              Justifycontent={'center'}
              scrollButtons={'auto'}
              indicator={true}
              mb={'5px'}
              sx={{
                '& .MuiTabs-scrollButtons': {
                  '&.Mui-disabled': { opacity: 0.3 },
                },
                '& .MuiTabs-scrollButtons.Mui-disabled': {
                  display: 'none',
                },
              }}
            />

            {renderActivitys(userActivitys)}
          </Fragment>
        ) : (
          <Fragment>{renderActivitys(userActivitys)}</Fragment>
        )}
      </CardStyled>
    </Fragment>
  );
};

export default ParticipationSummary;
