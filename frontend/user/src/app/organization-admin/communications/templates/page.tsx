'use client';

import PageContainer from '@/components/Container/pageContainer';
import { Fragment, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Button from '@/components/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import CustomTable from '@/components/Table';

import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { CopySvg, DeleteSvg, EditSvg, ViewSvg } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import {
  EMPTY_STRING,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import Filter from './components/Filter';
import CustomizedSwitch from '@/components/Switch/Switch';
import AddTemplateModal from './components/AddTemplateModal';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { setPageRoute, getRowNumber } from '@common/helpers/defaults';
import useAuth from '@/contexts/useAuth';
import {
  copyTemplate,
  templatesPaginate,
  templatesStatusUpdate,
} from '@/redux/actions/oragnizationActions/communication';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import { useTranslation } from '@/contexts/LangContext';
import ViewModal from './components/ViewModal';
import _find from 'lodash/find';
import { communicationCheckList } from '@common/mocks/communication';
import EmptyTable from '@/components/Table/EmptyTable';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const CommunicationTemplates = () => {
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communications'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [updatedStatus, setUpdatedStatus] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const router = useRouter();
  const [templatesData, setTemplatesData] = useState<any>([]);
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [viewData, setViewData] = useState<any>(null);
  const [copyModal, setCopyModal] = useState(false);
  const [copyLoading, setCopyLoading] = useState(false);

  // search
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const type: any = searchParams.get('type');
  const status: any = searchParams.get('status');
  const templateType: any = searchParams.get('templateType');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const tableCol = [
    'Sr.no',
    'Title',
    'Type',
    'Template Type',
    'Status',
    'Actions',
  ];

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.TEMPLATES,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  useEffect(() => {
    const filter = {
      search_str: searchStr || EMPTY_STRING,
      type: type
        ? _find(communicationCheckList.typeList, (o) => o.id == type)?.id
        : UNDEFINED,
      status: status
        ? _find(communicationCheckList.statusList, (o) => o.id == status)?.id
        : UNDEFINED,
      temp_type: templateType
        ? _find(
            communicationCheckList.templateTypeList,
            (o) => o.id == templateType
          )?.id
        : UNDEFINED,
    };

    refreshData(currentPage, filter, currentLimit);
  }, [currentPage, currentLimit, searchStr, type, status, templateType]);

  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
    setAddModal(false);
    setOpenUpdateStatusModal(false);
    setViewModal(false);
    setCopyModal(false);
  };

  const refreshData = async (
    page: any,
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      for_org_id: user.org_id,
      page,
      limit,
      ...filter,
    };
    setLoading(true);
    const res = await templatesPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setTemplatesData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setTemplatesData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleStatusUpdate = async (status: number) => {
    setUpdateLoading(true);

    const payload = {
      id: editId,
      org_id: user.org_id,
      status,
    };

    const res = await templatesStatusUpdate(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleCopyTemplate = async (id: any) => {
    setCopyLoading(true);
    const payload = {
      id: id,
    };
    const res = await copyTemplate(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(1, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setCopyLoading(false);
  };

  const templateTypeText = (type: any) => {
    if (type === 1) {
      return t('Regular');
    } else if (type === 2) {
      return t('System Messages');
    } else if (type === 3) {
      return t('Challenge');
    } else if (type === 4) {
      return t('Incentive');
    } else if (type === 5) {
      return t('Quiz');
    } else if (type === 6) {
      return t('Event');
    } else if (type === 7) {
      return t('Common Challenge');
    } else {
      return t('-');
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this template?'}
        loading={updateLoading}
        toggle={handleClose}
        deleteRecord={() => handleStatusUpdate(2)}
      />
      {addModal && (
        <AddTemplateModal
          openModal={addModal}
          toggle={handleClose}
          editId={editId}
        />
      )}
      {viewModal && (
        <ViewModal open={viewModal} close={handleClose} data={viewData} />
      )}
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to change status?'
          action={() => handleStatusUpdate(updatedStatus)}
        />
      )}
      {copyModal && (
        <ConfirmationModal
          openModal={copyModal}
          title='Copy Template'
          loading={copyLoading}
          toggle={handleClose}
          description='Are you sure that you want to copy?'
          action={() => handleCopyTemplate(editId)}
        />
      )}
      <PageContainer
        moduleTitle='Communication'
        pageTitle='Templates'
        plugin='Communication'
      >
        <Stack
          direction={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? 'column' : 'row'}
          justifyContent={'space-between'}
          gap={'20px'}
        >
          <Filter />
          <Button text={'Create'} onClick={() => setAddModal(!addModal)} />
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
          ) : _size(templatesData) === 0 ? (
            <EmptyTable colNum={_size(tableCol)} />
          ) : (
            _map(templatesData, (row, index) => (
              <TableRow key={row.id}>
                <TableCell width={'100px'}>
                  {getRowNumber(index, paginate.page, paginate.limit)}
                </TableCell>
                <TableCell>{row.subject}</TableCell>
                <TableCell>
                  {row.go_type === 1 ? t('Org Specific') : t('Global')}
                </TableCell>
                <TableCell>{templateTypeText(row.temp_type)}</TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setEditId(row.id);
                      setUpdatedStatus(row.status === 1 ? 0 : 1);
                      setOpenUpdateStatusModal(!updateStatusModal);
                    }}
                    disabled={row.go_type === 1 ? false : true}
                  />
                </TableCell>
                <TableCell width={'200px'}>
                  <Stack direction={'row'}>
                    {row.go_type === 1 && (
                      <Fragment>
                        <ActionButton
                          icon={<DeleteSvg />}
                          title='Delete'
                          onClick={() => {
                            setEditId(row.id);
                            setOpenDeleteModal(!openDeleteModal);
                          }}
                        />
                        <ActionButton
                          icon={<EditSvg />}
                          title='Edit'
                          onClick={() => {
                            setEditId(row.id);
                            setAddModal(!addModal);
                          }}
                        />
                      </Fragment>
                    )}
                    <ActionButton
                      icon={<CopySvg />}
                      title='Copy'
                      onClick={() => {
                        setCopyModal(!copyModal);
                        setEditId(row.id);
                      }}
                    />
                    <ActionButton
                      icon={<ViewSvg />}
                      title='View'
                      onClick={() => {
                        setViewData(row.template_content);
                        setViewModal(!viewModal);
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

export default WithRole(CommunicationTemplates, modulesAccess.communication);
