'use client';

import { Fragment } from 'react';
import CardStyled from '@/components/Card';
import { useTranslation } from '@/contexts/LangContext';
import styled from '@emotion/styled';
import Tab from '@/components/Tabs';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _isEmpty from 'lodash/isEmpty';
import _findIndex from 'lodash/findIndex';
import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import ModalStyled from '@/components/Modal';
import { useFormik } from 'formik';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ChallengesHeader from '../../components/ChallengesHeader';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import ComentPop from '@/components/Dialog';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { BackIconSVG } from '@/images/module';
import { isInvalidNumber } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import React from 'react';
import { dispatch, RootState, useSelector } from '@/redux/store';
import useMediaQuery from '@mui/material/useMediaQuery';
import { setSquareVisible } from '@/redux/slices/userSlices/myChallengeSlice';
import Typography from '@mui/material/Typography';
import StyledToggleButton from '@/components/Button/ToggleButton';
import { ModelData, TabPanel } from './component/Common';
import Button from '@/components/Button';

const StyledTab = styled(Tab)`
  margin-top: 0px !important;
  .MuiButtonBase-root.MuiTab-root {
    min-height: 70px;
    background-color: var(--module-card-back-color);
    margin-bottom: 16px;
    border-radius: 8px;
    font-size: 1.375rem;
    font-weight: 500;
  }
  .Mui-selected {
    /* background: linear-gradient(
      1deg,
      var(--primary-button-back-opacity) -40%,
      var(--primary-button-background-color) 100%
    ); */
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--theme-color), #fff 10%),
      color-mix(in srgb, var(--theme-color), #000 50%)
    );
    color: #fff !important;
  }
  &.completed {
    display: flex;
    justify-content: space-between;
    flex-direction: row-reverse;
  }
`;

const H_BingoLayoutChallenge = ({ data, refreshList }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const bingoData = data;
  const { user } = useAuth();
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const errorTost = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<any>(0);
  const [activeTopTab, setActiveTopTab] = useState<any>();
  const [displayBackoutCard, setDisplayBackoutCard] = useState(false);
  const [successModel, setsuccessModel] = useState(false);
  const [Cardid, setCardid] = useState<any>();
  const [Squareid, setSquareid] = useState<any>();
  const [squareStatus, setSquareStatus] = useState<any>();
  const [Scheduleid, setScheduleid] = useState<any>();
  const [CardWeekRelation, setCardWeekRelation] = useState(false);
  const [HideDayLable, setHideDayLable] = useState(false);
  const [BingoSelf, setBingoSelf] = useState(false);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { squareVisible } = useSelector(
    (state: RootState) => state.myChallenge
  );

  const tabdata = !CardWeekRelation
    ? displayBackoutCard
      ? [
          { name: 'Current Card', id: 0 },
          { name: 'Blackout Cards', id: 1 },
        ]
      : [{ name: 'Current Card', id: 0 }]
    : displayBackoutCard
    ? [{ name: 'Blackout Cards', id: 1 }]
    : [];

  useEffect(() => {
    if (activeTopTab === undefined) {
      setActiveTopTab(tabdata[0]?.id); // Set to the first tab's key
    }
  }, [tabdata, activeTopTab, data]);

  useEffect(() => {
    if (bingoData?.sc?.card_week_relation === 1) {
      setCardWeekRelation(true);
    }
    if (bingoData?.sc?.is_hide_daylabel == 1) {
      setHideDayLable(true);
    }

    if (bingoData?.sc?.bingo_self == 1) {
      setBingoSelf(true);
    }
  }, [bingoData]);

  useEffect(() => {
    if (!CardWeekRelation) {
      const weekNumber = _split(bingoData?.data?.currentweek, '_')[1];
      const isweekNumber = Number(weekNumber) - 1;
      if (!isInvalidNumber(isweekNumber)) {
        setActiveTab(isweekNumber);
      }
    } else {
      const index = _findIndex(
        bingoData?.data?.weekinfo,
        (week: { status: number }) => week?.status === 1
      );

      if (index !== -1 && index !== undefined) {
        setActiveTab(index);
      }
    }
    dispatch(setSquareVisible(true));
  }, [isMobile, CardWeekRelation]);
  useEffect(() => {
    if (!_isEmpty(bingoData?.data?.completedcard)) {
      setDisplayBackoutCard(true);
    }
  }, [bingoData]);

  useEffect(() => {
    if (!isMobile) {
      dispatch(setSquareVisible(true));
    }
  }, [isMobile, HideDayLable]);

  const formik = useFormik({
    initialValues: {
      users: [],
      member: NULL,
      selectedSquares: '',
    },
    onSubmit: (values) => {
      handleVerification(
        Cardid,
        Squareid,
        Scheduleid,
        (values?.member as unknown as { id: string })?.id ?? ''
      );
    },
  });

  const activeWeek = _find(
    bingoData?.data?.weekinfo,
    (week: { id: number }) => week?.id === activeTab + 1
  );

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    if (isMobile) {
      dispatch(setSquareVisible(false));
    }
  };

  const handleBackButtonClick = () => {
    dispatch(setSquareVisible(true));
  };

  const handleTopTabChange = (
    event: React.MouseEvent<HTMLElement>,
    newValue: number | null
  ) => {
    if (newValue !== null) {
      setActiveTopTab(newValue);
    }
  };

  const handleVerification = async (
    cardId: string,
    squareId: string,
    schedule_id: string,
    user_id?: any
  ) => {
    try {
      setOpen(true);

      const response: any = await addUpdateQuery(
        '/challenge/schedule-challenge/square-verification',
        {
          type: 'add',
          ...(BingoSelf ? {} : { verified_userid: user_id }),
          square_id: squareId,
          schedule_id: schedule_id,
          card_id: cardId,
          frequencydata: data?.sc?.yardfrequency,
          frequencylimit: data?.sc?.yard,
          user_id: user?.id,
          org_id: user?.org_id,
        }
      );
      if (response?.data?.success === 1) {
        formik.resetForm();
        refreshList();
        if (BingoSelf) {
          setOpen(false);
          setsuccessModel(true);
        }
      } else {
        if (BingoSelf) {
          setOpen(false);
        }
        errorTost(response?.data?.message);
      }
    } catch (error) {
      if (BingoSelf) {
        setOpen(false);
      }
      return serverErrorToast(error);
    }
  };

  const handleRemoveUser = async (id: any) => {
    try {
      setOpen(true);

      const response: any = await addUpdateQuery(
        '/challenge/schedule-challenge/square-verification',
        {
          type: 'remove',
          id: id,
          user_id: user?.id,
          org_id: user?.org_id,
        }
      );

      if (response?.data?.success === 1) {
        formik.resetForm();
        refreshList();
      } else {
        errorTost(response?.data?.message);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const handleCardClick = (
    cardId: any,
    squareId: any,
    schedule_id: any,
    square_status: any
  ) => {
    setCardid(cardId);
    setSquareid(squareId);
    setScheduleid(schedule_id);
    setSquareStatus(square_status);
    setOpen(true);
  };

  return (
    <Fragment>
      <ChallengesHeader data={data} />
      <CardStyled>
        {squareVisible && (
          <Stack
            direction='row'
            spacing={2}
            justifyContent='space-between'
            alignItems='center'
            mb={3}
          >
            {CardWeekRelation && activeTopTab === 1 ? (
              <div></div>
            ) : !CardWeekRelation ? (
              <Typography fontSize={'1.375rem'} fontWeight={500} mt={0} mb={3}>
                {t('Challenge Status')}
              </Typography>
            ) : (
              activeWeek && (
                <Typography
                  fontSize={'1.375rem'}
                  fontWeight={500}
                  mt={0}
                  mb={3}
                >
                  {activeWeek?.date}
                </Typography>
              )
            )}
            {!_isEmpty(tabdata) && (
              <Fragment>
                {CardWeekRelation &&
                activeTopTab === 1 &&
                displayBackoutCard ? (
                  <Button
                    type={BUTTON_TYPE.BUTTON}
                    text='Go Back'
                    onClick={() => setActiveTopTab(0)}
                    width={'fit-content'}
                  />
                ) : (
                  <StyledToggleButton
                    value={activeTopTab}
                    onChange={handleTopTabChange}
                    height={48}
                    options={_map(tabdata, ({ id, name }) => ({
                      value: id, // use number directly
                      label: name,
                    }))}
                  />
                )}
              </Fragment>
            )}
          </Stack>
        )}

        <Grid container spacing={3} mt={0}>
          {squareVisible &&
            ((CardWeekRelation && activeTopTab === 1) ||
            (!CardWeekRelation && HideDayLable) ? (
              ''
            ) : (
              <Grid size={{ xs: isMobile ? 12 : 3 }}>
                <StyledTab
                  list={_map(
                    bingoData?.data?.weekinfo,
                    (
                      week: {
                        weekstatus?: number;
                        id: string;
                        status?: number;
                        name: string;
                      },
                      index: any
                    ) => ({
                      label: week?.name,
                      icon:
                        CardWeekRelation && week?.status === 1 ? (
                          <LockOutlinedIcon />
                        ) : !CardWeekRelation &&
                          !(
                            Number(
                              _split(bingoData?.data?.currentweek, '_')[1]
                            ) -
                              1 ===
                            index
                          ) &&
                          !(
                            Number(
                              _split(bingoData?.data?.currentweek, '_')[1]
                            ) -
                              1 >
                            index
                          ) ? (
                          <LockOutlinedIcon />
                        ) : (
                          <span></span>
                        ),
                    })
                  )}
                  iconPosition='end'
                  Justifycontent='space-between'
                  activeTab={activeTab}
                  alignItems='center'
                  orientation='vertical'
                  handleTabChange={(index) => handleTabChange(index)}
                  maxWidth='100%'
                  hoverEffect={false}
                />
              </Grid>
            ))}

          {isMobile && !squareVisible ? (
            <Fragment>
              {activeTab !== null || activeTab !== undefined ? (
                <Grid size={{ xs: 12 }}>
                  <Stack spacing={2} direction='row' alignItems='center'>
                    <span
                      className='cursor-pointer'
                      onClick={handleBackButtonClick}
                    >
                      <BackIconSVG
                        fillColor='var(--icon-color)'
                        fillShirt='var(--icon-opacity)'
                      />
                    </span>

                    <Typography
                      fontSize={'1.375rem'}
                      fontWeight={500}
                      color={'var(--body-text-color)'}
                    >
                      {activeWeek?.name}
                    </Typography>
                  </Stack>
                  <TabPanel
                    activeTopTab={activeTopTab}
                    bingoData={bingoData}
                    formik={formik}
                    handleCardClick={handleCardClick}
                    data={data}
                    displayBackoutCard={displayBackoutCard}
                    activeWeek={activeWeek}
                    CardWeekRelation={CardWeekRelation}
                    HideDayLable={HideDayLable}
                    bingo_self={BingoSelf}
                  />
                </Grid>
              ) : (
                HideDayLable &&
                (activeTab !== null || activeTab !== undefined) && (
                  <Grid size={{ xs: 12 }}>
                    <TabPanel
                      activeTopTab={activeTopTab}
                      bingoData={bingoData}
                      formik={formik}
                      handleCardClick={handleCardClick}
                      data={data}
                      displayBackoutCard={displayBackoutCard}
                      activeWeek={activeWeek}
                      CardWeekRelation={CardWeekRelation}
                      HideDayLable={HideDayLable}
                      bingo_self={BingoSelf}
                    />
                  </Grid>
                )
                // This condition handles the case when activeTab is null or undefined
              )}
            </Fragment>
          ) : (
            // Non-mobile case
            squareVisible &&
            (activeTab !== null || activeTab !== undefined) && (
              <Grid
                size={{
                  xs:
                    (CardWeekRelation && activeTopTab === 1) ||
                    (!CardWeekRelation && HideDayLable)
                      ? 12
                      : 9,
                }}
              >
                <TabPanel
                  activeTopTab={activeTopTab}
                  bingoData={bingoData}
                  formik={formik}
                  handleCardClick={handleCardClick}
                  data={data}
                  displayBackoutCard={displayBackoutCard}
                  activeWeek={activeWeek}
                  CardWeekRelation={CardWeekRelation}
                  HideDayLable={HideDayLable}
                  bingo_self={BingoSelf}
                />
              </Grid>
            )
          )}
        </Grid>
      </CardStyled>

      <ModalStyled
        title={!BingoSelf ? t('Task Verification') : ''}
        open={open}
        onClose={() => setOpen(false)}
        closeButton={!BingoSelf ? true : false}
        width={865}
      >
        <ModelData
          BingoSelf={BingoSelf}
          setOpen={setOpen}
          handleVerification={handleVerification}
          Cardid={Cardid}
          Squareid={Squareid}
          Square_status={squareStatus}
          Scheduleid={Scheduleid}
          formik={formik}
          data={data}
          handleRemoveUser={handleRemoveUser}
          bingoData={bingoData}
        />
      </ModalStyled>

      <ComentPop
        open={successModel}
        handleClose={() => {
          setsuccessModel(false);
        }}
        title={'Approved'}
        content='Successfully Completed.'
        displayTitle={false}
      />
    </Fragment>
  );
};

export default H_BingoLayoutChallenge;
