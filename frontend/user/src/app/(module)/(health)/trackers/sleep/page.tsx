'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { PieChart } from '@mui/x-charts/PieChart';
import ActionButton from '@/components/Table/actionButton';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  DATE_FORMATE,
  SLEEP_TIME_HR,
  TIME_MIN,
} from '@common/constants/defaults';
import CustomTable from '@/components/Table';
import { DeleteSvg, EditSvg } from '@/images/module';
import TextFieldStyled from '@/components/DatePicker';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import moment from 'moment';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import ModalStyled from '@/components/Modal';
import SleepEditPopup from './SleepEditPopup';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import UserContainer from '@/components/Container/userContainer';
import ModuleNameTitle from '@/components/ModuleNameTitle';
import TrackerLayout from '../Components/TrackerLayout';
import { HighlightItemData } from '@mui/x-charts';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import CardStyled from '@/components/Card';
import { DateRangePicker } from '@/styles/common';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormat } from '@common/helpers/date';

const SleepModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['Sleep'],
    },
  });
  const searchParams = useSearchParams();
  const DateParam = searchParams.get('filterDate');
  const FilterDate = DateParam ? moment(DateParam) : moment();
  const [loading, setLoading] = React.useState(false);
  const { user } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [sleepList, setSleepList] = useState([]);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [selectedDate, setSelectedDate] = useState<any>(FilterDate);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>();
  const [openDeletePopup, setOpenDeletePopup] = useState(false);
  const [deleteItem, setDeleteItem] = useState<any>(null);
  const [onChangeSelectedDate, setOnChangeSelectedDate] =
    useState<any>(FilterDate);
  const [startOpen, setStartOpen] = useState(false);

  const [highlightedItem, setHighlightedItem] = React.useState<
    HighlightItemData | null | any
  >({
    seriesId: 'default-series',
    dataIndex: 1, // Index of "Completed" in the dataset
  });

  const validationSchema = Yup.object({
    hr: Yup.object().required('Please select hours'),
    min: Yup.object().required('Please select minutes'),
  });

  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const gElement = (chartRef.current as HTMLElement).querySelector('g');
      if (gElement) {
        gElement.setAttribute('transform', 'translate(50, -10)');
      }
    }
  }, []);

  const formik = useFormik({
    initialValues: {
      hr: SLEEP_TIME_HR[0],
      min: TIME_MIN[0],
      logDate: FilterDate,
    },
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        if (values?.hr?.id === '0' && values?.min?.id === '0') {
          errotToast('Please select hours or minutes');
          setLoading(false);
          return;
        }
        const createFoodFeed: any = await getListQuery(
          'tracker/food-feeds/create',
          {
            logDate:
              getDateFormat(values?.logDate, DATE_FORMATE.YYYY_MM_DD) ||
              new Date().toISOString().split('T')[0],
            activityTypeId: 19,
            mealTypeId: 8,
            activityType: 'Activity Tracker- Sleep',
            name: 'Sleep',
            user_id: user?.id,
            water: values?.hr?.id,
            foodUnit: 'bad',
            amount: values?.min?.id,
          }
        );
        if (createFoodFeed?.data?.success === 1) {
          successToast(createFoodFeed?.data?.message);
          if (!DateParam) {
            fatchListData();
          } else {
            fatchListData(DateParam);
          }
          formik.resetForm();
          setLoading(false);
        }
        setLoading(false);
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
      }
    },
  });

  const fatchListData: any = async (
    date = moment(selectedDate).format('YYYY-MM-DD') ||
      getDateFormat(formik?.values?.logDate, DATE_FORMATE.YYYY_MM_DD)
  ) => {
    setLoading(true);
    try {
      const response = await getListQuery('tracker/food-feeds/list', {
        name: 'Sleep',
        user_id: user?.id,
        logDate: date,
      });

      if (response?.data?.success === 1) {
        setSleepList(response?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!DateParam) {
      fatchListData();
    } else {
      fatchListData(DateParam);
    }
  }, []);

  const deleteWaterLog = async (id: any) => {
    setLoading(true);
    try {
      const response = await getListQuery('tracker/food-feeds/delete', {
        id: id,
      });
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setLoading(false);
        if (!DateParam) {
          fatchListData();
        } else {
          fatchListData(DateParam);
        }
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  };

  const handleDelete = async (id: any) => {
    setDeleteItem(id);
    setOpenDeletePopup(true);
  };

  const handleEdit = (item: any) => {
    setOpen(true);
    setPopupData(item);
  };

  const handleCancel = () => {
    formik.resetForm();
    setLoading(false);
  };

  const dataSet = [
    {
      id: 'A',
      label: t('Left duration'),
      color: '#CFD3D4',
      value:
        24 -
        sleepList.reduce(
          (acc: number, item: any) => acc + (item?.water + item?.amount / 60),
          0
        ),
    },
    {
      id: 'B',
      label: t('Completed duration'),
      color: 'var(--theme-color)',
      value: sleepList.reduce(
        (acc: number, item: any) => acc + (item?.water + item?.amount / 60),
        0
      ),
    },
  ];

  return (
    <UserContainer pageTitle={'Sleep'} plugin={'Trackers'}>
      <DeleteConfirmationModal
        openModal={openDeletePopup}
        toggle={() => setOpenDeletePopup(false)}
        deleteRecord={() => {
          deleteWaterLog(deleteItem);
          setOpenDeletePopup(false);
        }}
        content='Do you really want to delete the sleep log?'
      />
      <ModalStyled
        title='Sleep Edit'
        open={open}
        width={600}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <SleepEditPopup
          data={popupData}
          onClose={() => setOpen(false)}
          refreshList={fatchListData}
        />
      </ModalStyled>
      <ModuleNameTitle
        title={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {`${t(
                `Trackers_${user?.org_id}`,
                matchedTitlesMap['Trackers'] || 'Trackers'
              )} - ${t(
                `Sleep_${user?.org_id}`,
                matchedTitlesMap['Sleep'] || 'Sleep'
              )}`}
            </Grid>
            <Grid>
              <Stack direction={'row'} alignItems={'center'}>
                <FilterAltIcon
                  fontSize='small'
                  sx={{
                    mr: 0.5,
                    mb: 0.5,
                  }}
                />
                <Typography
                  variant='caption'
                  fontWeight={400}
                  display={{ xs: 'none', md: 'block' }}
                  color='var(--card-text-color)'
                >
                  {t('Select Date')} :&nbsp;
                </Typography>
                <DateRangePicker
                  value={moment(onChangeSelectedDate)}
                  views={['year', 'month', 'day']}
                  format='MMM D, YYYY'
                  disableFuture={true}
                  onChange={(value: any) => {
                    setOnChangeSelectedDate(
                      getDateFormat(value, DATE_FORMATE.YYYY_MM_DD)
                    );
                  }}
                  onAccept={(value: any) => {
                    setSelectedDate(
                      getDateFormat(value, DATE_FORMATE.YYYY_MM_DD)
                    );
                    fatchListData(
                      getDateFormat(value, DATE_FORMATE.YYYY_MM_DD)
                    );
                    router.push(
                      `/trackers/sleep?filterDate=${getDateFormat(
                        value,
                        DATE_FORMATE.YYYY_MM_DD
                      )}`
                    );
                  }}
                  open={startOpen}
                  onOpen={() => setStartOpen(true)}
                  onClose={() => setStartOpen(false)}
                  slotProps={{
                    textField: {
                      InputProps: {
                        sx: {
                          '&& span': {
                            backgroundColor: 'transparent', // Remove background color
                            '&::selection': {
                              background: 'transparent', // Hide text selection background
                              color: 'var(--theme-color)',
                            },
                          },
                        },
                      },
                      onClick: () => {
                        setStartOpen(true);
                      },
                      onKeyDown: (e: any) => {
                        e.preventDefault();
                      },
                    },
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
        }
      />
      <CardStyled>
        <TrackerLayout
          infoText={t(
            'TRACKER_SLEEP_PAGE_INFO',
            'Log your sleep duration in hours and minutes, view your sleep trends in the graphs, and review all past entries in the Activity History section'
          )}
          addForm={
            <Stack
              component={'form'}
              onSubmit={formik.handleSubmit}
              noValidate
              gap={{ xs: 1.5, md: 2 }}
              mt={{ xs: 2, md: 3 }}
              height={'350px'}
            >
              <SelectBox
                mb='0'
                formik={formik}
                name='hr'
                label='Hours'
                optionKey='type'
                disableClearable={true}
                size={14}
                required
                height={56}
                list={SLEEP_TIME_HR}
              />
              <SelectBox
                mb='0'
                formik={formik}
                name='min'
                label='Minutes'
                optionKey='type'
                disableClearable={true}
                size={14}
                height={56}
                required
                list={TIME_MIN}
              />
              <TextFieldStyled
                formik={formik}
                name='logDate'
                disableFuture={true}
                label='Date'
                type='date'
              />
              <Box sx={{ flexGrow: 1 }}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Add Log'
                  effect='progress'
                  width={57}
                  mr={10}
                />
                <Button
                  className='outline-primary'
                  onClick={handleCancel}
                  width={79}
                  text={'Clear'}
                />
              </Box>
            </Stack>
          }
          IncardTitle={'Sleep Tracking'}
          logGraph={
            <Stack
              sx={{
                '.recharts-tooltip-cursor': {
                  fill: 'var(--theme-color)',
                  opacity: 0.1,
                },
              }}
              height={'100%'}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <div
                onMouseLeave={() =>
                  setHighlightedItem({
                    seriesId: 'mySeries',
                    dataIndex: 1, // Index of "Completed" in the dataset
                  })
                }
              >
                <PieChart
                  ref={chartRef}
                  series={[
                    {
                      data: dataSet,
                      highlightScope: { fade: 'global', highlight: 'item' },
                      highlighted: {
                        color: 'var(--theme-color)',
                      },
                      faded: {
                        innerRadius: 30,
                        additionalRadius: -30,
                        color: 'gray',
                      },
                      arcLabel: (item) => {
                        const totalMinutes = item?.value * 60;
                        const hours = Math.floor(totalMinutes / 60);
                        const minutes = Math.round(totalMinutes % 60);
                        return `${hours} ${t('hr')} ${minutes} ${t('min')}`;
                      },
                      valueFormatter: (item: { value: number }) => {
                        const totalMinutes = item?.value * 60;
                        const hours = Math.floor(totalMinutes / 60);
                        const minutes = Math.round(totalMinutes % 60);
                        return `${hours} ${t('hr')} ${minutes} ${t('min')}`;
                      },
                      arcLabelMinAngle: 55,
                      arcLabelRadius: '50%',
                      id: 'mySeries',
                    },
                  ]}
                  height={350}
                  highlightedItem={{
                    seriesId: 'mySeries',
                    dataIndex: highlightedItem?.dataIndex,
                  }}
                  onHighlightChange={(event: any) => {
                    setHighlightedItem({
                      seriesId: event?.seriesId,
                      dataIndex: event?.dataIndex,
                    });
                  }}
                  margin={{
                    top: 5,
                    right: 0,
                    bottom: 10,
                    left: 0,
                  }}
                  slotProps={{
                    legend: {
                      sx: { display: 'none' }, // client demanded to hide legend (https://docs.google.com/document/d/1SLxQZBmu8DlWPmzfa0UkMcMlgVR8Y5pn/edit)
                      direction: 'horizontal',
                      position: {
                        vertical: 'bottom',
                        horizontal: 'center',
                      },
                    },
                  }}
                />
              </div>
            </Stack>
          }
          logTable={
            <Stack mt={{ xs: 2, md: 3 }}>
              <CustomTable
                minWidth='350px'
                pagination={false}
                col={['Date', 'Duration', 'Action']}
                maxHeight='310px'
                headerBackgroundColor='var(--header-background-color)'
                border='none'
              >
                {loading ? (
                  <TableRowsLoader
                    columnNum={3}
                    rowsNum={_size(sleepList) || 5}
                  />
                ) : _size(sleepList) === 0 ? (
                  <TableRow>
                    <TableCell
                      component='th'
                      scope='row'
                      colSpan={3}
                      align='center'
                    >
                      {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
                    </TableCell>
                  </TableRow>
                ) : (
                  _map(sleepList, (item: any, index: number) => (
                    <TableRow key={index}>
                      <TableCell>{item?.logDate}</TableCell>
                      <TableCell>
                        {item?.water} {t('hr')} {item?.amount} {t('min')}
                      </TableCell>
                      <TableCell>
                        <ActionButton
                          icon={<DeleteSvg />}
                          title='Delete'
                          onClick={() => handleDelete(item?.id)}
                        />
                        <ActionButton
                          icon={<EditSvg />}
                          title='Edit'
                          onClick={() => handleEdit(item)}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </CustomTable>
            </Stack>
          }
        />
      </CardStyled>
    </UserContainer>
  );
};

export default SleepModule;
