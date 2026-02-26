'use client';

// React & Next.js
import React, { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// MUI Components
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

// Third-party Libraries
import styled from '@emotion/styled';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Contexts & Hooks
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';

// Components
import ActionButton from '@/components/Table/actionButton';
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import CustomTable from '@/components/Table';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import ModalStyled from '@/components/Modal';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import SearchInput from '@/components/Input/searchInput';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import UserContainer from '@/components/Container/userContainer';

// Constants & Helpers
import { DATA_NOT_FOUND, LIMIT, NULL } from '@common/constants/defaults';
import { setPageRoute } from '@common/helpers/defaults';

// Assets & Local
import { DeleteSvg } from '@/images/module';
import ThreeblocksData from './blocksData';
import { useDispatch } from '@/redux/store';
import { healthForm } from '@/redux/slices/pluginSlice';

const StyledTableRow = styled(TableRow)`
  text-align-last: center;
`;
const CustomTableCell = styled(TableCell)`
  text-align: center !important;
  white-space: nowrap;
`;
const defaultThreeblocksData = {
  dentists_date_from: '',
  dentists_status: '',
  optometrist_date_from: '',
  optometrist_status: '',
  preventative_date: '',
  preventive_date: '',
  tobacco_date_from: '',
  tobacco_expiration_date: '',
  tobacco_status: '',
  tobacco_user: '',
};

const HelathDataModule = () => {
  const { deleteQuery, getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['MyHealth'],
    sub_menu: {
      MyHealth: ['HealthData'],
    },
  });
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const [page, setPage] = useState();
  const router = useRouter();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteRowid, setDeleteRow] = useState(null);
  const [threeblocksData, setThreeblocksData] = useState();
  const [importRequestList, setImportRequestList] = useState<
    {
      id: number;
      frm: string;
      bmi: number;
      systolic: number;
      diastolic: number;
      blood_glucose: number;
      alc: number;
      total_cholesterol: number;
      hdl: number;
      ldl: number;
      triglycerides: number;
      waist: number;
      source: number;
      enter_by: number;
      created: string;
    }[]
  >([]);

  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    total: 0,
    limit: LIMIT,
  });
  const page1: any = searchParams.get('page');
  const paramsLimit: any = searchParams.get('limit');
  const currentPage = page1 === NULL ? 1 : parseInt(page1);
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const handleClose = () => {
    setDeleteOpen(false);
    setOpen(false);
  };
  const handleDeleteOpen = (row: any) => {
    setDeleteRow(row.id);
    setDeleteOpen(true);
  };

  const deleteRowfrm = (row: any) => {
    if (row?.frm === 'Hrabiometric') {
      return 'health-assessment/hra-biometrics/delete';
    } else if (row?.frm === 'Biometric') {
      return 'health-checkup/biometrics/delete';
    } else if (row?.frm === 'FBiometric') {
      return 'tracker/biometrics/delete';
    } else {
      throw new Error('Unsupported frm value for delete operation');
    }
  };
  // Unsupported frm value for delete operation
  const deleteRow = async (id: any, frm: any) => {
    setLoading(true);
    try {
      const deleteEndpoint = deleteRowfrm({ frm });

      const response = await deleteQuery(deleteEndpoint, {
        id,
        user_id: user?.id,
      });

      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setDeleteOpen(false);
        await refreshTableData(currentPage, currentLimit);
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  const refreshTableData = async (newPage: number, pagelimit: any) => {
    setLoading(true);
    const paginateData = {
      user_id: user?.id,
      org_id: user?.org_id,
      page: newPage || 1,
      limit: pagelimit || 10,
    };
    try {
      const response: any = await getListQuery(
        '/health-checkup/biometrics/health-data',
        paginateData
      );
      setLoading(false);
      if (response?.data?.success === 1) {
        setPaginate({
          ...paginate,
          total: response?.data?.data?.list?.total,
          pages: response?.data?.data?.list?.pages,
          page: response?.data?.data?.list?.page,
          limit: response?.data?.data?.list?.limit,
        });
        setImportRequestList(response?.data?.data?.list?.list);
        setThreeblocksData(response?.data?.data);
        return;
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const payload = {
      company_id: user?.org_id,
      org_id: user?.org_id,
      assign_org: user?.assign_org ?? null,
    };
    dispatch(healthForm(getListQuery, payload));
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      await refreshTableData(currentPage, currentLimit);
      setLoading(false);
    };

    fetchData();
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      '/my-health/health-data',
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  function getUserType(source: number, enterBy: number): string {
    const userType: { [key: number]: string } = {
      1: t('User Entered'),
      13: t('User Entered'),
      14: t('User Entered'),
      15: t('User Entered'),
      3: t('Physician Entered'),
      11: t('Physician Entered'),
      12: t('Physician Entered'),
    };

    if (source === 2) {
      return enterBy === 0 ? t('Admin Entered') : t('Physician Entered');
    }

    return userType[source] || t('Physician Entered');
  }

  function createAdminRowAction(row: any) {
    return (
      <ActionButton
        icon={<DeleteSvg />}
        title='Delete'
        onClick={() => handleDeleteOpen(row)}
      />
    );
  }

  function getDeleteButton(biometric: { source: number }) {
    const sourcesWithDeleteButton = new Set([1, 13, 14, 15]);

    return sourcesWithDeleteButton.has(biometric.source)
      ? createAdminRowAction(biometric)
      : '-';
  }
  const handleSearchChange = useCallback(
    (searchValue: any) => {
      const filteredList = importRequestList.filter((item) =>
        item.bmi.toString().toLowerCase().includes(searchValue.toLowerCase())
      );
      // setImportRequestList(filteredList);
    },
    [importRequestList]
  );

  return (
    <UserContainer pageTitle={'Health Data'} plugin={'Healthcheckup'}>
      <CardStyled
        ModelTitle={t(
          `Health Data_${user?.org_id}`,
          matchedTitlesMap['Health Data'] || 'Health Data'
        )}
        IncardTitle={'Biometrics Detail'}
      >
        {/* Filter */}
        <Grid container spacing={2} marginTop={1} marginBottom={2}>
          <Grid size={{ xs: 6 }}>
            <SearchInput
              placeholder='Search'
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </Grid>
          <Grid size={{ xs: 6 }} textAlign='right'>
            <Button
              className='outline-primary'
              width={79}
              text='Print View'
              onClick={() => setModalOpen(true)}
            />
          </Grid>
        </Grid>

        {/* Biometric Table */}
        <CustomTable
          textAlign='center'
          col={[
            'BMI',
            'Blood Pressure',
            'Glucose',
            'A1C Levels',
            'Total Cholesterol',
            'HDL',
            'LDL',
            'Triglycerides',
            'Waist',
            'Entered By',
            'Created',
            'Action',
          ]}
          page={paginate?.page}
          limit={paginate?.limit}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={12}
              rowsNum={_size(importRequestList) || 5}
            />
          ) : _size(importRequestList) === 0 ? (
            <TableRow>
              <TableCell component='th' scope='row' colSpan={12} align='center'>
                {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
              </TableCell>
            </TableRow>
          ) : (
            _map(importRequestList, (row: any, index: any) => (
              <StyledTableRow key={index}>
                <CustomTableCell>{row?.bmi || 0}</CustomTableCell>

                <CustomTableCell>
                  <Stack>
                    <div>
                      {t('Systolic')}: {row?.systolic || t('No Data Entered')}
                    </div>
                    <div>
                      {t('Diastolic')}: {row?.diastolic || t('No Data Entered')}
                    </div>
                  </Stack>
                </CustomTableCell>
                <CustomTableCell>
                  {row?.blood_glucose || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {row?.alc || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {row?.total_cholesterol || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {row?.hdl || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {row?.ldl || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {row?.triglycerides || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {row?.waist || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>
                  {getUserType(row.source, row.enter_by) ||
                    t('No Data Entered')}
                </CustomTableCell>

                <CustomTableCell width='12%'>
                  {row?.created || t('No Data Entered')}
                </CustomTableCell>
                <CustomTableCell>{getDeleteButton(row)}</CustomTableCell>
              </StyledTableRow>
            ))
          )}
        </CustomTable>
        <ThreeblocksData
          threeblocksData={threeblocksData || defaultThreeblocksData}
        />
      </CardStyled>
      <DeleteConfirmationModal
        openModal={deleteOpen}
        title='Biometric Detail'
        content='Are you sure that you want to delete this biometric detail?'
        loading={loading}
        toggle={handleClose}
        deleteRecord={() => {
          const row = _find(
            importRequestList,
            (item) => item?.id === deleteRowid
          );
          if (row) {
            deleteRow(deleteRowid, row?.frm);
          }
        }}
      />
      <ModalStyled
        title='Print View'
        minWidth={'80vw'}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        closeButton
      >
        <CustomTable
          textAlign='center'
          col={[
            'BMI',
            'Blood Pressure',
            'Glucose',
            'A1C Levels',
            'Total Cholesterol',
            'HDL',
            'LDL',
            'Triglycerides',
            'Waist',
            'Entered by',
            'Created',
          ]}
          page={paginate.page}
          limit={paginate.limit}
          handlePageChange={handlePageChange}
          totalRecords={paginate.total}
          totalPages={paginate.pages}
          pagination={false}
        >
          {_map(importRequestList, (row: any, index: any) => (
            <StyledTableRow key={index}>
              <CustomTableCell>{row?.bmi || 0}</CustomTableCell>

              <CustomTableCell>
                <Stack>
                  <Typography>
                    Systolic: {row?.systolic || t('No Data Entered')}
                  </Typography>
                  <Typography>
                    Diastolic: {row?.diastolic || t('No Data Entered')}
                  </Typography>
                </Stack>
              </CustomTableCell>
              <CustomTableCell>
                {row?.blood_glucose || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {row?.alc || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {row?.total_cholesterol || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {row?.hdl || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {row?.ldl || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {row?.triglycerides || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {row?.waist || t('No Data Entered')}
              </CustomTableCell>
              <CustomTableCell>
                {getUserType(row?.source, row?.enter_by) ||
                  t('No Data Entered')}
              </CustomTableCell>

              <CustomTableCell width='12%'>
                {row?.created || t('No Data Entered')}
              </CustomTableCell>
            </StyledTableRow>
          ))}
        </CustomTable>
      </ModalStyled>
    </UserContainer>
  );
};

export default HelathDataModule;
