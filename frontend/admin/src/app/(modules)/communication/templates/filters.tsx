'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form, FilterSectionStyled } from '@/styles/common';

// Utils
import { useErrorToast } from '@/utils/serverError';
import {
  statusList,
  visibilitySearchByList,
  templatesTypeList,
} from '@common/mocks/defaults';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

const Filters = ({
  filtersFlag,
  apply,
  reset,
  setCreateTemplateModal,
}: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
    status: statusList[0],
    type: visibilitySearchByList[0],
    templateType: templatesTypeList[0],
  });

  useEffect(() => {
    const getStatus: any = searchParams.get('status');
    const getType: any = searchParams.get('type');
    const getTemplateType: any = searchParams.get('templateType');
    formik.setFieldValue(
      'status',
      _find(statusList, { id: parseInt(getStatus) }) || statusList[0]
    );
    formik.setFieldValue(
      'type',
      _find(visibilitySearchByList, { id: parseInt(getType) }) ||
        visibilitySearchByList[0]
    );
    formik.setFieldValue(
      'templateType',
      _find(templatesTypeList, { id: parseInt(getTemplateType) }) ||
        templatesTypeList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_str: values.search || UNDEFINED,
        status: values.status?.id !== 2 ? values.status?.id : UNDEFINED,
        type: values.type?.id !== 'all' ? values.type?.id : UNDEFINED,
        template_type:
          values.templateType?.id !== 0 ? values.templateType?.id : UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        if (!values.search) return errorToast('Please enter search value.');
        apply(setFilters);
        router.push(
          `/communication/templates${`?search=${encodeURIComponent(
            values.search
          )}&status=${
            values.status?.id !== 2 ? values.status?.id : EMPTY_STRING
          }&type=${
            values.type?.id !== 'all' ? values.type?.id : EMPTY_STRING
          }&templateType=${
            values.templateType?.id !== 0
              ? values.templateType?.id
              : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/communication/templates`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 10.5, lg: 10.5 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <Input
                formik={formik}
                type='text'
                placeHolder='Search'
                name='search'
                width={172}
              />
            </Box>
            <Box>
              <SelectBox
                list={statusList}
                formik={formik}
                name='status'
                placeHolder='-Select Status-'
                optionKey='name'
                width={172}
                disableClearable
              />
            </Box>
            <Box>
              <SelectBox
                list={visibilitySearchByList}
                formik={formik}
                name='type'
                placeHolder='-Select Type-'
                optionKey='name'
                width={172}
                disableClearable
              />
            </Box>
            <Box>
              <SelectBox
                list={templatesTypeList}
                formik={formik}
                name='templateType'
                placeHolder='-Select Template Type-'
                optionKey='name'
                width={172}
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
                    router.push(`/communication/templates`);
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
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Create Template'
          onClick={setCreateTemplateModal}
          width={145}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
