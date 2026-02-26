'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Common Components
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import Button from '@/components/Button';
import LoadingScreen from '@/components/Loader';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { userTabSetting } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { userCheckList } from '@common/mocks/users';
import {
  setDefaultCheckList,
  getCheckListValues,
} from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const TabSettings = () => {
  const params = useParams<{
    userId: string;
  }>();
  const userId = params?.userId ? parseInt(params?.userId) : NULL;

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Users', userTabSetting);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState({
    checkList: userCheckList?.userList?.tabSettings,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/user/tab-settings/get-one', {
        user_id: userId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'checkList',
          setDefaultCheckList(formik?.values?.checkList, response?.data?.data)
        );
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    setDefaultValue();
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/user/tab-settings/update',
          {
            user_id: userId,
            ...getCheckListValues(values?.checkList),
          },
          'put'
        );
        if (response?.data?.success) {
          successToast('Tab settings has been reset successfully.');
          return router.push(
            `/users/users-list${tableFilter?.users || EMPTY_STRING}`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Tab Settings' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Tab Settings</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Save'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/users/users-list${tableFilter?.users || EMPTY_STRING}`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ xs: '100%', lg: '70%', xl: '70%' }}>
          <CheckBoxGroupButtons
            list={formik?.values?.checkList}
            onClick={(newList: any) =>
              formik.setFieldValue('checkList', newList)
            }
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  TabSettings,
  modulesAccess?.users?.usersList?.tabSettings
);
