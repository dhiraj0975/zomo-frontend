// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _join from 'lodash/join';
import _size from 'lodash/size';
import _noop from 'lodash/noop';

// Common Components
import SelectBox from '@/components/SelectBox';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { TableFilterStyled } from '@/styles/common';

// Utils
import { getYearsList } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const Filters = ({
  selected,
  handleClearAllClick,
  setLoading,
  refresh,
}: any) => {
  const { addUpdateQuery } = useApiQueries();

  const router = useRouter();
  const searchParams: any = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState<any>({
    id: moment().year(),
    title: `${moment().year()}`,
  });

  useEffect(() => {
    setSelectedYear({
      id: searchParams.get('year')
        ? parseInt(searchParams.get('year'))
        : moment().year(),
      title: `${searchParams.get('year') || moment().year()}`,
    });
  }, []);

  const updateStatus = async () => {
    setLoading(true);
    setButtonLoading(true);
    setChangeStatusModal(!changeStatusModal);
    try {
      const response: any = await addUpdateQuery(
        '/activitytracker/submit-forms/multiple-approve',
        {
          id: _join(selected, ','),
        }
      );
      if (response?.data?.success) {
        successToast('Form has been approved successfully.');
        handleClearAllClick();
        setButtonLoading(false);
        return refresh(selectedYear?.id);
      }
      handleClearAllClick();
      setLoading(false);
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={updateStatus}
        setRecordId={_noop}
        title={_size(selected) > 1 ? 'forms' : 'form'}
      />
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Review</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={TableFilterStyled}>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <SelectBox
                list={getYearsList()}
                name='selectedYear'
                value={selectedYear}
                onChange={(value: any) => {
                  handleClearAllClick();
                  setSelectedYear(value);
                  refresh(value?.id);
                  router.push(
                    `/global-data-manager-dashboard${`?year=${value?.id}`}`
                  );
                }}
                placeHolder='-Select Year-'
                optionKey='title'
                width={110}
                disableClearable
              />
            </Box>
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Approve'
                loading={buttonLoading}
                onClick={() => setChangeStatusModal(!changeStatusModal)}
                disabled={_size(selected) === 0}
                width={100}
              />
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
