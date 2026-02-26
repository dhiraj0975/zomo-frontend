import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useSearchParams } from 'next/navigation';
import React, { Fragment, useState } from 'react';
import _size from 'lodash/size';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { DownloadSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  EMPTY_FIELD,
  LIMIT,
  PRIVATE_BUCKET_IMAGE_TYPE,
} from '@common/constants/defaults';
import { RootState, useSelector } from '@/redux/store';
import { downloadDocumentLink } from '@common/helpers/document';
import _isEmpty from 'lodash/isEmpty';
import { campaignAnnualReportUpdateDownloadCount } from '@/redux/actions/oragnizationActions/report';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { ZomoHealthLogo, PreventionCloudLogo } from '@common/icons/logo';

export interface Column {
  title: string;
  style?: React.CSSProperties;
}

const RequestedReportTable = ({
  selectedReports,
  handlePageChange,
  loading,
  setReportDownloadPaginateActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const searchParams = useSearchParams();
  const report: any = searchParams.get('report');

  const {
    reportDownloadPaginate: { list, paginate },
  } = useSelector((state: RootState) => state.report);

  const handleDownload = (row: any) => {
    downloadDocumentLink(
      row?.file_name,
      selectedReports === 3
        ? PRIVATE_BUCKET_IMAGE_TYPE.CAMPAIGN_ANNUAL
        : PRIVATE_BUCKET_IMAGE_TYPE.MY_PLAN_ON_SCREEN_SHOT_UPLOAD_IMAGE
    );
  };

  const updateDownloadCount = async (row: any) => {
    try {
      const response: any = await campaignAnnualReportUpdateDownloadCount(
        addUpdateQuery,
        { id: row?.id }
      );
      if (response?.success === 1) {
        return setReportDownloadPaginateActions({
          actionName: 'download',
          id: row?.id,
          fieldName: 'total_download',
        });
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const columnsMappingIncentive = [
    { title: 'Report Type', style: { width: '30%' } },
    { title: 'Request Date', style: { width: '10%' } },
    { title: 'Status', style: { width: '10%' } },
    { title: 'Download', style: { width: '10%' } },
  ];

  const columnsMappingMyPlan = [
    { title: 'Request Date', style: { width: '15%' } },
    { title: 'Name', style: { width: '55%' } },
    { title: 'Status', style: { width: '15%' } },
    { title: 'Action', style: { width: '15%' } },
  ];

  const columnsMappingAnnual = [
    { title: 'Organization Name', style: { width: '30%' } },
    { title: 'Requested By', style: { width: '30%' } },
    { title: 'Total Downloads', style: { width: '10%' } },
    { title: 'Request Date', style: { width: '10%' } },
    { title: 'Status', style: { width: '10%' } },
    { title: 'Download', style: { width: '10%' } },
  ];

  const columnMap: any = {
    1: columnsMappingIncentive,
    2: columnsMappingMyPlan,
    20: columnsMappingAnnual,
  };

  const renderRows = () => {
    switch (selectedReports) {
      case 2:
        return _map(list, (row) => (
          <TableRow key={row?.id}>
            <TableCell>{row?.request_date}</TableCell>
            <TableCell sx={{ whiteSpace: 'pre-line' }}>
              {row?.plan || EMPTY_FIELD}
            </TableCell>
            <TableCell>{row?.label_status}</TableCell>
            <TableCell width='200px'>
              {row?.status !== 0 && !_isEmpty(row?.file_name) ? (
                <Stack direction='row'>
                  <ActionButton
                    icon={<DownloadSvg />}
                    title='Download'
                    onClick={() => handleDownload(row)}
                  />
                </Stack>
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>
          </TableRow>
        ));
      case 20:
        return _map(list, (row) => (
          <TableRow key={row?.id}>
            <TableCell>{row?.company?.company_name}</TableCell>
            <TableCell>{row?.user?.full_name}</TableCell>
            <TableCell>{row?.total_download || 0}</TableCell>
            <TableCell>{row?.request_date}</TableCell>
            <TableCell>
              {row?.status === 1 ? 'Completed' : 'In Progress'}
            </TableCell>
            <TableCell width='200px'>
              {row?.status !== 0 && !_isEmpty(row?.file_name) ? (
                <Stack direction='row'>
                  <ActionButton
                    icon={<DownloadSvg />}
                    title='Download'
                    onClick={() => {
                      updateDownloadCount(row);
                      handleDownload(row);
                    }}
                  />
                </Stack>
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>
          </TableRow>
        ));
      default:
        return _map(list, (row) => (
          <TableRow key={row?.id}>
            <TableCell>
              <Stack direction='row' alignItems='center' gap={1}>
                <Box>
                  {row?.system_type === '1' ? (
                    <ZomoHealthLogo />
                  ) : (
                    <PreventionCloudLogo />
                  )}
                </Box>
                <Box>
                  {row?.report_type}
                  <br />
                  {row?.campaignNameList}
                </Box>
              </Stack>
            </TableCell>
            <TableCell>{row?.request_date}</TableCell>
            <TableCell>{row?.label_status}</TableCell>
            <TableCell width='200px'>
              {row?.status !== 0 && !_isEmpty(row?.file_name) ? (
                <Stack direction='row'>
                  <ActionButton
                    icon={<DownloadSvg />}
                    title='Download'
                    onClick={() => handleDownload(row)}
                  />
                </Stack>
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>
          </TableRow>
        ));
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content='Are you sure that you want to delete this report?'
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={() => setOpenDeleteModal(!openDeleteModal)}
      />
      <CustomTable
        col={columnMap[selectedReports]}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate.page}
        totalRecords={paginate.total}
        totalPages={paginate.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(columnMap[selectedReports])}
            rowsNum={LIMIT}
          />
        ) : _size(list) === 0 || !report ? (
          <EmptyTable
            colNum={_size(columnMap[selectedReports])}
            message='Please Select Report From Filters to view Requested Reports'
          />
        ) : (
          renderRows()
        )}
      </CustomTable>
    </Fragment>
  );
};

export default RequestedReportTable;
