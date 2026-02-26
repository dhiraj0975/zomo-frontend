'use client';

import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import Button from '@/components/Button';
import _map from 'lodash/map';
import _reduce from 'lodash/reduce';
import _isEmpty from 'lodash/isEmpty';
import PageContainer from '@/components/Container/pageContainer';
import Typography from '@mui/material/Typography';
import CustomizedSwitch from '@/components/Switch/Switch';
import ActionButton from '@/components/Table/actionButton';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { useFormik } from 'formik';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { BUTTON_TYPE, EMPTY_ARRAY } from '@common/constants/defaults';
import { useRouter } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import {
  AddUpdateDashboardWidgetSettings,
  getDashboardWidgetSettings,
} from '@/redux/actions/oragnizationActions/themeSettings';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { dispatch, useSelector } from '@/redux/store';
import { useTranslation } from '@/contexts/LangContext';
import WithRole from '@/utils/withRole';
import SortableCard, { SortableItem } from '@/components/Sortable';
import { setDashboardWidgetSettings } from '@/redux/slices/organizationSlices/themeSettingsSlice';
import Skeleton from '@mui/material/Skeleton';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Loading = () => {
  return (
    <Fragment>
      {_map(new Array(6), (row) => (
        <Skeleton
          key={row}
          variant='rectangular'
          sx={{
            width: '100%',
            height: '80px',
            borderRadius: '8px',
          }}
        />
      ))}
      <Stack direction={'row'} gap={'14px'}>
        {_map(new Array(2), (row) => (
          <Skeleton
            key={row}
            variant='rectangular'
            sx={{
              width: '100px',
              height: '40px',
              borderRadius: '8px',
              marginRight: '10px',
            }}
          />
        ))}
      </Stack>
    </Fragment>
  );
};

const Dashboard_Widget_Settings = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { dashboardWidget } = useSelector((state) => state.themeSettings);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const formik = useFormik({
    initialValues: {
      widget: EMPTY_ARRAY,
    },
    onSubmit: (values) => {
      handleWidgetSettings(values);
    },
  });

  const handleWidgetSettings = async (values: any) => {
    const result = _reduce(
      values.widget,
      (acc: any, item) => {
        acc[item.name] = item.status; // Map 'name' to conditional 'status'
        return acc;
      },
      {}
    );
    const payload = {
      type: 'widget',
      org_id: user.org_id,
      enable_widget: JSON.stringify(result),
    };
    setLoading(true);
    const res = await AddUpdateDashboardWidgetSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      refreshData({ type: 'org' });
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleStatusChange = (row: any) => {
    const updatedItems = _map(formik.values.widget, (item: any) => {
      if (item.name === row.name) {
        return {
          ...item,
          status: row.status === '1' ? '0' : '1',
        };
      }
      return item;
    });
    formik.setFieldValue('widget', updatedItems);
  };

  const setDefaultValues = (data: any) => {
    formik.setFieldValue(
      'widget',
      _map(data, (status, name) => ({
        id: name,
        name,
        status,
      }))
    );
    setDataLoading(false);
  };

  useEffect(() => {
    if (_isEmpty(dashboardWidget)) refreshData({ type: 'org' });
    if (!_isEmpty(dashboardWidget)) setDefaultValues(dashboardWidget);
  }, [dashboardWidget]);

  const refreshData = async (payload: any) => {
    setDataLoading(true);
    const res = await getDashboardWidgetSettings(getListQuery, payload);
    if (res?.success === 1) {
      dispatch(setDashboardWidgetSettings(res?.data));
      setDefaultValues(dashboardWidget);
    } else {
      serverErrorToast(res);
    }
    setDataLoading(false);
  };

  const renderError = () => {
    return (
      <Typography
        fontWeight={500}
        color={'var(--error-text-color)'}
        textAlign={'center'}
      >
        {t('No widget found')}
      </Typography>
    );
  };

  return (
    <PageContainer
      moduleTitle='Themes'
      pageTitle='Dashboard Widget Settings'
      plugin={'Themes'}
    >
      <Stack component={'form'} onSubmit={formik.handleSubmit} gap={'14px'}>
        {dataLoading ? (
          <Loading />
        ) : _isEmpty(dashboardWidget) ? (
          renderError()
        ) : (
          <Fragment>
            <SortableCard
              setReordering={(data: any) =>
                formik.setFieldValue('widget', data)
              }
              list={formik.values.widget}
              bodyChildren={
                <Fragment>
                  {_map(formik.values.widget, (row: any, index: any) => (
                    <Fragment key={index}>
                      <SortableItem row={row}>
                        {({
                          listeners,
                          setNodeRef,
                          attributes,
                          style,
                        }: any) => (
                          <Stack
                            ref={setNodeRef}
                            {...attributes}
                            direction={'row'}
                            sx={{
                              ...style,
                              padding: '24px',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              backgroundColor:
                                'var(--module-card-back-color) !important',
                              color: 'var(--card-text-color) !important',
                              borderRadius: '8px !important',
                            }}
                          >
                            <Stack direction={'row'} gap={'24px'}>
                              <CustomizedSwitch
                                defaultChecked={
                                  row?.status === '1' ? true : false
                                }
                                onChange={() => {
                                  handleStatusChange(row);
                                }}
                              />
                              <Typography fontWeight={500}>
                                {row?.name}
                              </Typography>
                            </Stack>

                            <Stack {...listeners}>
                              <ActionButton
                                icon={<DragIndicatorIcon />}
                                mr='0px'
                                title='Arrange'
                                cursor='grab'
                              />
                            </Stack>
                          </Stack>
                        )}
                      </SortableItem>
                    </Fragment>
                  ))}
                </Fragment>
              }
            />
            <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={loading}
                formik={formik}
                effect='progress'
                minwidth={'fit-content'}
                padding={'6px 15px'}
                text={'Save'}
              />
              <Button
                className='outline-primary'
                text='Cancel'
                onClick={() => {
                  router.push(ORG_ROUTE.DASHBOARD);
                }}
              />
            </Stack>
          </Fragment>
        )}
      </Stack>
    </PageContainer>
  );
};

export default WithRole(
  Dashboard_Widget_Settings,
  modulesAccess.theme.dashboardWidgetSettings
);
