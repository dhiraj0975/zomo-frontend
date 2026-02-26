// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import _includes from 'lodash/includes';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { biometricsColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { updatePageAndRefresh } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const Table = ({
  redirectionPath,
  userId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  biometricsList,
  sortingData,
  setLoading,
  paginate,
  refresh,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: redirectionPath,
    });

  const deleteRecord = async () => {
    if (!recordId?.endPoint) return;
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(recordId?.endPoint, {
        id: recordId?.id,
        user_id: userId,
      });
      if (response?.data?.success) {
        successToast('Health data has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          biometricsList,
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

  const getUserType = (source: number, enterBy: number): string => {
    const userEntered = [1, 13, 14, 15];
    const physicianEntered = [3, 11, 12];
    if (source === 2) {
      return enterBy === 0 ? 'Admin Entered' : 'Physician Entered';
    }
    if (_includes(userEntered, source)) return 'User Entered';
    if (_includes(physicianEntered, source)) return 'Physician Entered';
    return 'Physician Entered';
  };

  const deleteEndPoint = (frm: string) => {
    const routes: Record<string, string> = {
      Hrabiometric: '/health-assessment/hra-biometrics/delete',
      Biometric: '/health-checkup/biometrics/delete',
      FBiometric: '/tracker/biometrics/delete',
    };
    return routes[frm] || EMPTY_STRING;
  };

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='health data'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(biometricsColumns, (column: any, index: number) => (
              <CustomTableCell
                key={index}
                align={column?.align}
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
              columnNum={_size(biometricsColumns)}
              rowsNum={_size(biometricsList) || 5}
            />
          ) : _size(biometricsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(biometricsColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(biometricsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.bmi || 'No data Entered'}</TableCell>
                <TableCell>
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-title)'
                  >
                    <Typography
                      variant='caption'
                      fontSize={{ lg: 14, xl: 16 }}
                      marginRight={0.375}
                    >
                      Systolic :
                    </Typography>
                    {list?.systolic || 'No data Entered'}
                  </Typography>
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-title)'
                  >
                    <Typography
                      variant='caption'
                      fontSize={{ lg: 14, xl: 16 }}
                      marginRight={0.375}
                    >
                      Diastolic :
                    </Typography>
                    {list?.diastolic || 'No data Entered'}
                  </Typography>
                </TableCell>
                <TableCell>
                  {list?.blood_glucose || 'No data Entered'}
                </TableCell>
                <TableCell>{list?.alc || 'No data Entered'}</TableCell>
                <TableCell>
                  {list?.total_cholesterol || 'No data Entered'}
                </TableCell>
                <TableCell>{list?.hdl || 'No data Entered'}</TableCell>
                <TableCell>{list?.ldl || 'No data Entered'}</TableCell>
                <TableCell>
                  {list?.triglycerides || 'No data Entered'}
                </TableCell>
                <TableCell>{list?.waist || 'No data Entered'}</TableCell>
                <TableCell>
                  {getUserType(list?.source, list?.enter_by) ||
                    'No Data Entered'}
                </TableCell>
                <TableCell>{list?.created}</TableCell>
                <TableCell>
                  {_includes([1, 13, 14, 15], list?.source) ? (
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          endPoint: deleteEndPoint(list?.frm),
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                  ) : (
                    EMPTY_FIELD
                  )}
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
