'use client';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { DownloadSvg } from '@/images/module';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
} from '@common/constants/defaults';
import WithRole from '@/utils/withRole';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { importUserTableCol } from '@/utils/tableColumns';
import { setPageRoute } from '@common/helpers/defaults';
import { downloadDocumentLink } from '@common/helpers/document';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  importedUserHistoryPaginate,
  importedUserListUndo,
} from '@/redux/actions/oragnizationActions/users';
import { setImportedUsersHistoryList } from '@/redux/slices/organizationSlices/usersSlice';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ImportedUsersHistory = () => {
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'created_date',
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    importedUsersHistoryList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.users);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  useEffect(() => {
    if (_size(list) !== 0 && !refetch) return;
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  const refresh = async (
    page: number,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      org_id: user?.org_id,
      ...sorting,
    };
    setLoading(true);
    const res = await importedUserHistoryPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      dispatch(
        setImportedUsersHistoryList({
          list: res?.data?.list,
          paginate: {
            page: res?.data?.page,
            pages: res?.data?.pages,
            limit: res?.data?.limit,
            total: res?.data?.total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setImportedUsersHistoryList({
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

  const handleUndo = async (id: any) => {
    const payload = {
      org_id: user?.org_id,
      id: id,
    };
    setLoading(true);
    const res = await importedUserListUndo(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      refresh(1);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.IMPORT_USERS_HISTORY,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  return (
    <CustomTable
      col={importUserTableCol}
      limit={paginate.limit}
      page={paginate?.page}
      handlePageChange={handlePageChange}
      totalRecords={paginate?.total}
      totalPages={paginate?.pages}
      pagination={true}
      padding='16px 20px'
    >
      {loading ? (
        <TableRowsLoader
          columnNum={_size(importUserTableCol)}
          rowsNum={LIMIT}
        />
      ) : _size(list) === 0 ? (
        <EmptyTable colNum={_size(importUserTableCol)} />
      ) : (
        _map(list, (row: any, index: number) => {
          const status =
            row?.status == 10
              ? 'Required Mapping'
              : row?.status == 11
              ? 'Request canceled.'
              : row?.status == 0
              ? 'Import is in progress.'
              : 'Completed';
          return (
            <TableRow key={index}>
              <TableCell scope='row' className='white-space-nowrap'>
                {row?.id}
              </TableCell>
              <TableCell>{row?.request_date}</TableCell>
              <TableCell>
                {row?.census_upload_type == 0 ? 'Partial' : 'Full'}
              </TableCell>
              {/* original file */}
              <TableCell>
                {row?.origional_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.origional_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              {/* created file */}
              <TableCell>
                {row?.created_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.created_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              {/* terminated file */}
              <TableCell>
                {row?.terminated_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.terminated_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              {/* updated file */}
              <TableCell>
                {row?.updated_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.updated_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              {/* partial file */}
              <TableCell>
                {row?.partial_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.partial_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              {/* rejected file */}
              <TableCell>
                {row?.rejected_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.rejected_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                {row?.skip_file ? (
                  <Box
                    color={'var(--primary-button-background-color)'}
                    onClick={() =>
                      downloadDocumentLink(
                        row?.skip_file,
                        PRIVATE_BUCKET_IMAGE_TYPE.IMPORT_USER_FILES
                      )
                    }
                  >
                    <DownloadSvg />
                  </Box>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell width={'20%'} className='word-auto-phrase'>
                {row?.file_error ? (
                  row?.file_error
                ) : (
                  <Fragment>
                    <Typography
                      component='span'
                      fontSize={'0.875rem'}
                      color={
                        row?.status == 10
                          ? 'var(--error-text-color)'
                          : 'var(--module-card-light-text-color)'
                      }
                    >
                      {t(status)}
                    </Typography>
                  </Fragment>
                )}
              </TableCell>
              <TableCell>
                {row?.hash && (
                  <Box display={'flex'} gap={'10px'}>
                    {row?.status == 10 ? (
                      <Button
                        text='Do Mapping'
                        width={'fit-content'}
                        onClick={() => {
                          router.push(
                            `${ORG_ROUTE.IMPORT_USERS_HISTORY}/${row?.hash}?type=mapping_data`
                          );
                        }}
                      />
                    ) : row?.status != 11 ? (
                      <Button
                        text='View Mapping'
                        width={'fit-content'}
                        onClick={() => {
                          router.push(
                            `${ORG_ROUTE.IMPORT_USERS_HISTORY}/${row?.hash}?type=view_mapping_data`
                          );
                        }}
                      />
                    ) : (
                      EMPTY_FIELD
                    )}
                    {row.undo ? (
                      <Button
                        text='Undo'
                        width={'fit-content'}
                        onClick={() => handleUndo(row?.hash)}
                      />
                    ) : (
                      NULL
                    )}
                  </Box>
                )}
              </TableCell>
            </TableRow>
          );
        })
      )}
    </CustomTable>
  );
};

export default WithRole(ImportedUsersHistory, modulesAccess.users.census);
