// Libraries
import { useState, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { importWeightLossDataColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { downloadDocument } from '@common/helpers/document';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

// Icons
import { DownloadIcon, DeleteIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  mappingData,
  sortingData,
  paginate,
  setLoading,
  refresh,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/challenges/import-weight-loss-data',
    });

  const undoRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.challenges?.importWeightLossData?.undoRequestData,
        {
          id: recordId?.id,
          org_id: recordId?.org_id,
        }
      );
      if (response?.data?.success) {
        successToast('Point has been undo successfully.');
        refresh();
        return setRecordId(NULL);
      }
      setLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.challenges?.importWeightLossData?.requestDelete,
        {
          id: recordId?.id,
          org_id: recordId?.org_id,
        }
      );
      if (response?.data?.success) {
        successToast('Point has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          mappingData,
          currentLimit,
          sortingData,
          handlePageChange,
          refresh
        );
      }
      setLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const getStatusLabel = (status?: number): string => {
    switch (status) {
      case 0:
        return 'Required Mapping';
      case 3:
        return 'Complete Import';
      case 4:
        return 'Request Canceled';
      case 5:
        return 'Import Is In Progress';
      default:
        return 'Completed';
    }
  };

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={recordId?.type === 1 ? deleteRecord : undoRecord}
        setRecordId={setRecordId}
        title='point'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(importWeightLossDataColumns, (column: any, index: number) => (
              <CustomTableCell
                key={index}
                align={column?.align}
                width={column?.width}
                columnMinWidth={column?.minWidth}
              >
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={orderBy === column.orderBy ? order : 'asc'}
                    onClick={() => handleSort(column.orderBy)}
                  >
                    {column.title}
                  </TableSortLabel>
                ) : (
                  column.title
                )}
              </CustomTableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(importWeightLossDataColumns)}
              rowsNum={_size(mappingData) || 5}
            />
          ) : _size(mappingData) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(importWeightLossDataColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(mappingData, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.created}</TableCell>
                <TableCell align='center'>
                  {list?.original_file ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      onClick={() => downloadDocument(16, list?.original_file)}
                    >
                      <ActionButton icon={<DownloadIcon />} title='Download' />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.success_file ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      onClick={() => downloadDocument(16, list?.success_file)}
                    >
                      <ActionButton icon={<DownloadIcon />} title='Download' />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell align='center'>
                  {list?.rejected_file ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                      onClick={() => downloadDocument(16, list?.rejected_file)}
                    >
                      <ActionButton icon={<DownloadIcon />} title='Download' />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>{getStatusLabel(list?.status)}</TableCell>
                <TableCell>
                  <ActionButton
                    icon={<DeleteIcon />}
                    title='Delete'
                    onClick={() => {
                      setRecordId({
                        id: list?.id,
                        org_id: list?.org_id,
                        type: 1,
                      });
                      setDeleteConfirmationModal(!deleteConfirmationModal);
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    {list?.hash && (
                      <Fragment>
                        {list?.success_file && list?.status === 1 && (
                          <Box>
                            <Button
                              variant={BUTTON_VARIANT_TYPE.CONTAINED}
                              text='Undo'
                              width={85}
                              onClick={() => {
                                setRecordId({
                                  id: list?.hash,
                                });
                                setDeleteConfirmationModal(
                                  !deleteConfirmationModal
                                );
                              }}
                            />
                          </Box>
                        )}
                        {list?.status === 0 && (
                          <Box>
                            <Button
                              variant={BUTTON_VARIANT_TYPE.CONTAINED}
                              text='Do Mapping'
                              width={110}
                              onClick={() =>
                                router.push(
                                  `/challenges/import-weight-loss-data/mapping/${list?.org_id}/${list?.hash}?type=mapping_data`
                                )
                              }
                            />
                          </Box>
                        )}
                        {list?.status === 3 && (
                          <Box>
                            <Button
                              variant={BUTTON_VARIANT_TYPE.CONTAINED}
                              text='Complete Mapping'
                              width={160}
                              onClick={() =>
                                router.push(
                                  `/challenges/import-weight-loss-data/mapping/${list?.org_id}/${list?.hash}?type=show_mapping_data`
                                )
                              }
                            />
                          </Box>
                        )}
                        {list?.status !== 4 && (
                          <Box>
                            <Button
                              variant={BUTTON_VARIANT_TYPE.CONTAINED}
                              text='View Mapping'
                              width={125}
                              onClick={() =>
                                router.push(
                                  `/challenges/import-weight-loss-data/mapping/${list?.org_id}/${list?.hash}?type=view_mapping_data`
                                )
                              }
                            />
                          </Box>
                        )}
                      </Fragment>
                    )}
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
