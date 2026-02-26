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
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { statusList } from '@common/mocks/defaults';
import { userSearchByList } from '@common/mocks/users';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setRolesList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();

  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const dispatch = useDispatch();
  const { isLoading, rolesList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [initialValues] = useState<any>({
    role: { id: 0, title: 'All' },
    searchBy: userSearchByList[0],
    search: EMPTY_STRING,
    status: statusList[0],
  });

  const getRoles = async () => {
    let roles = rolesList;
    if (_size(rolesList) === 0)
      roles = await dispatch(setRolesList(getListQuery));
    const getRole: any = searchParams.get('role');
    formik.setFieldValue(
      'role',
      _find(roles, { id: parseInt(getRole) }) || {
        id: 0,
        title: 'All',
      }
    );
  };

  useEffect(() => {
    getRoles();
    const getSearchBy: any = searchParams.get('searchBy');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'searchBy',
      _find(userSearchByList, { id: getSearchBy }) || userSearchByList[0]
    );
    formik.setFieldValue(
      'status',
      _find(statusList, { id: parseInt(getStatus) }) || statusList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        role_id: values.role?.id !== 0 ? values.role?.id : UNDEFINED,
        filter_by: values.searchBy?.id || UNDEFINED,
        search_str: values.search || UNDEFINED,
        status: values.status?.id !== 2 ? values.status?.id : UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        if (!values.role?.id && !values.search && values.status?.id === 2)
          return errorToast('Please enter search value.');
        apply(setFilters);
        router.push(
          `/users/users-list${`?role=${
            values.role?.id !== 0 ? values.role?.id : EMPTY_STRING
          }&searchBy=${values.searchBy?.id}&search=${encodeURIComponent(
            values.search
          )}&status=${
            values.status?.id !== 2 ? values.status?.id : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/users/users-list`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  const setAllRoleFields = () => {
    return [{ id: 0, title: 'All' }, ...rolesList];
  };

  return (
    <Grid container alignItems='flex-start' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 10.5, lg: 10.5 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <SelectBox
                list={setAllRoleFields()}
                formik={formik}
                name='role'
                placeHolder='-Select Role-'
                optionKey='title'
                loading={isLoading === 'roles'}
                width={200}
                disableClearable
              />
            </Box>
            <Box>
              <SelectBox
                list={userSearchByList}
                formik={formik}
                name='searchBy'
                placeHolder='-Select Search By-'
                optionKey='name'
                width={200}
                disableClearable
              />
            </Box>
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
              <SelectBox
                list={statusList}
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
                    router.push(`/users/users-list`);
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
          text='Add User'
          onClick={() => router.push('/users/users-list/add')}
          width={100}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
