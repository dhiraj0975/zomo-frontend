'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { challengeIcons } from '@common/mocks/challenges';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  BUTTON_TYPE,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import StyledDropZone from '@/components/DropZone';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import Input from '@/components/Input';
import Button from '@/components/Button';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  createGroup,
  deleteGroup,
  groupPaginate,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomTable from '@/components/Table';
import { setPageRoute } from '@common/helpers/defaults';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { activateGroupsColumns } from '@/utils/tableColumns';
import ChallengesIcon from '@/components/ChallengesIcon';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const IconBox = styled(Stack)`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 1px solid var(--box-input-border-color);

  & svg {
    width: 25px;
    height: 25px;
    fill: var(--box-input-border-color);
  }

  &:hover {
    background-color: var(--primary-button-back-opacity);
    border-color: var(--primary-button-back-opacity);

    & svg {
      fill: var(--primary-button-background-color);
    }
  }

  &&.active-stock-icon {
    background-color: var(--primary-button-background-color);
    border-color: var(--primary-button-background-color);

    & svg {
      fill: var(--white-color);
    }
  }
`;

const AddGroup = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paginateLoading, setPaginateLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [groupList, setGroupList] = useState<any>([]);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: EMPTY_STRING,
      logo: challengeIcons[0],
    },
    validationSchema: Yup.object().shape({
      name: Yup.string()
        .matches(
          /^[a-z0-9 #$'!_@?-]*$/i,
          "This field must be alphanumeric and only some special characters like #$'!_@?-"
        )
        .required('Please enter group name'),
      logo: Yup.mixed().required('Please select an icon'),
    }),
    onSubmit: (values) => {
      handleCreateGroup(values);
    },
  });

  const handleCreateGroup = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('schedule_id', JSON.stringify(scheduleId));
    formData.append('org_id', user.org_id);
    formData.append('name', values.name);
    if (values.logo?.id) {
      formData.append('logo', values.logo?.id);
    }
    if (values.logo?.file) {
      formData.append('logo', values.logo?.file);
    }

    const res = await createGroup(addUpdateQuery, formData);
    if (res?.success === 1) {
      formik.resetForm();
      successToast(res?.message);
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  // table

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.ADD_GROUP}/${scheduleId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (page: any, limit: any = paginate.limit) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
    };
    setPaginateLoading(true);
    const res = await groupPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setGroupList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setGroupList(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const payload = {
      id: deleteRecord?.['id'],
      schedule_id: scheduleId,
    };
    const res = await deleteGroup(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
    setOpenDeleteModal(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setDeleteRecord(NULL);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Create a groups'
      plugin='Challenge'
    >
      {/*  Create Group */}
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Input formik={formik} name='name' label='Group Name' required />
        <Grid container alignItems='center' spacing={2.5} marginBottom={3}>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
            <Typography color={'var(--placeholder-text-color)'} mb={1}>
              {t('Select a Logo')}
            </Typography>
            <ChallengesIcon
              iconId={formik?.values?.logo?.['id']}
              onClick={(list: any) => formik.setFieldValue('logo', list)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
            <Typography variant='body2' fontWeight={600} textAlign='center'>
              {t('OR')}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
            <StyledDropZone
              label='Upload A Logo'
              minWidth={'100%'}
              accept={{
                'image/*': ['.png', '.jpg', '.jpeg'],
              }}
              helperText='(Maximum file size: 2 MB)'
              fileSize={2}
              uploadedFile={formik.values.logo}
              uploadFile={(file: any) => formik.setFieldValue('logo', file)}
              isDragActive={true}
              fileTypeError={
                'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
              }
              errorToastMsg={
                'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
              }
            />
          </Grid>
        </Grid>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save And Add Another Group'}
          />
          {_size(groupList) !== 0 && (
            <Button
              type={BUTTON_TYPE.BUTTON}
              onClick={() => {
                router.replace(`${ORG_ROUTE.ADD_TEAM}/${scheduleId}`);
              }}
              minwidth={'fit-content'}
              padding={'6px 15px'}
              text={'Next'}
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
      </Stack>

      {/* group listing */}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this group?'
          loading={deleteLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {_size(groupList) !== 0 && (
        <CustomTable
          col={activateGroupsColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(activateGroupsColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(groupList) === 0 ? (
            <EmptyTable colNum={_size(activateGroupsColumns)} />
          ) : (
            _map(groupList, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.created_date || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setDeleteRecord(row);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      )}
    </PageContainer>
  );
};

export default WithRole(AddGroup, modulesAccess.challenges);
