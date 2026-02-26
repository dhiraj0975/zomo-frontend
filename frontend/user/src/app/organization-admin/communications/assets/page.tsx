'use client';

import PageContainer from '@/components/Container/pageContainer';
import { Fragment, useEffect, useState } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import CustomTable from '@/components/Table';

import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { CopySvg, DeleteSvg } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import {
  BUTTON_TYPE,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import SearchInput from '@/components/Input/searchInput';
import Image from 'next/image';
import AddAssetsModal from './components/AddAssetsModal';
import {
  assetsPaginate,
  deleteAssets,
} from '@/redux/actions/oragnizationActions/communication';
import { checkImageURL } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import moment from 'moment';
import EmptyTable from '@/components/Table/EmptyTable';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Assets = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communications'],
    },
  });
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [assetsData, setAssetsData] = useState<any>([]);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const router = useRouter();
  const [addModal, setAddModal] = useState(false);
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const tableCol = ['Image', 'Name', 'Updated Date', 'Actions'];
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const formik = useFormik({
    initialValues: {
      searchValue: '',
    },
    onSubmit: (values) => {
      router.replace(
        `${ORG_ROUTE.ASSETS}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    },
  });

  useEffect(() => {
    formik.setFieldValue('searchValue', searchStr);
    refreshData(currentPage, searchStr, currentLimit);
  }, [searchStr, currentPage, currentLimit]);

  const handleFilterReset = () => {
    formik.resetForm();
    router.replace(ORG_ROUTE.ASSETS);
  };

  const handlePageChange = (page: any) => {
    //
  };

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      searchstr: searchStr || '',
    };
    setLoading(true);
    const res = await assetsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setAssetsData(res?.data?.datas);
    } else {
      setAssetsData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };
  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
    setAddModal(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const res = await deleteAssets(deleteQuery, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this Asset?'}
        loading={deleteLoading}
        toggle={handleClose}
        deleteRecord={handleDelete}
      />
      <AddAssetsModal openModal={addModal} toggle={handleClose} />
      <PageContainer
        moduleTitle='Communication'
        pageTitle='Assets Management'
        plugin='Communication'
      >
        <Stack
          direction={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? 'column' : 'row'}
          justifyContent={'space-between'}
          gap={'20px'}
        >
          <Stack
            component={'form'}
            direction={'row'}
            flexWrap={'wrap'}
            width={'100%'}
            gap={'14px'}
            onSubmit={formik.handleSubmit}
          >
            <SearchInput
              formik={formik}
              name={`searchValue`}
              value={formik?.values?.searchValue}
              placeholder='Search'
              closeIcon={false}
              width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
            />
            <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
              <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={'auto'} />
              <Button
                className='outline-primary'
                text={'Clear'}
                onClick={handleFilterReset}
                width={'auto'}
              />
            </Stack>
          </Stack>
          <Button
            width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '112px'}
            minwidth={'fit-content'}
            text={'Add Assets'}
            onClick={() => setAddModal(!addModal)}
          />
        </Stack>
        <CustomTable
          col={tableCol}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader columnNum={_size(tableCol)} rowsNum={LIMIT} />
          ) : _size(assetsData) === 0 ? (
            <EmptyTable colNum={_size(tableCol)} />
          ) : (
            _map(assetsData, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>
                  <Image
                    src={checkImageURL(row.Key) ? row.Key + Date.now() : ''}
                    alt='campaign'
                    width={36}
                    height={36}
                  />
                </TableCell>
                <TableCell>{row.Key}</TableCell>
                <TableCell>
                  {moment(row.LastModified).format('DD-MM-YYYY h:mm a')}
                </TableCell>
                <TableCell width={'200px'}>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<CopySvg />}
                      title='Copy'
                      onClick={() => {
                        setEditId(row.Key);
                      }}
                    />
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setEditId(row.Key);
                        setOpenDeleteModal(!openDeleteModal);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(Assets, modulesAccess.communication);
