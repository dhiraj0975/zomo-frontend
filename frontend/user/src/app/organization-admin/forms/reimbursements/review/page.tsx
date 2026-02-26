'use client';

// library
import { Fragment, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useRouter, useSearchParams } from 'next/navigation';
import _find from 'lodash/find';
import _filter from 'lodash/filter';

// utils
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setPageRoute } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import { downloadDocumentLink } from '@common/helpers/document';
import { useServerToast } from '@/utils/serverError';

// contexts
import useMediaQuery from '@mui/material/useMediaQuery';
import useAuth from '@/contexts/useAuth';

// components
import Button from '@/components/Button';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import {
  EditSvg,
  ApprovedstatusSvg,
  NotApprovedstatusSvg,
  CommentIcon,
  PendingstatusSvg,
  ViewSvg,
  AttachmentSvg,
} from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';

// api
import { getActivitiesReviewData } from '@/redux/actions/oragnizationActions/forms';
import ChipStyled from '@/components/Chip';
import DiologPopup from '@/components/Dialog';
import EditActivityReviewModal from './components/EditActivityReview';
import ApprovalDialog from './components/ApprovalDialog';
import { amountFormatter } from '@common/helpers/setCurrency';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import { reimbursementReviewColumns } from '@/utils/tableColumns';
import ReviewFilter from '../../components/ReviewFilter';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AcitivityReview = () => {
  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchBy: any = searchParams.get('search_by');
  const searchStr: any = searchParams.get('search');
  const dateBy: any = searchParams.get('date_by');
  const submitted_date: any = searchParams.get('submitted_date');
  const status: any = searchParams.get('status');
  const [editModal, setEditModal] = useState(false);
  const [commentModal, setCommentModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(NULL);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [paginate, setPaginate] = useState({
    page: currentPage,
    limit: LIMIT,
    total: 0,
    pages: 0,
  });
  const [activitiesReview, setActvitiesReview] = useState<any>([]);
  const [recordId, setRecordId] = useState(NULL);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const [checkAll, setCheckAll] = useState(false);
  const [checkedIds, setCheckedIds] = useState<any>([]);
  const [openApproveModal, setOpenApproveModal] = useState(false);
  const [errorModal, setErrorModal] = useState(false);
  const [approvalPopup, setApprovalPopup] = useState(false);
  const [declinePopup, setDeclinePopup] = useState(false);
  const [submittedFormData, setSubmittedFormData] = useState<any>(NULL);

  const handlePageChange = (page: any, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    refreshData(
      page,
      { searchBy, searchStr, dateBy, submitted_date, status },
      limit
    );
  };

  const refreshData = async (
    page: any,
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit: limit,
      filter_by: filter.searchBy || filter.dateBy || '',
      search_str: filter.searchStr || '',
      status: filter.status ? parseInt(filter.status) : UNDEFINED,
      submitted_date: filter.submitted_date || '',
      order: 'DESC',
      order_by: 'id',
    };
    setLoading(true);
    const res = await getActivitiesReviewData(
      getPaginationQuery,
      payload,
      true
    );
    if (res?.success === 1) {
      setActvitiesReview(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    if (
      values?.searchBy?.id ||
      values?.searchValue ||
      values?.submitted_date ||
      values?.searchStatus?.id ||
      values?.searchStatus?.id === 0
    ) {
      router.replace(
        `${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW}${`?search_by=${
          values.searchBy ? values.searchBy?.['id'] : ''
        }&search=${encodeURIComponent(values.searchValue)}&date_by=${
          values.dateType ? values.dateType?.['id'] : ''
        }&submitted_date=${getDateFormat(
          values.submitted_date,
          'YYYY-MM-DD'
        )}&status=${values.searchStatus ? values.searchStatus?.['id'] : ''}`}`
      );
    } else {
      router.replace(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW);
    }
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW);
  };

  useEffect(() => {
    refreshData(
      currentPage,
      { searchBy, searchStr, dateBy, submitted_date, status },
      currentLimit
    );
  }, [
    currentPage,
    currentLimit,
    searchBy,
    searchStr,
    dateBy,
    submitted_date,
    status,
  ]);

  const clearSelectors = () => {
    setCheckAll(false);
    setCheckedIds(EMPTY_ARRAY);
  };

  const handleCheckBoxChange = (selectedRowId: any) => {
    clearSelectors();
    const newcheckedIds = checkedIds.includes(selectedRowId)
      ? checkedIds.filter((id: any) => id !== selectedRowId)
      : [...checkedIds, selectedRowId];
    setCheckedIds(newcheckedIds);
  };

  const setRowCheckAll = (checkAll: any) => {
    setCheckAll(!checkAll);
    if (!checkAll) {
      const filterPending = _filter(activitiesReview, { status: 0 });
      setCheckedIds(_map(filterPending, 'id'));
    } else {
      setCheckedIds(EMPTY_ARRAY);
    }
  };

  const handleClosePopup = (type?: any) => {
    setApprovalPopup(false);
    setDeclinePopup(false);
    if (type === 'save') {
      refreshData(
        currentPage,
        { searchBy, searchStr, dateBy, submitted_date, status },
        currentLimit
      );
    }
  };

  return (
    <Fragment>
      {editModal && recordId && (
        <EditActivityReviewModal
          open={editModal}
          close={() => {
            setEditModal(!editModal);
          }}
          title='Edit Form'
          editId={recordId}
          refreshData={() => {
            refreshData(
              currentPage,
              { searchBy, searchStr, dateBy, submitted_date, status },
              currentLimit
            );
          }}
        />
      )}
      {openApproveModal && _size(checkedIds) > 0 && (
        <ApprovalDialog
          open={openApproveModal}
          modalType='multiple'
          type='Approved'
          handleClose={() => {
            setOpenApproveModal(!openApproveModal);
            refreshData(
              currentPage,
              { searchBy, searchStr, dateBy, submitted_date, status },
              currentLimit
            );
            clearSelectors();
          }}
          data={checkedIds}
        />
      )}
      {approvalPopup && (
        <ApprovalDialog
          open={approvalPopup}
          handleClose={handleClosePopup}
          type='Approved'
          data={submittedFormData}
        />
      )}
      {declinePopup && (
        <ApprovalDialog
          open={declinePopup}
          handleClose={handleClosePopup}
          type='Declined'
          data={submittedFormData}
        />
      )}
      {errorModal && (
        <ConfirmationModal
          openModal={errorModal}
          title='Error'
          description='Please select atleast one form'
          toggle={() => setErrorModal(!errorModal)}
          action={() => setErrorModal(!errorModal)}
          saveButton={false}
        />
      )}
      <DiologPopup
        open={commentModal}
        handleClose={() => {
          setCommentModal(!commentModal);
        }}
        title={selectedStatus === 2 ? 'Not Approved' : 'Approved'}
        content={content}
        titleMarginTop='75px'
        contentMt='24px'
      />

      {/* filter section */}
      <Stack>
        <Stack
          direction={{ sm: 'column', lg: 'row' }}
          justifyContent={'space-between'}
          gap={'16px'}
        >
          <ReviewFilter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
          <Button
            onClick={() => {
              if (_size(checkedIds) > 0) {
                setOpenApproveModal(!openApproveModal);
              } else {
                setErrorModal(true);
              }
            }}
            width={isMobile ? '100%' : 'auto'}
            text='Approve'
          />
        </Stack>
      </Stack>

      {/* table */}
      <CustomTable
        col={reimbursementReviewColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
        padding='10px 12px'
        checkComponent={
          <CheckBoxButton
            checked={checkAll}
            onClick={() => setRowCheckAll(checkAll)}
          />
        }
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(reimbursementReviewColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(activitiesReview) === 0 ? (
          <EmptyTable colNum={_size(reimbursementReviewColumns)} />
        ) : (
          _map(activitiesReview, (row, index) => {
            let label =
              row.status === 1
                ? `${row.approval_type === 1 ? 'Auto ' : ''}Approved`
                : row.status === 2
                ? `${row.approval_type === 1 ? 'Auto ' : ''}Not Approved`
                : 'Pending Review';
            return (
              <TableRow key={row.id}>
                <TableCell>
                  <CheckBoxButton
                    checked={checkedIds?.includes(row.id)}
                    onClick={() => {
                      handleCheckBoxChange(row.id);
                    }}
                    disabled={row.status !== 0}
                  />
                </TableCell>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row?.createForm?.title}</TableCell>
                <TableCell>{row?.user?.full_name}</TableCell>
                <TableCell>{row?.activity?.activity_name}</TableCell>
                <TableCell>{row?.activity_date}</TableCell>
                <TableCell>{row?.added_date}</TableCell>
                <TableCell align='center'>
                  {row?.attachments?.trim() ? (
                    <ActionButton
                      icon={<AttachmentSvg />}
                      title='Attachment'
                      onClick={() => {
                        downloadDocumentLink(
                          row?.attachments,
                          PRIVATE_BUCKET_IMAGE_TYPE.REIMBURSEMENT_FORM
                        );
                      }}
                      mr='0px'
                    />
                  ) : (
                    // )
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell
                  sx={{
                    whiteSpace: 'nowrap',
                  }}
                >
                  {amountFormatter(row?.reim_amount)}
                </TableCell>

                <TableCell>
                  <ChipStyled
                    label={label}
                    className={
                      label === 'Auto Not Approved'
                        ? 'not-approved'
                        : label === 'Pending Review'
                        ? 'pending'
                        : ''
                    }
                    textWrap={'nowrap'}
                  />
                </TableCell>
                <TableCell align='center'>
                  {row?.decline_reason ? (
                    <Stack width={'100%'} alignItems={'center'}>
                      <ActionButton
                        icon={<CommentIcon />}
                        title='Comment'
                        onClick={() => {
                          setCommentModal(true);
                          setSelectedStatus(row?.status);
                          setContent(row?.decline_reason);
                        }}
                        mr='0px'
                      />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {row.status === 0 ? (
                    <Stack
                      sx={{ cursor: 'pointer', display: 'inline-flex' }}
                      onClick={() => {
                        router.push(
                          `${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW}/view/${row.id}`
                        );
                      }}
                    >
                      <PendingstatusSvg />
                    </Stack>
                  ) : row.status === 2 ? (
                    <Stack
                      sx={{ cursor: 'pointer', display: 'inline-flex' }}
                      onClick={() => {
                        setSubmittedFormData(row);
                        setApprovalPopup(!approvalPopup);
                      }}
                    >
                      <NotApprovedstatusSvg />
                    </Stack>
                  ) : (
                    <Stack
                      sx={{ cursor: 'pointer', display: 'inline-flex' }}
                      onClick={() => {
                        setSubmittedFormData(row);
                        setDeclinePopup(!declinePopup);
                      }}
                    >
                      <ApprovedstatusSvg />
                    </Stack>
                  )}
                </TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      onClick={() => {
                        setRecordId(row.id);
                        setEditModal(!editModal);
                      }}
                    />
                    <ActionButton
                      icon={<ViewSvg />}
                      title='View'
                      link={`${ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW}/view/${row.id}`}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(AcitivityReview, modulesAccess.forms);
