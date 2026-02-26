'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, Fragment } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _isEmpty from 'lodash/isEmpty';
import _uniqBy from 'lodash/uniqBy';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import SelectBox from '@/components/SelectBox';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import Table from './table';
import Filters from './filters';
import AssignedListModal from './assignedListModal';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { assignCoach } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import {
  checkIsFilterEmpty,
  getMultipleSelectBoxIds,
} from '@common/helpers/defaults';
import { organizationCheckList } from '@common/mocks/organizations';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setCoachAssignedList,
  setCoachAssignedListActions,
} from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const AssignChampion = () => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  const params = useParams<{ organizationId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : 0;

  const { userRole }: any = useAuth();
  const isCoach = _includes([ROLE.COACH], userRole);
  useBreadcrumb('Coach', assignCoach(isCoach));

  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const viewOnly: any = searchParams.get('viewOnly');

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );
  const {
    coachAssignedList: { list, filters, refetch, orgId },
  } = useSelector((state: RootState) => state.administrationReducer);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [usersListLoading, setUsersListLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
  const [usersList, setUsersList] = useState<any>(EMPTY_ARRAY);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [statesList, setStatesList] = useState<any>(EMPTY_ARRAY);
  const [citiesList, setCitiesList] = useState<any>(EMPTY_ARRAY);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [userIdForDetails, setUserIdForDetails] = useState<any>(NULL);
  const [assignedListModal, setAssignedListModal] = useState(false);
  const [refreshUserDetails, setRefreshUserDetails] = useState(false);
  const [initialValues] = useState<any>({
    coach: NULL,
    assignOption: organizationCheckList?.assignOption[0],
    locations: EMPTY_ARRAY,
    departments: EMPTY_ARRAY,
    state: EMPTY_ARRAY,
    city: EMPTY_ARRAY,
  });

  const refresh = async (filters?: any) => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery('/coach/coaches/list', {
        org_id: organizationId,
        coach: 1,
        assign_coach: 1,
        ...filters,
      });
      if (response?.data?.success) {
        dispatch(
          setCoachAssignedList({
            list: response?.data?.data,
            filters: filters ? true : false,
            refetch: false,
            orgId: organizationId,
          })
        );
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async (organizationId: any) => {
    setListingLoading('locations');
    try {
      const response: any = await getListQuery('/location/list', {
        company_id: `${organizationId}`,
      });
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        setStatesList(
          _uniqBy(
            _map(
              _filter(
                response?.data?.data,
                (item) => item?.state?.trim() !== EMPTY_STRING
              ),
              (item) => ({
                id: item?.state,
                title: item?.state,
              })
            ),
            'title'
          )
        );
        setCitiesList(
          _uniqBy(
            _map(
              _filter(
                response?.data?.data,
                (item) => item?.city?.trim() !== EMPTY_STRING
              ),
              (item) => ({
                id: item?.city,
                title: item?.city,
              })
            ),
            'title'
          )
        );
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getDepartmentsList = async (organizationId: any) => {
    setListingLoading('departments');
    try {
      const response: any = await getListQuery('/department/list', {
        company_id: `${organizationId}`,
      });
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUsersList = async () => {
    setUsersListLoading(true);
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: [ROLE.COACH],
      });
      if (response?.data?.success) {
        setUsersList(
          _map(response?.data?.data, ({ full_name, id }) => ({ full_name, id }))
        );
        return setUsersListLoading(false);
      }
      setUsersListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setUsersListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      filter_by: searchParams.get('searchBy') || UNDEFINED,
      search_str: searchParams.get('search') || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersFlag(true);
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters = !defaultFilters && filters;
    if (
      _size(list) !== 0 &&
      !checkFilters &&
      !refetch &&
      organizationId === orgId
    )
      return;
    refresh(defaultFilters);
  }, []);

  const validationSchema = Yup.object().shape({
    coach: Yup.object().required('Coach assignment is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery('/coach/coaches/create', {
          org_id: organizationId,
          user_id: values?.coach?.id,
          assign_to: values?.assignOption?.value,
          location: getMultipleSelectBoxIds(values?.locations) || UNDEFINED,
          department: getMultipleSelectBoxIds(values?.departments) || UNDEFINED,
          state: getMultipleSelectBoxIds(values?.state) || UNDEFINED,
          city: getMultipleSelectBoxIds(values?.city) || UNDEFINED,
        });
        if (response?.data?.success) {
          formik.resetForm();
          setRefreshUserDetails(true);
          refresh();
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const setFilters = (data: any) => {
    refresh(data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };

  const resetFilters = () => {
    if (filtersFlag) {
      refresh();
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  const handleGoBack = () => {
    if (isCoach) {
      return router.push(
        `/administration/organizations${
          tableFilter?.organizations || EMPTY_STRING
        }`
      );
    } else {
      router.push(
        `/coach/assignments${tableFilter?.coachAssignments || EMPTY_STRING}`
      );
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Assign Coach' description='' />
      {!viewOnly && (
        <Fragment>
          <AssignedListModal
            organizationId={organizationId}
            openModal={assignedListModal}
            toggle={() => setAssignedListModal(!assignedListModal)}
            refreshUserDetails={refreshUserDetails}
            setRefreshUserDetails={setRefreshUserDetails}
            userIdForDetails={userIdForDetails}
            setUserIdForDetails={setUserIdForDetails}
            setCoachAssignedListActions={(actionsDetails: any) =>
              dispatch(setCoachAssignedListActions(actionsDetails))
            }
          />
          <Form onSubmit={formik.handleSubmit} noValidate>
            <FocusError formik={formik} />
            <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
              <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                <Typography variant='h2'>Assign Coach</Typography>
              </Grid>
              <Grid
                size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
                gap={1.3}
                sx={StatusSectionStyled}
              >
                <Box>
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Assign'
                    backgroundColor='var(--color-button-background-alt)'
                    borderColor='var(--color-button-background-alt)'
                    loading={buttonLoading}
                    width={85}
                  />
                </Box>
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Cancel'
                    backgroundColor='var(--color-button-background-secondary)'
                    textColor='var(--color-button-text-secondary)'
                    borderColor='var(--color-button-background-secondary)'
                    onClick={handleGoBack}
                    width={85}
                  />
                </Box>
              </Grid>
            </Grid>
            <Box maxWidth={{ lg: '90%', xl: '80%' }}>
              <SelectBox
                list={usersList}
                formik={formik}
                name='coach'
                label='Coach Assignment'
                placeHolder='-Select Wellness Coach-'
                onDropdownOpen={getUsersList}
                optionKey='full_name'
                loading={usersListLoading}
                marginBottom={15}
                required
              />
              <RadioGroupButtons
                label='Assign Options'
                list={organizationCheckList?.assignOption}
                checked={formik?.values?.assignOption}
                onClick={(value: any) => {
                  formik.setFieldValue('assignOption', value);
                  if (
                    value?.value ===
                      organizationCheckList?.assignOption[2]?.value &&
                    _size(departmentsList) === 0
                  )
                    return getDepartmentsList(organizationId);
                  if (
                    _includes(
                      [
                        organizationCheckList?.assignOption[1]?.value,
                        organizationCheckList?.assignOption[3]?.value,
                        organizationCheckList?.assignOption[4]?.value,
                      ],
                      value?.value
                    ) &&
                    _size(locationsList) === 0
                  )
                    return getLocationsList(organizationId);
                }}
                marginBottom={2}
              />
              {formik?.values?.assignOption?.value ===
                organizationCheckList?.assignOption[1]?.value && (
                <SelectBox
                  list={locationsList}
                  formik={formik}
                  name='locations'
                  label='Select Locations'
                  placeHolder='-Select Locations-'
                  loading={listingLoading === 'locations'}
                  optionKey='location_name'
                  multiple
                />
              )}
              {formik?.values?.assignOption?.value ===
                organizationCheckList?.assignOption[2]?.value && (
                <SelectBox
                  list={departmentsList}
                  formik={formik}
                  name='departments'
                  label='Select Departments'
                  placeHolder='-Select Departments-'
                  loading={listingLoading === 'departments'}
                  optionKey='dept_name'
                  multiple
                />
              )}
              {formik?.values?.assignOption?.value ===
                organizationCheckList?.assignOption[3]?.value && (
                <SelectBox
                  list={statesList}
                  formik={formik}
                  name='state'
                  label='Select States'
                  placeHolder='-Select States-'
                  loading={listingLoading === 'locations'}
                  optionKey='title'
                  multiple
                />
              )}
              {formik?.values?.assignOption?.value ===
                organizationCheckList?.assignOption[4]?.value && (
                <SelectBox
                  list={citiesList}
                  formik={formik}
                  name='city'
                  label='Select Cities'
                  placeHolder='-Select Cities-'
                  loading={listingLoading === 'locations'}
                  optionKey='title'
                  multiple
                />
              )}
            </Box>
          </Form>
          <Typography variant='h2' fontSize={22} marginTop={5} marginBottom={3}>
            Assigned Coaches
          </Typography>
        </Fragment>
      )}
      <Filters
        organizationId={organizationId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        organizationId={organizationId}
        loading={tableLoading}
        assignChampionsList={list}
        setLoading={setTableLoading}
        refresh={() => refresh(filtersData)}
        setUserIdForDetails={(userId: number) => {
          setUserIdForDetails(userId);
          setAssignedListModal(!assignedListModal);
        }}
        setCoachAssignedListActions={(actionsDetails: any) =>
          dispatch(setCoachAssignedListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(
  AssignChampion,
  modulesAccess?.globalCoachAndCoach?.coachAssignmentsList?.assignCoach
);
