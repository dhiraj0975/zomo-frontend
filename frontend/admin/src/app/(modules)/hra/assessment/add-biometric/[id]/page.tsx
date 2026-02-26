'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import { StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import Biometric from '../../biometric';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { biometricAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { setDateFormat } from '@common/helpers/date';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const AddBiometric = () => {
  const params = useParams<{
    id: string;
  }>();
  const userId = params?.id ? parseInt(params?.id) : NULL;

  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Assessments', biometricAdd);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [reportDatesListLoading, setReportDatesListLoading] = useState(false);
  const [reportDatesList, setReportDatesList] = useState<any>(EMPTY_ARRAY);
  const [selectedDate, setSelectedDate] = useState<any>(NULL);

  const getDatesList = async () => {
    setReportDatesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-assessment/assessments/list',
        {
          user_id: userId,
        }
      );
      if (response?.data?.success) {
        setReportDatesListLoading(false);
        return setReportDatesList(
          _map(response?.data?.data, (list: any, index: number) => {
            return {
              id: index + 1,
              title: setDateFormat(list.date),
            };
          })
        );
      }
      setReportDatesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setReportDatesListLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    getDatesList();
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Assessments' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
          <Typography variant='h2'>HRA BIOMETRIC</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 2, lg: 2 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/hra/assessment${tableFilter?.hraAssessments || EMPTY_STRING}`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      {_size(reportDatesList) > 0 && (
        <Box>
          <SelectBox
            list={reportDatesList}
            name='reportDate'
            placeHolder='-Select Report Date-'
            label='Report Date:'
            value={selectedDate}
            onChange={(newValue: any) => setSelectedDate(newValue)}
            optionKey='title'
            loading={reportDatesListLoading}
            marginBottom={30}
            width={220}
          />
        </Box>
      )}
      <Biometric userId={userId} type={2} selectedDate={selectedDate} />
    </Box>
  );
};

export default withRole(
  AddBiometric,
  modulesAccess?.hra?.assessment?.addBiometric
);
