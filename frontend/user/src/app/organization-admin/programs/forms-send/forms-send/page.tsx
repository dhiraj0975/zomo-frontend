'use client';

import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useFormik } from 'formik';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Button from '@/components/Button';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  getHealthInstructionData,
  sendFormMail,
} from '@/redux/actions/oragnizationActions/programs';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { formSendColumns } from '@/utils/tableColumns';
import { setPageRoute } from '@common/helpers/defaults';
import { userDataPaginate } from '@/redux/actions/oragnizationActions/users';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import Filter from './components/Filter';
import WithRole from '@/utils/withRole';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const FormSends = () => {
  const { addUpdateQuery, getOneQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Programs'],
    },
  });
  const { user } = useAuth();
  const [paginate, setPaginate] = useState<any>({
    page: 1,
    limit: LIMIT,
  });
  const [paginateData, setPaginateData] = useState<any>([]);
  const [paginateLoading, setPaginateLoading] = useState(false);
  const [instructionLoading, setInstructionLoading] = useState(false);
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
      company_id: user.org_id,
      program_selection: _map(selectedPrograms, (item) => item.key).join(','),
      selectedids: checkAll ? '' : values.checkedIds.join(','),
      check_all: checkAll ? 1 : 0,
    };
    setLoading(true);
    const res = await sendFormMail(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.FORMS_SEND_REQUESTS);
      setConfirmModal(false);
    } else {
      serverErrorToast(res);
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
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setInstructionLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
    });
    if (res?.success === 1) {
      if (!res?.data) {
        warningToast(
          'You cannot view Form Send until you complete Form Instructions.'
        );
        router.push(ORG_ROUTE.MANAGE_PROGRAMS);
      }
      const selectedPrograms = res?.data?.program_selection?.split(',');
      formik.setFieldValue(
        'form_selection',
        _filter(programCheckBoxes, (item) => {
          return selectedPrograms?.includes(item.key.toString());
        })
      );
    } else {
      serverErrorToast(res);
    }
    setInstructionLoading(false);
  };

  const handlePageChange = (page: number, limit: any) => {
    clearSelectors();
    let route: any = setPageRoute(
      ORG_ROUTE.FORMS_SEND,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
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

  const handleFilterSubmit = (values: any) => {
    clearSelectors();
    router.replace(
      `${ORG_ROUTE.FORMS_SEND}${`?search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue)}`}`
    );
  };

  const handleFilterReset = () => {
    clearSelectors();
    router.replace(ORG_ROUTE.FORMS_SEND);
  };

  const setRowCheckAll = (value: boolean) => {
    setCheckAll(!value);
    if (!value) {
      const checkAllData = _map(paginateData, (row) => row.id);
      formik.setFieldValue('checkedIds', checkAllData);
    } else {
      formik.setFieldValue('checkedIds', EMPTY_ARRAY);
    }
  };

  useEffect(() => {
    refreshData(currentPage, { searchStr, searchBy }, currentLimit);
  }, [currentPage, currentLimit, searchStr, searchBy]);

  const refreshData = async (
    page: any,
    filteredData: any,
    limit: any = paginate.limit
  ) => {
    clearSelectors();
    const payload = {
      page,
      limit,
      org_id: user.org_id,
      order_by: 'first_name',
      order: 'ASC',
      search_str: filteredData.searchStr || '',
      filter_by: filteredData.searchBy || '',
      status: 1,
      role_id: '2,16',
      call_type: 'form_send',
    };
    setPaginateLoading(true);
    const res = await userDataPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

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
          ) : _size(paginateData) === 0 ? (
            <EmptyTable colNum={_size(formSendColumns)} />
          ) : (
            <Fragment>
              {_map(paginateData, (row, index) => (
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
            loading={loading || instructionLoading || paginateLoading}
            formik={formik}
            effect='progress'
            text={'Send Email'}
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.MANAGE_PROGRAMS);
            }}
          />
        </Stack>
      </Stack>
    </Fragment>
  );
};

export default WithRole(FormSends, modulesAccess.programs);
