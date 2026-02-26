'use client';

import React, { useEffect, useState, Fragment } from 'react';
import * as Yup from 'yup';
import { useParams, useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _map from 'lodash/map';

// Common Components
import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import PageContainer from '@/components/Container/pageContainer';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import Input from '@/components/Input';
import ToolBar from '@/components/ToolBar/ToolBar';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';

// Utils
import ROLE from '@common/constants/roles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import WithRole from '@/utils/withRole';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { countryList } from '@common/mocks/defaults';
import {
  regionsStatesColumns,
  regionsCitiesColumns,
} from '@/utils/tableColumns';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setRegionsListRefetch } from '@/redux/slices/brokerSlices/firmManagementSlice';
import {
  addUpdateRegions,
  getRegionDetails,
  deleteStateAndCity,
} from '@/redux/actions/brokerActions/firmManagement';
import {
  getUsersList,
  statesList,
  citiesList,
} from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteSvg } from '@/images/module';

const AddRegion = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communication'],
    },
  });

  const { addUpdateQuery, getListQuery, getOneQuery, deleteQuery } =
    useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const params = useParams<{
    id: string[];
  }>();
  const editId = params?.id?.[0] ? parseInt(params?.id[0]) : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [listingLoading, setListingLoading] = useState<any>(false);
  const [usersList, setUsersList] = useState<any>(EMPTY_ARRAY);
  const [assignStatesList, setAssignStatesList] = useState<any>(EMPTY_ARRAY);
  const [assignCitiesStatesList, setAssignCitiesStatesList] =
    useState<any>(EMPTY_ARRAY);
  const [assignCitiesList, setAssignCitiesList] = useState<any>(EMPTY_ARRAY);
  const [selectedStates, setSelectedStates] = useState<any>(EMPTY_ARRAY);
  const [selectedCities, setSelectedCities] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    regionName: EMPTY_STRING,
    selectRegionalAdmin: NULL,
    assignStatesCounty: countryList[0],
    assignStates: EMPTY_ARRAY,
    assignCitiesCounty: countryList[0],
    assignCitiesStates: NULL,
    assignCities: EMPTY_ARRAY,
  });

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    setListingLoading('state-list');
    setListingLoading('city-list');
    const response = await getRegionDetails(getOneQuery, {
      id: editId,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      formik.setFieldValue('regionName', response?.data?.region_name);
      formik.setFieldValue('selectRegionalAdmin', response?.data?.user || NULL);
      setSelectedStates(response?.data?.assigned_states || EMPTY_ARRAY);
      setSelectedCities(response?.data?.assigned_cities || EMPTY_ARRAY);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
    setListingLoading(false);
  };

  useEffect(() => {
    if (editId) setDefaultValues(editId);
  }, []);

  const getUsers = async () => {
    setListingLoading('users');
    const response = await getUsersList(getListQuery, {
      role_id: [ROLE.REGIONAL_ADMIN],
      type: 1,
      org_id: user.org_id,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      setUsersList(response?.data);
    } else {
      serverErrorToast(response);
    }
    setListingLoading(false);
  };

  const getAssignStates = async () => {
    setListingLoading('assign-states');
    const response = await statesList(getListQuery, {
      country: formik?.values?.assignStatesCounty?.id,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      setAssignStatesList(response?.data);
    } else {
      serverErrorToast(response);
    }
    setListingLoading(false);
  };

  const getAssignCitiesStates = async () => {
    setListingLoading('assign-cities-states');
    const response = await statesList(getListQuery, {
      country: formik?.values?.assignStatesCounty?.id,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      setAssignCitiesStatesList(response?.data);
    } else {
      serverErrorToast(response);
    }
    setListingLoading(false);
  };

  const getAssignCities = async () => {
    setListingLoading('assign-cities');
    const response = await citiesList(getListQuery, {
      country: formik?.values?.assignStatesCounty?.id,
      state: formik?.values?.assignCitiesStates?.statecode,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      setAssignCitiesList(response?.data);
    } else {
      serverErrorToast(response);
    }
    setListingLoading(false);
  };

  const validationSchema = Yup.object().shape({
    regionName: Yup.string().required('Region name is required'),
    selectRegionalAdmin: Yup.object().required('Region admin is required'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      const payload = {
        id: editId || UNDEFINED,
        region_name: values?.regionName,
        regional_admin: values?.selectRegionalAdmin?.id,
        state: getMultipleSelectBoxIds(values?.assignStates, 'state'),
        city: getMultipleSelectBoxIds(values?.assignCities, 'city'),
        assign_org: user.assign_org,
      };
      const response = await addUpdateRegions(addUpdateQuery, payload, editId);
      if (response?.success === 1) {
        successToast(response?.message);
        dispatch(setRegionsListRefetch(true));
        router.push(
          `${BROKER_ADMIN_ROUTE.REGIONS}${tableFilter.regions || EMPTY_STRING}`
        );
      } else {
        serverErrorToast(response);
      }
      setLoading(false);
    },
  });

  const deleteRecord = async () => {
    if (recordId?.type === 'state') {
      const updateState = _filter(selectedStates, (item: any) => {
        return item.id !== recordId?.id;
      });
      setSelectedStates(updateState);
    } else {
      const updateCity = _filter(selectedCities, (item: any) => {
        return item.id !== recordId?.id;
      });
      setSelectedCities(updateCity);
    }
    setDeleteConfirmationModal(!deleteConfirmationModal);
    const response = await deleteStateAndCity(deleteQuery, {
      recordId,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      successToast(response?.message);
    } else {
      serverErrorToast(response);
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        content={`Are you sure that you want to delete this ${recordId?.type}?`}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
      />
      <PageContainer moduleTitle='All Regions' pageTitle='Add Region'>
        <Stack
          component='form'
          onSubmit={formik.handleSubmit}
          direction='column'
          gap='20px'
        >
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Input
                formik={formik}
                name='regionName'
                label='Region Name'
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <SelectBox
                list={usersList}
                formik={formik}
                name='selectRegionalAdmin'
                label='Select Regional Admin'
                value={formik?.values?.selectRegionalAdmin}
                onDropdownOpen={getUsers}
                optionKey='full_name'
                loading={listingLoading === 'users'}
                mb='0'
                required
              />
            </Grid>
          </Grid>
          <ToolBar currentTitle='Assign States' mb='5px' isViewall={false} />
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <SelectBox
                list={countryList}
                formik={formik}
                name='assignStatesCounty'
                label='Select County'
                value={formik?.values?.assignStatesCounty}
                optionKey='name'
                mb='0'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <SelectBox
                list={assignStatesList}
                formik={formik}
                name='assignStates'
                label='Select State'
                value={formik?.values?.assignStates}
                onDropdownOpen={getAssignStates}
                optionKey='state'
                loading={listingLoading === 'assign-states'}
                mb='0'
                multiple
              />
            </Grid>
          </Grid>
          <ToolBar currentTitle='Assign Cities' mb='5px' isViewall={false} />
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <SelectBox
                list={countryList}
                formik={formik}
                name='assignCitiesCounty'
                label='Select County'
                value={formik?.values?.assignCitiesCounty}
                optionKey='name'
                mb='0'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <SelectBox
                list={assignCitiesStatesList}
                formik={formik}
                name='assignCitiesStates'
                label='Select State'
                value={formik?.values?.assignCitiesStates}
                onDropdownOpen={getAssignCitiesStates}
                optionKey='state'
                loading={listingLoading === 'assign-cities-states'}
                mb='0'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <SelectBox
                list={assignCitiesList}
                formik={formik}
                name='assignCities'
                label='Select Cities'
                value={formik?.values?.assignCities}
                onDropdownOpen={() =>
                  formik?.values?.assignCitiesStates && getAssignCities()
                }
                optionKey='city'
                loading={listingLoading === 'assign-cities'}
                mb='0'
                multiple
              />
            </Grid>
          </Grid>
          <Stack direction='row' mt='8px' gap='14px' flexWrap='wrap'>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              text={editId ? 'Update Region' : 'Add Region'}
              width='auto'
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(
                  `${BROKER_ADMIN_ROUTE.REGIONS}${
                    tableFilter.regions || EMPTY_STRING
                  }`
                );
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
      {(_size(selectedStates) !== 0 || _size(selectedCities) !== 0) && (
        <PageContainer moduleTitle={EMPTY_STRING} pageTitle={EMPTY_STRING}>
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTable col={regionsStatesColumns} pagination={false}>
                {loading ? (
                  <TableRowsLoader
                    columnNum={_size(regionsStatesColumns)}
                    rowsNum={_size(selectedStates) || 3}
                  />
                ) : _isEmpty(selectedStates) ? (
                  <EmptyTable colNum={_size(regionsStatesColumns)} />
                ) : (
                  _map(selectedStates, (row: any, index: number) => (
                    <TableRow key={index}>
                      <TableCell scope='row'>{row?.state}</TableCell>
                      <TableCell>
                        <Stack direction={'row'}>
                          <ActionButton
                            icon={<DeleteSvg />}
                            title='Delete'
                            onClick={() => {
                              setRecordId({
                                id: row.id,
                                type: 'state',
                                assign_org: user.assign_org,
                              });
                              setDeleteConfirmationModal(
                                !deleteConfirmationModal
                              );
                            }}
                          />
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </CustomTable>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTable col={regionsCitiesColumns} pagination={false}>
                {loading ? (
                  <TableRowsLoader
                    columnNum={_size(regionsCitiesColumns)}
                    rowsNum={_size(selectedCities) || 3}
                  />
                ) : _isEmpty(selectedCities) ? (
                  <EmptyTable colNum={_size(regionsCitiesColumns)} />
                ) : (
                  _map(selectedCities, (row: any, index: number) => (
                    <TableRow key={index}>
                      <TableCell scope='row'>{row?.city}</TableCell>
                      <TableCell>
                        <Stack direction='row'>
                          <ActionButton
                            icon={<DeleteSvg />}
                            title='Delete'
                            onClick={() => {
                              setRecordId({ id: row.id, type: 'city' });
                              setDeleteConfirmationModal(
                                !deleteConfirmationModal
                              );
                            }}
                          />
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </CustomTable>
            </Grid>
          </Grid>
        </PageContainer>
      )}
    </Fragment>
  );
};

export default WithRole(
  AddRegion,
  brokerAdminModulesAccess.firmManagement.regions.add
);
