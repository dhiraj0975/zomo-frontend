// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';
import _includes from 'lodash/includes';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

const communicationTypeList = [
  { id: 1, title: 'Telephonic' },
  { id: 2, title: 'Onside' },
  { id: 3, title: 'Video' },
];

const userViewList = [
  { id: 0, title: 'Global' },
  { id: 1, title: 'Coordinator' },
];

const Filters = ({ filtersFlag, apply, reset, searchByList }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: searchByList[0],
    search: EMPTY_STRING,
    communicationType: communicationTypeList[0],
    userView: userViewList[0],
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    const getCommunicationType: any = searchParams.get('communicationType');
    const getUserView: any = searchParams.get('userView');
    formik.setFieldValue(
      'searchBy',
      _find(searchByList, { id: getSearchBy }) || searchByList[0]
    );
    formik.setFieldValue(
      'communicationType',
      _find(communicationTypeList, { id: parseInt(getCommunicationType) }) ||
        communicationTypeList[0]
    );
    formik.setFieldValue(
      'userView',
      _find(userViewList, { id: parseInt(getUserView) }) || userViewList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  const setSearchValue = (values: any) => {
    if (values?.searchBy?.id === searchByList[2]?.id) {
      return values?.communicationType?.id;
    } else if (values?.searchBy?.id === searchByList[3]?.id) {
      return values?.userView?.id;
    } else {
      return values.search || UNDEFINED;
    }
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by: values.searchBy?.id || UNDEFINED,
        search_str: setSearchValue(values),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/administration/coaches${`?searchBy=${
            values.searchBy?.id
          }&search=${encodeURIComponent(values.search)}&communicationType=${
            values.communicationType?.id || EMPTY_STRING
          }&userView=${values.userView?.id || EMPTY_STRING}`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/administration/coaches`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Stack
        direction='row'
        alignItems='center'
        flexWrap='wrap'
        gap={1.3}
        marginBottom={3.7}
      >
        <Box>
          <SelectBox
            list={searchByList}
            formik={formik}
            name='searchBy'
            placeHolder='-Select Search By-'
            optionKey='title'
            onChange={() => {
              formik.setFieldValue(
                'communicationType',
                communicationTypeList[0]
              );
              formik.setFieldValue('userView', userViewList[0]);
            }}
            width={195}
            disableClearable
          />
        </Box>
        {!_includes(
          [searchByList[2]?.id, searchByList[3]?.id],
          formik?.values?.searchBy?.id
        ) && (
          <Box>
            <Input
              formik={formik}
              type='text'
              name='search'
              placeHolder='Search'
              width={235}
            />
          </Box>
        )}
        {formik?.values?.searchBy?.id === searchByList[2]?.id && (
          <Box>
            <SelectBox
              list={communicationTypeList}
              formik={formik}
              name='communicationType'
              placeHolder='-Select Communication Type-'
              optionKey='title'
              width={195}
              disableClearable
            />
          </Box>
        )}
        {formik?.values?.searchBy?.id === searchByList[3]?.id && (
          <Box>
            <SelectBox
              list={userViewList}
              formik={formik}
              name='userView'
              placeHolder='-Select User View-'
              optionKey='title'
              width={195}
              disableClearable
            />
          </Box>
        )}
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
                router.push(`/administration/coaches`);
              }
            }}
          />
        </Box>
      </Stack>
    </Form>
  );
};

export default Filters;
