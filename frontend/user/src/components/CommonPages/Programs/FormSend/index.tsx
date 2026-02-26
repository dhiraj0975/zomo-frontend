// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';

// Common Components
import Button from '@/components/Button';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import EmptyTable from '@/components/Table/EmptyTable';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import Filter from './Filter';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { formSendColumns } from '@/utils/tableColumns';
import { setPageRoute } from '@common/helpers/defaults';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { ApiCrudResponse } from '@common/types/defaults';
import {
  FormSendProps,
  FormSendPaginateResponse,
  HealthInstructionData,
} from '../types';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { userDataPaginate } from '@/redux/actions/oragnizationActions/users';
import {
  getHealthInstructionData,
  sendFormMail,
} from '@/redux/actions/oragnizationActions/programs';
import { setFromSendList } from '@/redux/slices/brokerSlices/firmManagementSlice';

// API
import { useApiQueries } from '@/api';

const FormSends = ({
  organizationId,
  pagePath,
  handleTabsChange,
  healthInstructionLoading,
  setHealthInstructionLoading,
  healthInstructionData,
}: FormSendProps) => {
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();

  const { user } = useAuth();

  const dispatch = useDispatch();
  const {
    formSendList: { list, paginate, filters },
  } = useSelector((state: RootState) => state.firmManagement);

  const [paginateLoading, setPaginateLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkAll, setCheckAll] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const router = useRouter();

  const programCheckBoxes = [
    { key: 1, name: 'Physician Form', isCheck: 1 },
    { key: 2, name: 'Dental Visit Form', isCheck: 1 },
    { key: 3, name: 'Optometrist Visit Form', isCheck: 1 },
    { key: 4, name: 'Tobacco Affidavit', isCheck: 1 },
  ];

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const warningToast = useErrorToast('warning');

  const handleSubmit = async (values: any) => {
    if (_isEmpty(values.checkedIds)) {
      return errorToast('Please select at least one user');
    }
    if (!confirmModal) {
      setConfirmModal(true);
      return;
    }

    const selectedPrograms = _filter(values.program_selection, { isCheck: 1 });
    if (_isEmpty(selectedPrograms)) {
      return errorToast(
        'Please select at least one Program Selection and one user to send email.'
      );
    }

    const payload = {
      company_id: organizationId || user.org_id,
      program_selection: _map(selectedPrograms, (item) => item.key).join(','),
      selectedids: checkAll ? '' : values.checkedIds.join(','),
      check_all: checkAll ? 1 : 0,
    };
    setLoading(true);
    const response: ApiCrudResponse = await sendFormMail(
      addUpdateQuery,
      payload
    );
    if (response?.success === 1) {
      successToast(response?.message);
      router.push(`${pagePath}?tab=2`);
      setConfirmModal(false);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      program_selection: programCheckBoxes,
      checkedIds: EMPTY_ARRAY,
      searchBy: NULL,
      searchValue: EMPTY_STRING,
      search_name: EMPTY_STRING,
      search_onHealthPlan: EMPTY_STRING,
      search_department: EMPTY_STRING,
      search_location: EMPTY_STRING,
      search_email: EMPTY_STRING,
    } as {
      program_selection: any;
      checkedIds: any;
      searchBy: any;
      searchValue: string;
      search_name: string;
      search_onHealthPlan: string;
      search_department: string;
      search_location: string;
      search_email: string;
    },
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    if (healthInstructionData) {
      const selectedPrograms =
        healthInstructionData?.program_selection?.split(',');
      formik.setFieldValue(
        'form_selection',
        _filter(programCheckBoxes, (item) => {
          return selectedPrograms?.includes(item.key.toString());
        })
      );
    } else {
      warningToast(
        'You cannot view Form Download until you complete Form Instructions.'
      );
      handleTabsChange(0);
    }
  }, [healthInstructionData]);

  const refreshData = async (
    page: any,
    filteredData: any,
    limit: any = paginate.limit
  ) => {
    clearSelectors();
    const payload = {
      page,
      limit,
      org_id: organizationId || user.org_id,
      order_by: 'first_name',
      order: 'ASC',
      status: 1,
      role_id: '2,16',
      call_type: 'form_send',
      ...filteredData,
    };
    setPaginateLoading(true);
    const response: FormSendPaginateResponse = await userDataPaginate(
      getPaginationQuery,
      payload
    );
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total },
      } = response;
      dispatch(
        setFromSendList({
          list,
          paginate: {
            page,
            pages,
            limit,
            total,
          },
          filters: filters ? true : false,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setFromSendList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          refresh: false,
        })
      );
    }
    setPaginateLoading(false);
  };

  const handlePageChange = (page: number, limit: any) => {
    clearSelectors();
    refreshData(page, { searchStr, searchBy }, limit);
    let route: any = setPageRoute(
      pagePath,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleFilterSubmit = (values: any) => {
    clearSelectors();
    const data = {
      search_by: values.searchBy?.id,
      search_str: values.searchValue,
    };
    refreshData(1, data);
    router.replace(
      `${pagePath}?tab=2${`&search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue)}`}`
    );
  };

  const handleFilterReset = () => {
    clearSelectors();
    refreshData(1, {});
    router.replace(`${pagePath}?tab=2`);
  };

  const setRowCheckAll = (value: boolean) => {
    setCheckAll(!value);
    if (!value) {
      const checkAllData = _map(list, (row) => row.id);
      formik.setFieldValue('checkedIds', checkAllData);
    } else {
      formik.setFieldValue('checkedIds', EMPTY_ARRAY);
    }
  };

  const clearSelectors = () => {
    setCheckAll(false);
    formik.setFieldValue('checkedIds', EMPTY_ARRAY);
  };

  const handleCheckBoxChange = (selectedRowId: any) => {
    clearSelectors();
    const newcheckedIds = _includes(formik.values.checkedIds, selectedRowId)
      ? _filter(formik.values.checkedIds, (id) => id !== selectedRowId)
      : [...formik.values.checkedIds, selectedRowId];
    formik.setFieldValue('checkedIds', newcheckedIds);
  };

  useEffect(() => {
    if (_size(list) !== 0) return;
    refreshData(currentPage, { searchStr, searchBy }, currentLimit);
  }, []);

  return (
    <Fragment>
      {confirmModal && (
        <ConfirmationModal
          openModal={confirmModal}
          title='Confirmation'
          loading={loading}
          toggle={() => setConfirmModal(false)}
          description={`Please verify that you would like to send an email to the selected ${
            checkAll ? paginate?.total : _size(formik.values?.checkedIds) || 1
          } records.`}
          action={() => {
            formik.handleSubmit();
          }}
        />
      )}
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <CheckBoxGroup
          list={formik.values.program_selection}
          onClick={(newList: any) => {
            formik.setFieldValue('program_selection', newList);
          }}
          label='Program Selection'
          direction={'row'}
          gap={'8px'}
        />
        <CustomTable
          col={formSendColumns}
          handlePageChange={handlePageChange}
          limit={paginate?.limit}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
          checkComponent={
            <Stack direction={'row'} alignItems={'center'}>
              <CheckBoxButton
                checked={checkAll}
                onClick={() => setRowCheckAll(checkAll)}
              />
              <Stack ml={0.5}>Select All</Stack>
            </Stack>
          }
          minWidth={{ xs: 800, md: 600 }}
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(formSendColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(list) === 0 ? (
            <EmptyTable colNum={_size(formSendColumns)} />
          ) : (
            <Fragment>
              {_map(list, (row, index) => (
                <TableRow key={index}>
                  <TableCell width={'150px'}>
                    <CheckBoxButton
                      checked={_includes(formik.values.checkedIds, row.id)}
                      onClick={() => {
                        handleCheckBoxChange(row.id);
                      }}
                    />
                  </TableCell>
                  <TableCell>{row?.full_name}</TableCell>
                  <TableCell>{row?.on_insurance_plan || EMPTY_FIELD}</TableCell>
                  <TableCell>{row?.department?.name || EMPTY_FIELD}</TableCell>
                  <TableCell>
                    {row?.Location?.location_name || EMPTY_FIELD}
                  </TableCell>
                  <TableCell>{row?.email || EMPTY_FIELD}</TableCell>
                </TableRow>
              ))}
            </Fragment>
          )}
        </CustomTable>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || healthInstructionLoading || paginateLoading}
            formik={formik}
            effect='progress'
            text={'Send Email'}
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              handleTabsChange(0);
            }}
          />
        </Stack>
      </Stack>
    </Fragment>
  );
};

export default FormSends;
