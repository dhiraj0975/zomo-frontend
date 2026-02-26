// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _includes from 'lodash/includes';
import _noop from 'lodash/noop';
import _filter from 'lodash/filter';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import { Form, TableFilterStyled } from '@/styles/common';

// Utils
import { useErrorToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { REPORT_TYPE } from '@/components/Report/mockData';

const searchByList = [
  { id: 'department', title: 'Department' },
  { id: 'employee_id', title: 'Employee ID' },
  { id: 'name', title: 'Name' },
];

const Filters = ({
  downloadLoading,
  reportId,
  filtersFlag,
  apply,
  reset,
  resetTableFilters,
  setResetTableFilters,
  challengeDetails,
  downloadReport,
}: any) => {
  const errorToast = useErrorToast('error');

  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [initialValues] = useState<any>({
    searchBy: searchByList[0],
    search: EMPTY_STRING,
  });

  useEffect(() => {
    if (resetTableFilters) {
      formik.resetForm();
      setResetTableFilters(false);
    }
  }, [resetTableFilters]);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by: values?.searchBy?.id || UNDEFINED,
        search_str: values?.search || UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
      } else if (filtersFlag) {
        apply(NULL);
      } else {
        errorToast('Please enter search value..');
      }
    },
  });

  const buttonName: Record<number, string> = {
    [REPORT_TYPE.HRA_RESET]: 'Reset HRA',
    [REPORT_TYPE.INCENTIVE]: 'Report Request',
  };

  const filteredList = [
    ...searchByList,
    ...(challengeDetails?.is_team === 1
      ? [{ id: 'team', title: 'Team Name' }]
      : []),
  ];

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={() => {
          setDeleteConfirmationModal(!deleteConfirmationModal);
          downloadReport({
            reset: 1,
          });
        }}
        setRecordId={_noop}
        modalTitle='Are you sure?'
        customTitle='You are about to Reset HRA for the selected Organization /
            Department / Location. Click OK to continue or Click Cancel.'
      />
      <Grid
        container
        alignItems='center'
        spacing={2}
        marginTop={4}
        marginBottom={3.75}
        id='download-report-section'
      >
        <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
          {!_includes(
            [REPORT_TYPE.ANNUAL_COHORT, REPORT_TYPE.HCP_INDIVIDUAL],
            reportId
          ) && (
            <Form onSubmit={formik.handleSubmit} noValidate>
              <Stack
                direction='row'
                alignItems='center'
                flexWrap='wrap'
                gap={1.3}
              >
                {_includes([3], reportId) && (
                  <Box>
                    <SelectBox
                      list={filteredList}
                      formik={formik}
                      name='searchBy'
                      placeHolder='-Select Search By-'
                      optionKey='name'
                      width={150}
                      disableClearable
                    />
                  </Box>
                )}
                <Box>
                  <Input
                    formik={formik}
                    type='text'
                    placeHolder='Search'
                    name='search'
                    width={235}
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
                      formik.resetForm();
                      if (filtersFlag) {
                        reset();
                      }
                    }}
                  />
                </Box>
              </Stack>
            </Form>
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 3, lg: 3 }} sx={TableFilterStyled}>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text={buttonName[reportId] || 'Download Report'}
            onClick={() => {
              if (reportId === REPORT_TYPE.HRA_RESET) {
                setDeleteConfirmationModal(!deleteConfirmationModal);
              } else {
                downloadReport({
                  search_str: formik?.values?.search || UNDEFINED,
                  result_type: 2,
                });
              }
            }}
            loading={downloadLoading}
            width={reportId === REPORT_TYPE.HRA_RESET ? 100 : 150}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
