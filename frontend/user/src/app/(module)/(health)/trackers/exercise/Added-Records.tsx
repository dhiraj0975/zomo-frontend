import React, { Fragment, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import { useSearchParams } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _orderBy from 'lodash/orderBy';
import Button from '@/components/Button';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import ModalStyled from '@/components/Modal';
import ActionButton from '@/components/Table/actionButton';
import ExercideEditPopup from './editPopup';
import ArrowCircleDownIcon from '@mui/icons-material/ArrowCircleDown';
import CustomTable from '@/components/Table';
import Tabs from '@/components/Tabs';
import {
  DATA_NOT_FOUND,
  SCREEN_SOLUTION,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { DeleteSvg, EditSvg } from '@/images/module';
import FormatTime from '@/components/FormateTime';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import {
  convertTrackerSourceLabel,
  getSingularPluralLabel,
  isInvalidNumber,
} from '@common/helpers/defaults';
import CardStyled from '@/components/Card';

const RecordTable = ({ data, sortOrder }: any) => {
  const sortedData = _orderBy(data, ['distance'], [sortOrder]);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  return (
    <div className='record-table-container'>
      <CustomTable
        col={['Date', 'Activity', 'Distance']}
        rowCount={5}
        pagination={false}
        padding='10px 16px'
        headerBackgroundColor='var(--module-card-back-color)'
        minHeight='295px'
        maxHeight='295px'
      >
        {loading ? (
          <TableRowsLoader columnNum={9} rowsNum={_size(sortedData) || 5} />
        ) : _size(sortedData) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={9} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(sortedData, (item: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{item?.collectionDate}</TableCell>
              <TableCell>{t(item?.activityName)}</TableCell>
              <TableCell>
                {item?.totalDistance?.toLocaleString('en-US')}{' '}
                {getSingularPluralLabel(
                  item?.totalDistance,
                  t('Miles'),
                  t('miles')
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </div>
  );
};

const AddedRecords = ({
  feedListData,
  refreshList,
  defaultDate,
  graphRecordStatData,
  pagenameListing,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(0);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const [recordData, setRecordData] = useState<any>([]);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteRowid, setDeleteRow] = useState<any>(null);
  const [loadMreBtnLoading, setLoadMreBtnLoading] = useState(false);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const W_day = getSingularPluralLabel(
    _size(graphRecordStatData.bestDay),
    t('Worst Days'),
    t('Worst Day')
  );
  const B_day = getSingularPluralLabel(
    _size(graphRecordStatData.worstDay),
    t('Best Days'),
    t('Best Day')
  );
  const lab_Tracker_Exercise_Record_Tab = [W_day, B_day];
  const mockTrackerActivityStatus = {
    sc: {
      s_walking: 1,
      s_running: 1,
      s_cycling: 1,
      s_swimming: 1,
    },
  };

  const deleteRecord = async (id: any) => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: id,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        refreshList(defaultDate);
        setDeleteOpen(false);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const transformedTabs = _map(lab_Tracker_Exercise_Record_Tab, (label) => ({
    label,
    icon: undefined,
  }));

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (
        !isInvalidNumber(tab) &&
        tab >= 0 &&
        tab < lab_Tracker_Exercise_Record_Tab.length
      ) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  useEffect(() => {
    setRecordData(
      activeTab !== 0
        ? graphRecordStatData.bestDay
        : graphRecordStatData.worstDay
    );
  }, [activeTab, graphRecordStatData]);

  const handleTabChange = (value: any) => {
    setActiveTab(value);
    setRecordData(
      value !== 0 ? graphRecordStatData?.bestDay : graphRecordStatData?.worstDay
    );
  };

  const editRecord = (item: any) => {
    setPopupData(item);
    setOpen(true);
  };

  const tabPanel = () => {
    const dataToShow =
      activeTab === 1
        ? graphRecordStatData?.bestDay
        : graphRecordStatData?.worstDay;
    const sortOrder = activeTab === 1 ? 'desc' : 'asc';

    return <RecordTable data={dataToShow} sortOrder={sortOrder} />;
  };

  const handleDeleteButton = (id: any) => {
    setDeleteRow(id);
    setDeleteOpen(true);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteOpen}
        toggle={() => setDeleteOpen(false)}
        deleteRecord={() => deleteRecord(deleteRowid)}
        content={'Are you sure you want to delete this record?'}
      />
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
          mainData={mockTrackerActivityStatus}
        />
      </ModalStyled>
      <CardStyled height='100%' mb='0'>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <CardStyled
              height={'100%'}
              mb={isMobile ? 24 : '0'}
              backgroundColor='var(--module-card-back-color)'
              boxShadow='none'
            >
              <Typography
                variant='h3'
                fontWeight={500}
                mb={1.75}
                color='var(--theme-color)'
              >
                {t('Activity History')}
              </Typography>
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
                maxHeight='370px'
                minWidth='800px'
                headerBackgroundColor='var(--module-card-back-color)'
              >
                {loading ? (
                  <TableRowsLoader
                    columnNum={8}
                    rowsNum={_size(feedListData) || 5}
                  />
                ) : _size(feedListData) === 0 ? (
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
                  _map(feedListData, (item, index) => (
                    <TableRow key={index}>
                      <TableCell width={'30%'}>
                        {item?.collectionDate}
                      </TableCell>
                      <TableCell width={'20%'}>
                        {t(item?.activityName)}
                      </TableCell>
                      <TableCell width={'20%'}>
                        {t(convertTrackerSourceLabel(item?.appName))}
                      </TableCell>
                      <TableCell>
                        {item?.steps.toLocaleString() || EMPTY_FIELD}
                      </TableCell>
                      <TableCell>{item?.distance}</TableCell>
                      <TableCell>
                        <FormatTime milliseconds={item?.duration} />
                      </TableCell>
                      <TableCell>{item?.calories.toLocaleString()}</TableCell>
                      <TableCell>
                        {item?.logType === 'Manual' ? (
                          <Stack direction='row' spacing={1}>
                            <ActionButton
                              icon={<DeleteSvg />}
                              title='Delete'
                              onClick={() => handleDeleteButton(item?.acId)}
                            />
                            <ActionButton
                              icon={<EditSvg />}
                              title='View'
                              mr='0'
                              onClick={() => editRecord(item)}
                            />
                          </Stack>
                        ) : (
                          EMPTY_FIELD
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
                {_size(feedListData) === 0 ||
                pagenameListing?.pages === pagenameListing?.page ? null : (
                  <TableRow>
                    <TableCell
                      component='th'
                      scope='row'
                      colSpan={8}
                      align='right'
                    >
                      <Button
                        width={'auto'}
                        className='outline-primary'
                        text={t('Load more')}
                        startIcon={<ArrowCircleDownIcon />}
                        padding={'6px 15px'}
                        radius={6}
                        loading={loading}
                        onClick={() => {
                          setLoadMreBtnLoading(true);
                          refreshList(defaultDate, pagenameListing?.page + 1);
                        }}
                      />
                    </TableCell>
                  </TableRow>
                )}
              </CustomTable>
            </CardStyled>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <CardStyled
              mb={isMobile ? 24 : '0'}
              backgroundColor='var(--module-card-back-color)'
              boxShadow='none'
            >
              {' '}
              <Typography
                variant='h3'
                fontWeight={500}
                mb={1.75}
                color='var(--theme-color)'
              >
                {t('Records')}
              </Typography>
              <Box
                sx={{
                  backgroundColor: 'var(--action-background-color)',
                  borderRadius: '12px',
                  padding: '4px',
                  marginBottom: '14px',
                }}
              >
                <Tabs
                  list={transformedTabs}
                  activeTab={activeTab}
                  alignItems='center'
                  orientation='horizontal'
                  Justifycontent='center'
                  Width={'50%'}
                  backgroundColor='var(--card-background-color)'
                  handleTabChange={handleTabChange}
                  borderRadius='12px'
                  minheight={54}
                  mb='0px'
                  mt='0px'
                  hoverEffect={false}
                />
              </Box>
              {tabPanel()}
            </CardStyled>
          </Grid>
        </Grid>
      </CardStyled>
    </Fragment>
  );
};

export default AddedRecords;
