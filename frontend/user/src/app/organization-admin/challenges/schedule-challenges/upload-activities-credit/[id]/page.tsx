'use client';

import * as Yup from 'yup';
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import clsx from 'clsx';
import {
  PRIVATE_BUCKET_IMAGE_TYPE,
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  DATE_FORMATE,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import { useFormik } from 'formik';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _noop from 'lodash/noop';
import ActionButton from '@/components/Table/actionButton';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  uploadActivitiesCensus,
  uploadedActivitiesPaginate,
  downloadCustomPointTemplate,
  importedPointsListUndo,
  requestedPointsDelete,
} from '@/redux/actions/oragnizationActions/Challenges';
import Filter from './Filters';
import useAuth from '@/contexts/useAuth';
import { setPageRoute } from '@common/helpers/defaults';
import Link from 'next/link';
import FileUpload from '@/components/FileUplaod';
import { importedPointColumns } from '@/utils/tableColumns';
import {
  downloadXLSXFile,
  downloadDocumentLink,
} from '@common/helpers/document';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { modulesAccess } from '@/utils/allowRoles';
import { DeleteSvg, DownloadSvg, BackSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { RootState, useSelector } from '@/redux/store';

const UploadActivitiesCredit = () => {
  const { addUpdateQuery, getPaginationQuery, getOneQuery, deleteQuery } =
    useApiQueries();

  const params = useParams<{
    id: string;
  }>();
  const scheduleId = params?.id ? parseInt(params?.id) : NULL;

  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [downloadTemplateLoading, setDownloadTemplateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);

  const [uploadedActivities, setUploadedActivities] =
    useState<any>(EMPTY_ARRAY);

  const formik = useFormik({
    initialValues: {
      pointimport: NULL,
    },
    validationSchema: Yup.object().shape({
      pointimport: Yup.mixed().required('File is required.'),
    }),
    onSubmit: async (values: any) => {
      setUploadLoading(true);
      const formData = new FormData();
      if (values.pointimport) {
        formData.append('file', values.pointimport.file);
      }
      formData.append('schedule_id', JSON.stringify(scheduleId));
      formData.append('org_id', user.org_id);
      formData.append('user_id', user.id);
      const res = await uploadActivitiesCensus(addUpdateQuery, formData);
      if (res?.success === 1) {
        formik.resetForm();
        successToast(res?.message);
        router.push(
          `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}/${res?.data?.hash}?type=mapping_data`
        );
      } else {
        serverErrorToast(res);
      }
      setUploadLoading(false);
    },
  });

  const refreshData = async (
    page: any,
    filters?: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      page,
      limit,
      order: 'DESC',
      order_by: 'id',
      schedule_id: scheduleId,
      ...filters,
    };
    setLoading(true);
    const res = await uploadedActivitiesPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setUploadedActivities(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setUploadedActivities(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
      request_date: searchParams.get('request_date')
        ? moment(searchParams.get('request_date')).format(
            DATE_FORMATE.YYYY_MM_DD
          )
        : UNDEFINED,
    };
    const isEmpty = Object.values(filters).every(
      (values) => values === UNDEFINED
    );
    if (!isEmpty) {
      setFiltersFlag(true);
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    refreshData(currentPage, setDefaultFilters(), currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const setFilters = (data: any) => {
    refreshData(1, data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };
  const resetFilters = () => {
    if (filtersFlag) {
      refreshData(1);
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  const downloadTemplate = async () => {
    setDownloadTemplateLoading(true);
    const response = await downloadCustomPointTemplate(getOneQuery, {
      schedule_id: scheduleId,
      org_id: user?.org_id,
    });
    if (response?.success === 1) {
      downloadXLSXFile(
        response?.data?.excel_data,
        response?.data?.sheet_name,
        response?.data?.extension
      );
    } else {
      serverErrorToast(response);
    }
    setDownloadTemplateLoading(false);
  };

  const handleUndo = async (id: any) => {
    const payload = {
      org_id: user?.org_id,
      hash: id,
    };
    setLoading(true);
    const res = await importedPointsListUndo(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, filtersData, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setEditId(NULL);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
    };

    const res = await requestedPointsDelete(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res.message);
      handleClose();
      // if (_size(uploadedActivities) === 1)
      refreshData(
        currentPage !== 1 && _size(uploadedActivities) === 1
          ? currentPage - 1
          : currentPage,
        filtersData,
        currentLimit
      );
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this point?'
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      <PageContainer
        moduleTitle='Challenge'
        pageTitle='Upload Activities Credit'
        plugin='Challenge'
        startIcon={
          <IconButtonStyled
            onClick={() => {
              router.push(
                `${ORG_ROUTE.SCHEDULE_CHALLENGES}${
                  tableFilter.scheduleChallenge || EMPTY_STRING
                }`
              );
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
        <Typography>
          {t(
            'Upload a miles for users. This spreadsheet will contain user and mile information necessary to give a mile for specific activity.'
          )}
        </Typography>
        <Typography>
          {t('To do this now')}{' '}
          <Typography
            component={'span'}
            className={clsx(
              'cursor-pointer',
              downloadTemplateLoading && 'loading-text'
            )}
            color={'var(--link-color)'}
            onClick={() => !downloadTemplateLoading && downloadTemplate()}
          >
            {t(
              downloadTemplateLoading
                ? 'Downloading Template'
                : 'Download A Mile Census Spreadsheet Template.'
            )}
          </Typography>
        </Typography>
        <Typography>
          {t(
            'If you experience any issues during the upload of the spreadsheet, please refer to the'
          )}{' '}
          <Link
            href={`${ORG_ROUTE.ERROR_REPORTING}?from=miles_upload`}
            color={'var(--link-color)'}
          >
            {t('Error Reporting Manager')}
          </Link>{' '}
          {t('for a list of possible reasons')}
        </Typography>

        <FileUpload
          label='Attach Document'
          accept={['.xls', '.xlsx', '.csv']}
          helperText='(.xls, .xlsx and .csv spreadsheet file only)'
          uploadedFile={formik.values.pointimport}
          uploadFile={(file: any) => formik.setFieldValue('pointimport', file)}
          fileTypeError='Invalid file extension.'
          error={formik.touched.pointimport && formik.errors.pointimport}
        />

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          {formik.values.pointimport && (
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={uploadLoading}
              formik={formik}
              effect='progress'
              onClick={formik.handleSubmit}
              text='Save'
              width={119}
            />
          )}
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
            }}
          />
        </Stack>
      </PageContainer>

      <PageContainer moduleTitle='' pageTitle='' plugin='Challenge'>
        <Filter
          scheduleId={scheduleId}
          filtersFlag={filtersFlag}
          reset={resetFilters}
          apply={setFilters}
        />
        <CustomTable
          col={importedPointColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(importedPointColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(uploadedActivities) === 0 ? (
            <EmptyTable colNum={_size(importedPointColumns)} />
          ) : (
            _map(uploadedActivities, (row) => {
              const status =
                row?.status == 0
                  ? 'Required Mapping'
                  : row?.status == 4
                  ? 'Request Canceled'
                  : row?.status == 3
                  ? 'Complete Import'
                  : row?.status == 5
                  ? 'Import is in progress'
                  : 'Completed';
              return (
                <TableRow key={row.id}>
                  <TableCell scope='row' className='white-space-nowrap'>
                    {row.id}
                  </TableCell>
                  <TableCell className='white-space-nowrap'>
                    {row.request_date}
                  </TableCell>
                  {/* original file */}
                  <TableCell align='center'>
                    {row?.origional_file ? (
                      <Box
                        className='cursor-pointer'
                        color={'var(--primary-button-background-color)'}
                        onClick={() =>
                          downloadDocumentLink(
                            row?.origional_file,
                            PRIVATE_BUCKET_IMAGE_TYPE.INCENTIVE_POINT_UPLOAD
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
                  <TableCell align='center'>
                    {row?.created_file ? (
                      <Box
                        className='cursor-pointer'
                        color={'var(--primary-button-background-color)'}
                        onClick={() =>
                          downloadDocumentLink(
                            row?.created_file,
                            PRIVATE_BUCKET_IMAGE_TYPE.INCENTIVE_POINT_UPLOAD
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
                  <TableCell align='center'>
                    {row?.rejected_file ? (
                      <Box
                        className='cursor-pointer'
                        color={'var(--primary-button-background-color)'}
                        onClick={() =>
                          downloadDocumentLink(
                            row?.rejected_file,
                            PRIVATE_BUCKET_IMAGE_TYPE.INCENTIVE_POINT_UPLOAD
                          )
                        }
                      >
                        <DownloadSvg />
                      </Box>
                    ) : (
                      EMPTY_FIELD
                    )}
                  </TableCell>
                  <TableCell className='white-space-nowrap'>
                    {row?.file_error ? (
                      row?.file_error
                    ) : (
                      <Fragment>{t(status)}</Fragment>
                    )}
                  </TableCell>
                  <TableCell>
                    <Stack
                      direction={'row'}
                      gap={1.75}
                      justifyContent={'space-between'}
                      alignItems={'center'}
                    >
                      <Stack direction={'row'}>
                        {/* {row?.status == 1 && (
                          <ActionButton
                            icon={<ViewSvg />}
                            title='View Imported Points'
                            link={`${ORG_ROUTE.IMPORTED_POINT_CENSUS}/${row.id}`}
                          />
                        )} */}
                        <ActionButton
                          icon={<DeleteSvg />}
                          title='Delete'
                          onClick={() => {
                            setEditId(row.id);
                            setOpenDeleteModal(!openDeleteModal);
                          }}
                          mr='0'
                        />
                      </Stack>
                      {row?.hash && (
                        <Stack direction={'row'} gap={1.75}>
                          {row?.created_file && row?.status === 1 && (
                            <Button
                              text='Undo'
                              width={'fit-content'}
                              onClick={() => handleUndo(row?.hash)}
                            />
                          )}
                          {row?.status == 0 ? (
                            <Button
                              text='Do Mapping'
                              minwidth={'125px'}
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}/${row?.hash}?type=mapping_data`
                                );
                              }}
                            />
                          ) : row?.status == 3 ? (
                            <Button
                              text='Complete Mapping'
                              minwidth={'fit-content'}
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}/${row?.hash}?type=show_mapping_data`
                                );
                              }}
                            />
                          ) : row?.status != 4 ? (
                            <Button
                              text='View Mapping'
                              minwidth={'125px'}
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}/${row?.hash}?type=view_mapping_data`
                                );
                              }}
                            />
                          ) : (
                            NULL
                          )}
                        </Stack>
                      )}
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(UploadActivitiesCredit, modulesAccess.challenges);
