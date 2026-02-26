// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _find from 'lodash/find';
import _join from 'lodash/join';
import _size from 'lodash/size';
import _noop from 'lodash/noop';
import _includes from 'lodash/includes';

// Common Components
import DatePicker from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form, FilterSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

// API
import { useApiQueries } from '@/api';

const assessmentSearchByList = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'Id' },
  { id: 'title', name: 'Title' },
  { id: 'name', name: 'Name' },
  { id: 'reward_name', name: 'Activities' },
  { id: 'activity_date', title: 'Activity Completion Date' },
  { id: 'added_date', title: 'Submitted Date' },
];

const assessmentStatusList = [
  { id: 'all', title: 'All' },
  { id: 0, title: 'Pending' },
  { id: 1, title: 'Approved' },
  { id: 2, title: 'Not Approved' },
];

const Filters = ({
  organizationId,
  filtersFlag,
  apply,
  reset,
  selected,
  handleClearAllClick,
  setLoading,
  refresh,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [initialValues] = useState<any>({
    searchBy: assessmentSearchByList[0],
    search: EMPTY_STRING,
    submittedDate: NULL,
    status: assessmentStatusList[0],
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'searchBy',
      _find(assessmentSearchByList, { id: getSearchBy }) ||
        assessmentSearchByList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue(
      'submittedDate',
      searchParams.get('submittedDate')
        ? moment(searchParams.get('submittedDate'))
        : NULL
    );
    formik.setFieldValue(
      'status',
      _find(assessmentStatusList, { id: parseInt(getStatus) }) ||
        assessmentStatusList[0]
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      handleClearAllClick();
      const isDateSearchBy: any = _includes(
        ['activity_date', 'added_date'],
        values.searchBy?.id
      );
      const setFilters: object = {
        filter_by:
          values.searchBy?.id !== 'all' ? values.searchBy?.id : UNDEFINED,
        search_str: !isDateSearchBy ? values.search || UNDEFINED : UNDEFINED,
        submitted_date: isDateSearchBy
          ? passDateFormatInRequest(values.submittedDate)
          : UNDEFINED,
        status: values.status?.id !== 'all' ? values.status?.id : UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty || isDateSearchBy) {
        apply(setFilters);
        router.push(
          `/data-management/global-data-manager-assignments/${organizationId}/users${`?searchBy=${
            values.searchBy?.id !== 'all' ? values.searchBy?.id : EMPTY_STRING
          }&search=${encodeURIComponent(values.search)}&submittedDate=${
            values.submittedDate
              ? passDateFormatInRequest(values.submittedDate)
              : EMPTY_STRING
          }&status=${
            values.status?.id !== 'all' ? values.status?.id : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(
          `/data-management/global-data-manager-assignments/${organizationId}/users`
        );
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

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
        return refresh();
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
        <Grid size={{ xs: 12, sm: 12, md: 10.5, lg: 10.5 }}>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Stack
              direction='row'
              alignItems='center'
              flexWrap='wrap'
              gap={1.3}
            >
              <Box>
                <SelectBox
                  list={assessmentSearchByList}
                  formik={formik}
                  name='searchBy'
                  placeHolder='-Select Search By-'
                  optionKey='name'
                  width={225}
                  disableClearable
                />
              </Box>
              {!_includes(
                ['activity_date', 'added_date'],
                formik?.values?.searchBy?.id
              ) ? (
                <Box>
                  <Input
                    formik={formik}
                    type='text'
                    placeHolder='Search'
                    name='search'
                    width={220}
                  />
                </Box>
              ) : (
                <Box>
                  <DatePicker
                    formik={formik}
                    placeHolder='Submitted Date'
                    name='submittedDate'
                    width={180}
                    disableFuture
                  />
                </Box>
              )}
              <Box>
                <SelectBox
                  list={assessmentStatusList}
                  formik={formik}
                  name='status'
                  optionKey='title'
                  width={140}
                  disableClearable
                />
              </Box>
              <Box>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Filter'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  width={75}
                />
              </Box>
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Reset'
                  backgroundColor='var(--color-button-background-secondary)'
                  textColor='var(--color-button-text-secondary)'
                  borderColor='var(--color-button-background-secondary)'
                  width={79}
                  onClick={() => {
                    handleClearAllClick();
                    formik.resetForm();
                    if (filtersFlag) {
                      reset();
                      router.push(
                        `/data-management/global-data-manager-assignments/${organizationId}/users`
                      );
                    }
                  }}
                />
              </Box>
            </Stack>
          </Form>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 1.5, lg: 1.5 }}
          sx={FilterSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Approve'
            loading={buttonLoading}
            onClick={() => setChangeStatusModal(!changeStatusModal)}
            disabled={_size(selected) === 0}
            width={100}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
