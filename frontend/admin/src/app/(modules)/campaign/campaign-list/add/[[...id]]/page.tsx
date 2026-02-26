'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _debounce from 'lodash/debounce';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import DatePicker from '@/components/DatePicker';
import TableContainer from '@/components/Table';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { campaignAdd } from '@/utils/breadcrumbList';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setCampaignsListRefetch } from '@/redux/slices/campaignSlice';

// API
import { useApiQueries } from '@/api';

const AddCampaign = () => {
  const params = useParams<{ id: string[] }>();
  const campaignId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  useBreadcrumb(
    'Campaign',
    campaignAdd(campaignId ? 'Edit Campaign' : 'Create Campaign')
  );
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [organizationsSelectLoading, setOrganizationsSelectLoading] = useState<
    string | boolean
  >(false);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [rewardsList, setRewardsList] = useState(EMPTY_ARRAY);
  const [clickedButton, setClickedButton] = useState(EMPTY_STRING);
  const [initialValues, setInitialValues] = useState<any>({
    organization: NULL,
    allDepartments: false,
    allLocations: false,
    locations: EMPTY_ARRAY,
    departments: EMPTY_ARRAY,
    campaignName: EMPTY_STRING,
    pointCountStartDate: NULL,
    pointCountEndDate: NULL,
    displayStartDate: NULL,
    displayEndDate: NULL,
    tabTitle: EMPTY_STRING,
    tabOrder: EMPTY_STRING,
  });

  const resetMultipleSelectBoxValues = () => {
    setLocationsList(EMPTY_ARRAY);
    setDepartmentsList(EMPTY_ARRAY);
    formik.setFieldValue('locations', EMPTY_ARRAY);
    formik.setFieldValue('departments', EMPTY_ARRAY);
  };

  const delayedQuery = useRef(
    _debounce(async (org: any) => {
      if (!org) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      await getDepartmentsList(org);
      await getLocationsList(org);
    }, 1000)
  ).current;

  const getDepartmentsList = async (org: any) => {
    setOrganizationsSelectLoading('departments');
    try {
      const response: any = await getListQuery('/department/list', {
        company_id: `${org?.id}`,
      });
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async (org: any) => {
    setOrganizationsSelectLoading('locations');
    try {
      const response: any = await getListQuery('/location/list', {
        company_id: `${org?.id}`,
      });
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getRewardList = async (organizationId: number) => {
    try {
      const response: any = await getListQuery('/campaign/reward/list', {
        campaign_id: campaignId,
        organization_id: organizationId,
      });
      if (response?.data?.success) {
        return setRewardsList(response?.data?.data);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/incentive/campaign/get-one', {
        id: campaignId,
      });
      if (response?.data?.success) {
        let newInitialValues: any = {
          organization: response?.data?.data?.company || NULL,
          campaignName: response?.data?.data?.campaign_name || EMPTY_STRING,
          pointCountStartDate: setDatePickerFormat(
            response?.data?.data?.start_date
          ),
          pointCountEndDate: setDatePickerFormat(
            response?.data?.data?.end_date
          ),
          displayStartDate: setDatePickerFormat(
            response?.data?.data?.d_start_date
          ),
          displayEndDate: setDatePickerFormat(response?.data?.data?.d_end_date),
          tabTitle: response?.data?.data?.tab_titled || EMPTY_STRING,
          tabOrder:
            response?.data?.data?.tab_order === 0
              ? '0'
              : response?.data?.data?.tab_order || EMPTY_STRING,
        };
        if (response?.data?.data?.organization_id) {
          getRewardList(response?.data?.data?.organization_id);
          getLocationsList(response?.data?.data?.company);
          getDepartmentsList(response?.data?.data?.company);
          newInitialValues = {
            ...newInitialValues,
            allDepartments: _size(response?.data?.data?.departments) === 0,
            allLocations: _size(response?.data?.data?.locations) === 0,
            departments: response?.data?.data?.departments,
            locations: response?.data?.data?.locations,
          };
        }
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (campaignId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    departments: Yup.array().when('allDepartments', (condition, schema) =>
      !condition[0]
        ? schema
            .required('Department is required.')
            .min(1, 'Please select at least one department.')
        : schema.notRequired()
    ),
    locations: Yup.array().when('allLocations', (condition, schema) =>
      !condition[0]
        ? schema
            .required('Location is required.')
            .min(1, 'Please select at least one location.')
        : schema.notRequired()
    ),
    campaignName: Yup.string().required('Campaign name is required.'),
    pointCountStartDate: Yup.date()
      .required('Point count start date is required.')
      .test(
        'is-before-pointCountEndDate',
        'From date must be before point count end date',
        (value, context) => {
          const { pointCountEndDate } = context.parent;
          if (pointCountEndDate && value) {
            return moment(value).isSameOrBefore(moment(pointCountEndDate));
          }
          return true;
        }
      ),
    pointCountEndDate: Yup.date()
      .required('Point count end date is required.')
      .test(
        'is-after-pointCountStartDate',
        'To date must be after point count start date',
        (value, context) => {
          const { pointCountStartDate } = context.parent;
          if (pointCountStartDate && value) {
            return moment(value).isSameOrAfter(moment(pointCountStartDate));
          }
          return true;
        }
      ),
    displayStartDate: Yup.date()
      .required('Display start date is required.')
      .test(
        'is-before-displayEndDate',
        'Display start date must be before display end date',
        (value, context) => {
          const { displayEndDate } = context.parent;
          if (displayEndDate && value) {
            return moment(value).isSameOrBefore(moment(displayEndDate));
          }
          return true;
        }
      ),
    displayEndDate: Yup.date()
      .required('Display end date is required.')
      .test(
        'is-after-displayStartDate',
        'Display end date must be after display start date',
        (value, context) => {
          const { displayStartDate } = context.parent;
          if (displayStartDate && value) {
            return moment(value).isSameOrAfter(moment(displayStartDate));
          }
          return true;
        }
      ),
    tabTitle: Yup.string().required('Tab title is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: campaignId ? true : false,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          campaignId
            ? '/incentive/campaign/update'
            : '/incentive/campaign/create',
          {
            id: campaignId ? campaignId : UNDEFINED,
            organization_id: values?.organization?.id,
            department_ids: values?.allDepartments
              ? 'all'
              : getMultipleSelectBoxIds(values?.departments),
            location_ids: values?.allLocations
              ? 'all'
              : getMultipleSelectBoxIds(values?.locations),
            campaign_name: values?.campaignName,
            start_date: passDateFormatInRequest(values?.pointCountStartDate),
            end_date: passDateFormatInRequest(values?.pointCountEndDate),
            d_start_date: passDateFormatInRequest(values?.displayStartDate),
            d_end_date: passDateFormatInRequest(values?.displayEndDate),
            tab_titled: values?.tabTitle,
            tab_order: values?.tabOrder,
          },
          campaignId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          dispatch(setCampaignsListRefetch(true));
          if (clickedButton === 'Save & Add Reward') {
            successToast(
              'Campaign has been saved successfully and add reward.'
            );
            return router.push(
              `/campaign/campaign-list/add-reward/${response?.data?.data?.campaign_id}/${response?.data?.data?.org_id}`
            );
          } else if (typeof clickedButton === 'number') {
            successToast(
              'Campaign has been saved successfully and edit reward.'
            );
            return router.push(
              `/campaign/campaign-list/add-reward/${response?.data?.data?.campaign_id}/${response?.data?.data?.org_id}/${clickedButton}`
            );
          } else {
            successToast(
              campaignId
                ? 'Campaign has been updated successfully.'
                : 'Campaign has been created successfully.'
            );
            return router.push(
              `/campaign/campaign-list${tableFilter?.campaigns || EMPTY_STRING}`
            );
          }
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const setTouchedInMultiValuesFields = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    formik.setFieldTouched('locations', true);
    formik.setFieldTouched('departments', true);
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={campaignId ? 'Edit Campaign' : 'Create Campaign'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={3}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {campaignId ? 'Edit' : 'Create'} Campaign
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={buttonLoading ? BUTTON_TYPE.BUTTON : BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={campaignId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading && !clickedButton}
              onClick={setTouchedInMultiValuesFields}
              width={85}
            />
            <Button
              type={buttonLoading ? BUTTON_TYPE.BUTTON : BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Save & Add Reward'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading && clickedButton === 'Save & Add Reward'}
              onClick={() => {
                setClickedButton('Save & Add Reward');
                setTouchedInMultiValuesFields();
              }}
              width={172}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/campaign/campaign-list${
                    tableFilter?.campaigns || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Typography
          color='var(--color-button-background-alt)'
          marginBottom={2.5}
        >
          Welcome to the incentive campaign creation wizard. Here you will be
          able to create a new incentive campaign. Create a name for your
          campaign first.
        </Typography>
        {_size(rewardsList) > 0 && (
          <TableContainer>
            <TableHead>
              <TableRow>
                <TableCell width='80%'>Reward Name</TableCell>
                <TableCell width='20%'>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {_map(rewardsList, (list: any, index: number) => (
                <TableRow key={index}>
                  <TableCell>{list?.reward_name}</TableCell>
                  <TableCell>
                    <Button
                      type={
                        buttonLoading ? BUTTON_TYPE.BUTTON : BUTTON_TYPE.SUBMIT
                      }
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      backgroundColor='var(--color-button-background-alt)'
                      borderColor='var(--color-button-background-alt)'
                      text='Save & Edit Reward'
                      loading={buttonLoading && clickedButton === list?.id}
                      onClick={() => {
                        setClickedButton(list?.id);
                        setTouchedInMultiValuesFields();
                      }}
                      width={172}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </TableContainer>
        )}
        <Box
          marginTop={_size(rewardsList) > 0 ? 3 : 0}
          maxWidth={{ lg: '90%', xl: '80%' }}
        >
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Select Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            onChange={(value: any) => delayedQuery(value)}
            loading={isLoading === 'organizations'}
            marginBottom={15}
            disabled={campaignId}
            required
          />
          <SingleButton
            title='Select All Departments'
            checked={formik.values.allDepartments}
            textColor='var(--color-common-text)'
            onClick={() =>
              formik.setFieldValue(
                'allDepartments',
                !formik.values.allDepartments
              )
            }
            marginBottom={1.5}
          />
          {!formik.values.allDepartments && (
            <SelectBox
              list={departmentsList}
              formik={formik}
              name='departments'
              placeHolder='-Select Departments-'
              optionKey='dept_name'
              loading={organizationsSelectLoading === 'departments'}
              marginBottom={15}
              required
              multiple
            />
          )}
          <SingleButton
            title='Select All Locations'
            checked={formik.values.allLocations}
            textColor='var(--color-common-text)'
            onClick={() =>
              formik.setFieldValue('allLocations', !formik.values.allLocations)
            }
            marginBottom={1.5}
          />
          {!formik.values.allLocations && (
            <SelectBox
              list={locationsList}
              formik={formik}
              name='locations'
              placeHolder='-Select Locations-'
              optionKey='location_name'
              loading={organizationsSelectLoading === 'locations'}
              marginBottom={15}
              required
              multiple
            />
          )}
          <Input
            formik={formik}
            type='text'
            name='campaignName'
            label='Campaign Name'
            marginBottom={15}
            required
          />
          <Typography marginBottom={1.25}>Point Count</Typography>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='pointCountStartDate'
                label='Start Date'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='pointCountEndDate'
                label='End Date'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <Typography marginBottom={1.25}>Display</Typography>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='displayStartDate'
                label='Start Date'
                onChange={(data: any) =>
                  moment(data).isAfter(
                    moment(formik?.values?.pointCountEndDate)
                  ) &&
                  errorToast(
                    'FYI - The display start date is before the campaign start date'
                  )
                }
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='displayEndDate'
                label='End Date'
                onChange={(data: any) =>
                  moment(data).isAfter(
                    moment(formik?.values?.pointCountEndDate)
                  ) &&
                  errorToast(
                    'FYI - The display start date is before the campaign start date'
                  )
                }
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='text'
            name='tabTitle'
            label='Tab Title'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='number'
            name='tabOrder'
            label='Tab Order'
            maxLength={2}
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddCampaign,
  modulesAccess?.campaign?.campaignList?.add
);
