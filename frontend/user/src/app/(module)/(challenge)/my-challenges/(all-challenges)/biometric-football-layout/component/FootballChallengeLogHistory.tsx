// Libraries
import { Fragment } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _round from 'lodash/round';

// Material-UI Components
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import ActionButton from '@/components/Table/actionButton';

import { useState } from 'react';
import Stack from '@mui/material/Stack';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Common Components
import CardStyled from '@/components/Card';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import AreaChart from '@/components/Charts/AreaChart';

// Images
import { DeleteSvg } from '@/images/module';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { DATA_NOT_FOUND } from '@common/constants/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const FootballChallengeLogHistory = ({
  listData,
  data,
  user,
  fetchTableData,
  refreshChallengeData,
  listLoading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [recordId, setRecordId] = useState('');
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const deleteRecord = async () => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery('challenge/bio-weight/delete', {
        id: recordId,
        user_id: user?.id,
        schedule_id: data?.sc?.id,
      });
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        fetchTableData();
        refreshChallengeData();
        setDeleteConfirmationModal(!deleteConfirmationModal);
      } else {
        errotToast(deleteResponse?.data?.message);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const deletePopup = (item: any) => {
    setRecordId(item?.id);
    setDeleteConfirmationModal(!deleteConfirmationModal);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        content={t('Are you sure you want to delete this record?')}
        title='Delete Confirmation'
        loading={loading}
      />
      <Grid container spacing={3} mt={3.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CardStyled
            height='100%'
            mb='0px'
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
          >
            <AreaChart listData={listData} unit={'lbs'} />
          </CardStyled>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <CardStyled
            height='195px'
            overflow='auto'
            p='0px'
            mb={18}
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
          >
            <CustomTable
              col={['Date', 'Weight', 'Action']}
              rowCount={5}
              pagination={false}
              padding='8px 16px'
              maxHeight='195px'
              minWidth='195px'
              headerBackgroundColor='var(--dashboard-plan-card)'
              border='none'
            >
              {loading || listLoading ? (
                <TableRowsLoader columnNum={3} rowsNum={_size(listData) || 5} />
              ) : _size(listData) === 0 ? (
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
                _map(listData, (item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item?.added_date}</TableCell>
                    <TableCell>{item?.weight}</TableCell>
                    <TableCell>
                      <Stack direction={'row'}>
                        <ActionButton
                          disabled={fieldDisable}
                          icon={<DeleteSvg />}
                          title='Delete'
                          onClick={() => {
                            deletePopup(item);
                          }}
                        />
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </CustomTable>
          </CardStyled>
          <CardStyled
            p='16px'
            height='165px'
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
            mb='0'
          >
            <Typography
              variant='body2'
              fontWeight={500}
              color='var(--theme-color)'
            >
              {t('My Progress')}
            </Typography>
            <Grid container spacing='14px' mt={1.75}>
              <Grid size={{ xs: 8 }}>
                <Typography
                  fontWeight={500}
                  color={'var(--body-text-color)'}
                  mt={'7px'}
                >
                  {getSingularPluralLabel(
                    _round(data?.data?.mypoundlost || 0, 2),
                    t('My Pounds Lost'),
                    t('My Pound Lost')
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Typography
                  variant='h2'
                  fontWeight={600}
                  color={'var(--primary-button-background-color)'}
                >
                  {_round(data?.data?.mypoundlost, 2) || 0}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Divider
                  sx={{
                    borderColor: 'var(--body-text-color)',
                  }}
                />
              </Grid>
              <Grid size={{ xs: 8 }}>
                <Typography fontWeight={500} color={'var(--body-text-color)'}>
                  {/* {t('My Yards Contributed')} */}
                  {getSingularPluralLabel(
                    _round(
                      (data?.data?.mypoundlost || 0) * (data?.sc?.yard || 0),
                      2
                    ),
                    t('My Yards Contributed'),
                    t('My Yard Contributed')
                  )}
                </Typography>
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Typography
                  variant='h2'
                  fontWeight={600}
                  color={'var(--primary-button-background-color)'}
                >
                  {_round(data?.data?.mypoundlost * data?.sc?.yard, 2) || 0}
                </Typography>
              </Grid>
            </Grid>
          </CardStyled>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default FootballChallengeLogHistory;
