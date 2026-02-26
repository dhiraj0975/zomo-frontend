'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import useMediaQuery from '@mui/material/useMediaQuery';
import Filters from './components/Filters';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import useAuth from '@/contexts/useAuth';
import _find from 'lodash/find';
import useLangTranslation from '@/contexts/useLangTranslation';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _noop from 'lodash/noop';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Link from 'next/link';
import CustomizedSwitch from '@/components/Switch/Switch';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  checkIsFilterEmpty,
  checkRole,
  setPageRoute,
} from '@common/helpers/defaults';
import { downloadFileFromBase64 } from '@common/helpers/document';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import EmptyTable from '@/components/Table/EmptyTable';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import { useTranslation } from '@/contexts/LangContext';
import {
  CleanChatIcon,
  DownloadSvg,
  EditSvg,
  ResetPasswordIcon,
} from '@/images/module';
import { SpouseSvg } from '@/images/header';
import {
  getHealthInstructionData,
  sendFormMail,
} from '@/redux/actions/oragnizationActions/programs';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import _includes from 'lodash/includes';
import {
  upateUsers,
  userDataPaginate,
} from '@/redux/actions/oragnizationActions/users';
import ActionButton from '@/components/Table/actionButton';
import { DownIcon, UpIcon } from '@/images/table/table';
import styled from '@emotion/styled';
import { emailResetPassword } from '@/redux/actions/authActions/auth';
import WithRole from '@/utils/withRole';
import { setUsersList } from '@/redux/slices/organizationSlices/usersSlice';
import Skeleton from '@mui/material/Skeleton';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const CustomTableRow: any = styled(TableRow)<{ bg: string }>`
  background-color: ${({ bg }: any) => `${bg} !important`};
`;

const AllUsers = () => {
  const { addUpdateQuery, getOneQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { t } = useTranslation();
  const router = useRouter();
  const { user, userRole } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { companySettings } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const {
    usersList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.users);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [resetPassModal, setResetPassModal] = useState(false);
  const [cleanChatModal, setCleanChatModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [programSelection, setProgramSelection] =
    useState<string[]>(EMPTY_ARRAY);
  const [recordId, setRecordId] = useState<any>(null);
  const [status, setStatus] = useState(false);
  const dispatch = useDispatch();
  const successToast = useErrorToast('success');
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'first_name',
  });
  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
  const [resetPasswordLoading, setResetPasswordLoading] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const setDefaultFilters = () => {
    const filters: any = {
      filter_by: searchParams.get('search_by') || UNDEFINED,
      search_str: searchParams.get('search') || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      org_id: user.org_id,
      page: newPage || 1,
      limit: limit || LIMIT,
      ...sorting,
      ...filters,
    };
    const res = await userDataPaginate(getPaginationQuery, paginateData);
    if (res?.success === 1) {
      const { list, page, pages, total, limit } = res?.data;
      dispatch(
        setUsersList({
          list,
          paginate: {
            page,
            pages,
            limit,
            total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setUsersList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sortingData,
          refresh: false,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleActivationStatus = async (id: number, status: boolean) => {
    const payload = {
      id: id,
      status: status ? 0 : 1,
    };
    setUpdateLoading(true);
    const res = await upateUsers(addUpdateQuery, payload);

    if (res?.success === 1) {
      handleClose();
      successToast(res?.message);
      refresh(1);
    } else {
      serverErrorToast(res);
    }

    setUpdateLoading(false);
  };

  useEffect(() => {
    setDefaultData();
  }, [user]);

  const setDefaultData = async () => {
    setFormLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
    });
    if (res?.success === 1) {
      if (res?.data) {
        setProgramSelection(res?.data?.program_selection?.split(','));
      }
    } else {
      serverErrorToast(res);
    }
    setFormLoading(false);
  };

  const handlePageChange = (page: any, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.ALL_USERS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleSpouse = (id: number) => {
    router.push(`${ORG_ROUTE.ADD_USERS}/spouse/${id}`);
  };

  const handleClose = () => {
    setResetPassModal(false);
    setCleanChatModal(false);
    setOpenUpdateStatusModal(false);
    setUpdateLoading(false);
    setRecordId(NULL);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      filter_by: values.searchBy?.id || UNDEFINED,
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.push(
      `${ORG_ROUTE.ALL_USERS}${`?search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue) || ''}`}`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.push(ORG_ROUTE.ALL_USERS);
  };

  const handleDownloadPDF = async (user_id: number, form_type: string) => {
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type,
      pdf: 1,
      user_id,
    });
    if (res?.success === 1) {
      if (res?.data) {
        if (res?.data?.pdf && res?.data?.file_name) {
          downloadFileFromBase64(res?.data?.pdf, res?.data?.file_name);
        } else {
          errorToast("File Not Found. Can't Download PDF.");
        }
      }
    } else {
      serverErrorToast(res);
    }
  };

  const handleEmailPDF = async (user_id: number, form_type: string) => {
    const res = await sendFormMail(addUpdateQuery, {
      company_id: user.org_id,
      program_selection: form_type,
      selectedids: user_id?.toString(),
    });
    if (res?.success === 1) {
      if (res?.data) {
        successToast(res.message);
      }
    } else {
      serverErrorToast(res);
    }
  };

  const actionButtons = [
    {
      type: '1',
      text: 'Create PF',
      action: (id: number) => handleDownloadPDF(id, 'Physician'),
    },
    {
      type: '1',
      text: 'Email PF',
      action: (id: number) => handleEmailPDF(id, 'Physician'),
    },
    {
      type: '2',
      text: 'Create DVF',
      action: (id: number) => handleDownloadPDF(id, 'Dentist'),
    },
    {
      type: '2',
      text: 'Email DVF',
      action: (id: number) => handleEmailPDF(id, 'Dentist'),
    },
    {
      type: '3',
      text: 'Create OVF',
      action: (id: number) => handleDownloadPDF(id, 'Optometrist'),
    },
    {
      type: '3',
      text: 'Email OVF',
      action: (id: number) => handleEmailPDF(id, 'Optometrist'),
    },
    {
      type: '4',
      text: 'Create TA',
      action: (id: number) => handleDownloadPDF(id, 'Tobacco'),
    },
    {
      type: '4',
      text: 'Email TA',
      action: (id: number) => handleEmailPDF(id, 'Tobacco'),
    },
  ];

  const handleResetPassword = async (user_id: any) => {
    setResetPasswordLoading(true);
    const res = await emailResetPassword(addUpdateQuery, { user_id: user_id });
    if (res?.success === 1) {
      successToast(res.message);
      setRecordId(NULL);
      setResetPassModal(false);
    } else {
      serverErrorToast(res);
    }
    setResetPasswordLoading(false);
  };

  const getUsersColumns = (userRole: any) => {
    const baseColumns = [
      {
        title: 'All Users',
        style: { width: '85%' },
      },
      {
        title: 'Action',
        style: { width: '5%' },
      },
      {
        title: '',
        style: { width: '5%' },
      },
    ];

    if (userRole !== ROLE.CHAMPION) {
      baseColumns.splice(1, 0, {
        title: 'Status',
        style: { width: '5%' },
      });
    }

    return baseColumns;
  };

  const userColumns = getUsersColumns(userRole);

  return (
    <Fragment>
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to change status for this user?'
          action={() => {
            handleActivationStatus(recordId, status);
          }}
        />
      )}
      {resetPassModal && (
        <ConfirmationModal
          openModal={resetPassModal}
          title='Reset Password'
          loading={resetPasswordLoading}
          toggle={handleClose}
          description='Are you sure that you want to reset password for this user?'
          action={() => {
            handleResetPassword(recordId);
          }}
        />
      )}
      {cleanChatModal && (
        <ConfirmationModal
          openModal={cleanChatModal}
          title='Clean Chat'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to clean chat for this user?'
          action={_noop}
        />
      )}
      <PageContainer moduleTitle='Users' pageTitle='Manage Users'>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={'space-between'}
          gap={'16px'}
        >
          <Filters
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
          {checkRole([ROLE.ORGANIZATION_ADMIN], userRole) && (
            <Button
              onClick={() => {
                router.push(ORG_ROUTE.ADD_USERS);
              }}
              minwidth={isMobile ? '100%' : 'fit-content'}
              text='Add Users'
            />
          )}
        </Stack>

        <CustomTable
          col={userColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          limit={paginate?.limit}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={_size(list) === 0 ? false : true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(userColumns)}
              rowsNum={paginate.limit}
            />
          ) : _size(list) === 0 ? (
            <EmptyTable colNum={_size(userColumns)} />
          ) : (
            _map(list, (row: any, index: number) => (
              <Fragment key={row.id}>
                <CustomTableRow
                  bg={
                    (index + 1) % 2 === 0
                      ? 'transparent'
                      : 'var(--table-background-color)'
                  }
                  className='cursor-pointer'
                >
                  <TableCell
                    scope='row'
                    onClick={() => {
                      setOpenCollapsibleRow(
                        openCollapsibleRow === row?.id ? false : row?.id
                      );
                    }}
                  >
                    <Stack direction='column' gap={'14px'}>
                      <Box display={'inline-flex'}>
                        <Link
                          onClick={(event) => {
                            event?.stopPropagation();
                          }}
                          href={`${ORG_ROUTE.EDIT_USER}/${row?.id}`}
                        >
                          <Typography
                            variant='caption'
                            fontWeight={400}
                            color='var(--link-color)'
                          >
                            {row.full_name}
                          </Typography>
                        </Link>
                      </Box>

                      <Stack
                        direction='row'
                        alignItems='center'
                        flexWrap='wrap'
                        columnGap={'3rem'}
                        rowGap={'1rem'}
                      >
                        <Box
                          minWidth={{ xl: 250, lg: 225 }}
                          maxWidth={{ xl: 250, lg: 225 }}
                        >
                          <Typography
                            component={'p'}
                            variant='caption'
                            color='var(--placeholder-text-color)'
                          >
                            {`${t('Username')} : `}
                            <Typography
                              variant='caption1'
                              color='var(--body-text-color)'
                            >
                              {row.username}
                            </Typography>
                          </Typography>
                        </Box>
                        <Box
                          minWidth={{ xl: 225, lg: 200 }}
                          maxWidth={{ xl: 225, lg: 200 }}
                        >
                          <Typography
                            component={'p'}
                            variant='caption'
                            color='var(--placeholder-text-color)'
                          >
                            {`${t('User ID')} : `}
                            <Typography
                              variant='caption1'
                              color='var(--body-text-color)'
                            >
                              {row.code}
                            </Typography>
                          </Typography>
                        </Box>
                        <Box
                          minWidth={{ xl: 225, lg: 200 }}
                          maxWidth={{ xl: 225, lg: 200 }}
                        >
                          <Typography
                            component={'p'}
                            variant='caption'
                            color='var(--placeholder-text-color)'
                          >
                            {`${t('Role')} : `}
                            <Typography
                              variant='caption1'
                              color='var(--body-text-color)'
                            >
                              {row.role?.id === ROLE.SPOUSE &&
                              companySettings?.spouse_option === 1
                                ? t('Spouse / Domestic Partner')
                                : row?.role?.title}
                            </Typography>
                          </Typography>
                        </Box>
                        <Box
                          minWidth={{ xl: 225, lg: 200 }}
                          maxWidth={{ xl: 225, lg: 200 }}
                        >
                          <Typography
                            component={'p'}
                            variant='caption'
                            color='var(--placeholder-text-color)'
                          >
                            {`${t('Active')} : `}
                            <Typography
                              variant='caption1'
                              color='var(--body-text-color)'
                            >
                              {row.status ? 'Yes' : 'No'}
                            </Typography>
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>
                  </TableCell>
                  {userRole !== ROLE.CHAMPION && (
                    <TableCell>
                      <CustomizedSwitch
                        defaultChecked={row?.status === 1 ? true : false}
                        onChange={() => {
                          setRecordId(row.id);
                          setStatus(row.status);
                          setOpenUpdateStatusModal(!updateStatusModal);
                        }}
                      />
                    </TableCell>
                  )}
                  <TableCell>
                    <ActionButton
                      title='Edit'
                      link={`${ORG_ROUTE.EDIT_USER}/${row?.id}`}
                      icon={<EditSvg />}
                      mr='0'
                    />
                  </TableCell>
                  <TableCell>
                    {(row.role?.id === ROLE.REGISTERED ||
                      row.role?.id === ROLE.SPOUSE) && (
                      <ActionButton
                        icon={
                          row?.id === openCollapsibleRow ? (
                            <UpIcon />
                          ) : (
                            <DownIcon />
                          )
                        }
                        title={
                          row?.id === openCollapsibleRow ? 'Collapse' : 'Expand'
                        }
                        onClick={() =>
                          setOpenCollapsibleRow(
                            openCollapsibleRow === row?.id ? false : row?.id
                          )
                        }
                      />
                    )}
                  </TableCell>
                </CustomTableRow>
                <CustomTableRow
                  bg={
                    (index + 1) % 2 === 0
                      ? 'transparent'
                      : 'var(--table-background-color)'
                  }
                >
                  <TableCell
                    colSpan={1}
                    sx={{
                      paddingBottom: '0 !important',
                      paddingTop: '0 !important',
                    }}
                  >
                    <Collapse
                      in={row?.id === openCollapsibleRow}
                      timeout='auto'
                      unmountOnExit
                    >
                      {(row?.role?.id === ROLE.REGISTERED ||
                        row?.role?.id === ROLE.SPOUSE) && (
                        <Stack
                          direction={'row'}
                          flexWrap={'wrap'}
                          margin='0 0 20px 0'
                          columnGap={'20px'}
                          rowGap={'20px'}
                        >
                          {_map(actionButtons, (action, index) => {
                            if (formLoading) {
                              return (
                                <Skeleton key={index} width={115} height={42} />
                              );
                            }
                            return (
                              programSelection.includes(action.type) && (
                                <Button
                                  key={index}
                                  width={'auto'}
                                  className='outline-primary'
                                  text={action.text}
                                  startIcon={<DownloadSvg />}
                                  padding={'6px 15px'}
                                  radius={6}
                                  onClick={() => {
                                    action.action(row.id);
                                  }}
                                  disabled={row?.status === 1 ? false : true}
                                />
                              )
                            );
                          })}
                          <Button
                            width={'auto'}
                            className='outline-primary'
                            text={'Reset Password'}
                            startIcon={<ResetPasswordIcon />}
                            padding={'6px 15px'}
                            radius={6}
                            onClick={() => {
                              setRecordId(row.id);
                              setResetPassModal(true);
                            }}
                          />
                          <Button
                            width={'auto'}
                            className='outline-primary'
                            text={'Clean Chat'}
                            startIcon={<CleanChatIcon />}
                            padding={'6px 15px'}
                            radius={6}
                            onClick={() => {
                              setRecordId(row.id);
                              setCleanChatModal(true);
                            }}
                          />
                          {row?.role?.id === ROLE.REGISTERED &&
                            !row?.spouse && (
                              <Button
                                width={'auto'}
                                className='outline-primary'
                                text={'Add Spouse'}
                                startIcon={<SpouseSvg />}
                                padding={'6px 15px'}
                                radius={6}
                                onClick={() => {
                                  handleSpouse(row.id);
                                }}
                              />
                            )}
                        </Stack>
                      )}
                    </Collapse>
                  </TableCell>
                  <TableCell sx={{ padding: '0 !important' }} colSpan={3} />
                </CustomTableRow>
              </Fragment>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(AllUsers, modulesAccess.users.users);
