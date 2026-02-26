'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';
import AddGlobalAgreementModal from './addGlobalAgreementModal';

// Utils
import {
  SCREEN_SOLUTION,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { organizationSearchByList } from '@common/mocks/organizations';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

const orgStatusList = [
  { id: 'all', title: 'All' },
  { id: 0, title: 'Live' },
  { id: 1, title: 'Testing' },
];

const Filters = ({ hideGlobalButtons, filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const isDesktop = useMediaQuery(SCREEN_SOLUTION.DESKTOP);

  const [addGlobalAgreementModal, setAddGlobalAgreementModal] = useState(false);
  const [initialValues] = useState<any>({
    searchBy: organizationSearchByList[1],
    search: EMPTY_STRING,
    status: orgStatusList[1],
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'searchBy',
      _find(organizationSearchByList, { id: getSearchBy }) ||
        organizationSearchByList[1]
    );
    formik.setFieldValue(
      'status',
      _find(orgStatusList, { id: parseInt(getStatus) }) || orgStatusList[1]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by: values.searchBy?.id || UNDEFINED,
        search_str: values.search || UNDEFINED,
        is_testing: values.status?.id,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/organizations${`?searchBy=${
            values.searchBy?.id
          }&search=${encodeURIComponent(values.search)}&status=${
            values.status?.id
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/organizations`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Box>
      {addGlobalAgreementModal && (
        <AddGlobalAgreementModal
          openModal={addGlobalAgreementModal}
          toggle={() => setAddGlobalAgreementModal(!addGlobalAgreementModal)}
        />
      )}
      <Grid container spacing={2} marginBottom={2}>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 10,
            lg: 10,
          }}
        >
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Stack
              direction='row'
              alignItems='center'
              flexWrap='wrap'
              gap={1.3}
            >
              <Box>
                <SelectBox
                  list={organizationSearchByList}
                  formik={formik}
                  name='searchBy'
                  placeHolder='-Select Search By-'
                  optionKey='name'
                  width={190}
                  disableClearable
                />
              </Box>
              <Box>
                <Input
                  formik={formik}
                  type='text'
                  placeHolder='Search'
                  name='search'
                  width={isDesktop ? 180 : 235}
                />
              </Box>
              <Box>
                <SelectBox
                  list={orgStatusList}
                  formik={formik}
                  name='status'
                  placeHolder='-Select Status-'
                  optionKey='name'
                  width={120}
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
                    formik.resetForm();
                    if (filtersFlag) {
                      reset();
                      router.push(`/organizations`);
                    }
                  }}
                />
              </Box>
            </Stack>
          </Form>
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 2,
            lg: 2,
          }}
          gap={1.3}
          sx={TableFilterStyled}
          flexWrap='wrap'
        >
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Add Organization'
            onClick={() => router.push('/organizations/add')}
            width={150}
          />
        </Grid>
      </Grid>
      {!hideGlobalButtons && (
        <Box
          display='flex'
          flexDirection={{ xs: 'column', sm: 'row' }}
          gap={1.3}
          marginBottom={3.7}
        >
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Global Agreement'
            onClick={() => setAddGlobalAgreementModal(!addGlobalAgreementModal)}
            width={150}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Global Document'
            onClick={() => router.push('/organizations/0/documents')}
            width={150}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Global Banned Words'
            onClick={() => router.push('/organizations/0/banned-words')}
            width={175}
          />
        </Box>
      )}
    </Box>
  );
};

export default Filters;
