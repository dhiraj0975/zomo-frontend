import { Fragment } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _maxBy from 'lodash/maxBy';
import CardStyled from '@/components/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import { useFormik } from 'formik';
import ControlledAccordions from '@/components/Accordion';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import React from 'react';
import FootballChallengeGraph from './FootballChallengeGraph';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import NoDataLineChart from '@/components/Charts/NoDataLineChart';
// Material-UI Components
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import CustomTable from '@/components/Table';
import FormatTime from '@/components/FormateTime';
import IconButtonStyled from '@/components/IconButton';
import ModalStyled from '@/components/Modal';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { convertTrackerSourceLabel } from '@common/helpers/defaults';

// Images
import { DeleteSvg, EditSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import ActionButton from '@/components/Table/actionButton';
import ExercideEditPopup from '@/app/(module)/(health)/trackers/exercise/editPopup';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';

const FootballChallengeLogHistory = ({ data, refreshList, listData }: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [recordId, setRecordId] = useState();
  const [slicedData, setSlicedData] = useState([]);
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const currentWeek =
    _find(data?.data?.stepweeks, (item: any) => item?.days_week === 1)
      ?.week_no || 1;

  const getWeekSteps: any = (weekNo: number) => {
    const week = data?.data?.stepweeks?.[weekNo - 1];
    return _map(week?.weekData, (day: any) => ({
      day: day?.day_name,
      steps: day?.dailyrealsteps || 0,
      added_date: day?.date,
    }));
  };

  const formik = useFormik({
    initialValues: {
      category: { week: `${t('Week')} ${currentWeek}` },
    },
    onSubmit: (values) => {
      // Handle form submission
    },
  });

  const handleWeekChange = (e: any) => {
    const weekNo = e?.id;
    if (weekNo) {
      setSlicedData(getWeekSteps(weekNo));
    }
  };

  useEffect(() => {
    if (currentWeek) {
      setSlicedData(getWeekSteps(currentWeek));
    }
  }, [data]);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: recordId,
          user_id: user?.id,
          schedule_id: data?.sc?.id,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        refreshList();
        setDeleteConfirmationModal(!deleteConfirmationModal);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  const editRecord = (item: any) => {
    setPopupData(item);
    setOpen(true);
  };
  const deletePopup = (item: any) => {
    setRecordId(item);
    setDeleteConfirmationModal(!deleteConfirmationModal);
  };

  return (
    <Fragment>
      <Grid container spacing={3} mt={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CardStyled
            height='100%'
            mb='0px'
            p='1.25rem'
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
          >
            {_isEmpty(data?.data?.stepweeks) ? (
              <Stack
                direction='column'
                justifyContent='space-between'
                alignItems='left'
                mb={2}
                height={'100%'}
              >
                <Box>
                  <Typography variant='h3' fontWeight={500}>
                    {''}
                  </Typography>
                </Box>
                <NoDataLineChart />
              </Stack>
            ) : (
              <Fragment>
                <Stack
                  direction='row'
                  justifyContent='space-between'
                  alignItems='center'
                  mb={2}
                >
                  <Typography variant='h3' fontWeight={500}>
                    {' '}
                  </Typography>

                  <SelectBox
                    list={_map(data?.data?.stepweeks, (item: any) => ({
                      week: `${t('Week')} ${item?.week_no}`,
                      id: item?.week_no,
                    }))}
                    disableSearchable
                    height='35'
                    width='105px'
                    name='category'
                    placeHolder='Weeks'
                    optionKey='week'
                    valueKey={formik.values.category}
                    formik={formik}
                    disableClearable
                    mb='0'
                    basePadding='3px 4px'
                    borderColor='var(--transparent)'
                    onChange={(e: any) => {
                      handleWeekChange(e);
                    }}
                  />
                </Stack>
                <FootballChallengeGraph
                  graphData={slicedData}
                  type='Steps'
                  unit='Steps'
                  formik={formik}
                  graphHeight={290}
                />
              </Fragment>
            )}
          </CardStyled>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <CardStyled
            mb='0px'
            height='100%'
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
            p='0px'
          >
            <CustomTable
              col={[
                'Date',
                'Activity',
                'Source',
                'Steps',
                'Miles',
                'Duration',
                'Calories',
                'Action',
              ]}
              rowCount={5}
              pagination={false}
              padding='16px 16px'
              maxHeight='400px'
              minHeight='400px'
              border='none'
              minWidth='1000px'
              headerBackgroundColor='var(--dashboard-plan-card)'
            >
              {loading ? (
                <TableRowsLoader columnNum={8} rowsNum={_size(listData) || 5} />
              ) : _size(listData) === 0 ? (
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
                _map(listData, (item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item?.collectionDate}</TableCell>
                    <TableCell>{t(item?.activityName)}</TableCell>
                    <TableCell>
                      {t(convertTrackerSourceLabel(item?.appName))}
                    </TableCell>
                    <TableCell>{item?.steps}</TableCell>
                    <TableCell>{item?.distance}</TableCell>
                    <TableCell>
                      <FormatTime milliseconds={item?.duration} />
                    </TableCell>
                    <TableCell>{item?.calories?.toLocaleString()}</TableCell>
                    <TableCell>
                      {item?.logType === 'Manual' ? (
                        <Fragment>
                          <ActionButton
                            disabled={fieldDisable}
                            icon={<DeleteSvg />}
                            title='Delete'
                            onClick={() => deletePopup(item?.acId)}
                          />
                          <ActionButton
                            disabled={fieldDisable}
                            icon={<EditSvg />}
                            title='Edit'
                            onClick={() => editRecord(item)}
                          />
                        </Fragment>
                      ) : (
                        EMPTY_FIELD
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </CustomTable>
          </CardStyled>
        </Grid>
      </Grid>
      <ModalStyled
        title={popupData.activityName}
        open={open}
        width={800}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <ExercideEditPopup
          data={popupData}
          onClose={() => setOpen(false)}
          refreshList={refreshList}
          mainData={data}
        />
      </ModalStyled>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={handleDelete}
        setRecordId={setRecordId}
        content={t('Are you sure you want to delete this record?')}
        title='Delete Confirmation'
      />
    </Fragment>
  );
};

export default FootballChallengeLogHistory;
