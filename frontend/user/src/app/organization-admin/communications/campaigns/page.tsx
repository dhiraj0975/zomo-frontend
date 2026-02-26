'use client';

import PageContainer from '@/components/Container/pageContainer';
import { Fragment, useEffect, useState } from 'react';
import Filter from './components/Filter';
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
import { CopySvg, DeleteSvg, EditSvg } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useRouter, useSearchParams } from 'next/navigation';
import ChipStyled from '@/components/Chip';
import Typography from '@mui/material/Typography';
import { ORG_ROUTE } from '@/utils/routeConstant';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import {
  EMPTY_STRING,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { MailSvg, PauseSvg } from '@/images/module/communication';
import useAuth from '@/contexts/useAuth';
import {
  campaignsPaginate,
  updateCampaignStatus,
} from '@/redux/actions/oragnizationActions/communication';
import { useServerToast } from '@/utils/serverError';
import { setPageRoute, getRowNumber } from '@common/helpers/defaults';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import _find from 'lodash/find';
import { communicationCheckList } from '@common/mocks/communication';
import { getCampaignStore, setCampaignStore } from '@/utils/localStorage';
import moment from 'moment-timezone';
import EmptyTable from '@/components/Table/EmptyTable';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Communication = () => {
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communications'],
    },
  });
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openPauseModal, setOpenPauseModal] = useState(false);
  const [editId, setEditId] = useState<any>(NULL);
  const router = useRouter();
  const [campaignData, setCampaignData] = useState<any>([]);
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const date: any = searchParams.get('date');
  const status: any = searchParams.get('status');
  const created_by: any = searchParams.get('created_by');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const serverErrorToast = useServerToast();

  const campaignTable = [
    'Sr.no',
    'Campaign Name',
    'Status',
    'Created By',
    'Actions',
  ];

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.CAMPAIGN,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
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
    const res = await campaignsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setCampaignData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
      if (_size(res?.data?.createdByList) > 0) {
        setCampaignStore(res?.data?.createdByList);
      }
    } else {
      setCampaignData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    const filter = {
      search_str: searchStr || EMPTY_STRING,
      date: date || EMPTY_STRING,
      status: status
        ? _find(
            communicationCheckList.campaignStatusList,
            (o) => o.id == status
          )?.id
        : UNDEFINED,
      created_by: created_by
        ? _find(getCampaignStore(), (o) => o.id == created_by)?.id
        : UNDEFINED,
    };

    refreshData(currentPage, filter, currentLimit);
  }, [currentPage, currentLimit, searchStr, date, status, created_by]);

  const handleClose = () => {
    setEditId(NULL);
    setOpenDeleteModal(false);
    setOpenPauseModal(false);
  };

  const handleStatusChange = async (type: number) => {
    const payload = {
      ...editId,
      status: type,
    };
    const res = await updateCampaignStatus(addUpdateQuery, payload);
    if (res?.success === 1) {
      refreshData(
        currentPage,
        {
          search_str: searchStr || EMPTY_STRING,
          date: date || EMPTY_STRING,
          status: Number(status) || EMPTY_STRING,
          created_by: Number(created_by) || EMPTY_STRING,
        },
        currentLimit
      );
      handleClose();
    } else {
      serverErrorToast(res);
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this campaign?'}
        toggle={handleClose}
        deleteRecord={() => handleStatusChange(2)}
      />
      <ConfirmationModal
        openModal={openPauseModal}
        title={'Pause Campaign'}
        toggle={handleClose}
        description='Are you sure you want to Pause the campaign?'
        action={() => handleStatusChange(3)}
      />
      <PageContainer
        moduleTitle='Communication'
        pageTitle='Campaigns'
        plugin='Communication'
      >
        <Stack
          direction={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? 'column' : 'row'}
          justifyContent={'space-between'}
          gap={'20px'}
        >
          <Filter />
          <Button
            width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 150}
            text={'Create Campaign'}
            onClick={() => router.push(ORG_ROUTE.CREATE_CAMPAIGN)}
          />
        </Stack>
        <CustomTable
          col={campaignTable}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader columnNum={_size(campaignTable)} rowsNum={LIMIT} />
          ) : _size(campaignData) === 0 ? (
            <EmptyTable colNum={_size(campaignTable)} />
          ) : (
            _map(campaignData, (row, index) => (
              <TableRow key={row.id}>
                <TableCell width={'100px'}>
                  {getRowNumber(index, paginate.page, paginate.limit)}
                </TableCell>
                <TableCell>
                  <Stack gap={'2px'}>
                    {row.campaign_title}
                    {row.schedule_datetime && (
                      <Typography
                        variant='caption'
                        color={'var(--placeholder-text-color)'}
                      >
                        {`${moment
                          .tz(row.schedule_datetime, row.timezone)
                          .format('DD-MM-YYYY hh:mm a')} (${row.timezone})`}
                      </Typography>
                    )}
                  </Stack>
                </TableCell>
                <TableCell>
                  <ChipStyled
                    className={
                      row?.request_status === 1
                        ? 'pending'
                        : row?.request_status === 2
                        ? 'completed'
                        : row?.request_status === 4
                        ? 'Flip-to-Learn-More'
                        : row?.request_status === 6
                        ? 'not-approved'
                        : row?.request_status === 7
                        ? 'pending'
                        : row?.request_status === 3
                        ? 'pending'
                        : 'not-approved'
                    }
                    label={
                      row?.request_status === 1
                        ? 'In Progress'
                        : row?.request_status === 2
                        ? 'Complete'
                        : row?.request_status === 4
                        ? 'Draft'
                        : row?.request_status === 6
                        ? 'Rejected'
                        : row?.request_status === 7
                        ? 'Get in approval'
                        : row?.request_status === 3
                        ? 'Pause'
                        : 'Pending'
                    }
                  />
                </TableCell>
                <TableCell>
                  {_find(getCampaignStore(), { id: row.created_by })?.name ||
                    '-'}
                </TableCell>
                <TableCell width={'200px'}>
                  <Stack direction={'row'}>
                    {row.request_status === 1 && (
                      <ActionButton
                        icon={<PauseSvg />}
                        title='Pause'
                        onClick={() => {
                          setEditId({ id: row.id, hash: row.hash });
                          setOpenPauseModal(!openPauseModal);
                        }}
                      />
                    )}
                    {(row.request_status === 0 ||
                      row.request_status === 3 ||
                      row.request_status === 4) && (
                      <ActionButton
                        icon={<EditSvg />}
                        title='Edit'
                        link={`${ORG_ROUTE.CREATE_CAMPAIGN}/${row.id}/${row.hash}`}
                      />
                    )}
                    {(row.request_status === 0 || row.request_status === 4) && (
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => {
                          setEditId({ id: row.id, hash: row.hash });
                          setOpenDeleteModal(!openDeleteModal);
                        }}
                      />
                    )}
                    <ActionButton
                      icon={<CopySvg />}
                      title='Copy'
                      onClick={() => {
                        setEditId({ id: row.id, hash: row.hash });
                      }}
                    />
                    <ActionButton
                      icon={<MailSvg />}
                      title='View'
                      onClick={() => {
                        router.push(
                          `${ORG_ROUTE.VIEW_CAMPAIGN}/${row.id}/${row.hash}`
                        );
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

export default WithRole(Communication, modulesAccess.communication);
