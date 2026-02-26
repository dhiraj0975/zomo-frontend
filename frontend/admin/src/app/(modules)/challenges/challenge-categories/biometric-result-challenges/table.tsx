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
import _find from 'lodash/find';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ViewAndInviteModal from '../viewAndInviteModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { biometricResultChallengesListColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { challengeTypeList } from '@common/mocks/challenges';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { CopyIcon, InviteIcon, EditIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  challengesList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setBiometricsListRefetch,
  setBiometricsListActions,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [viewAndInviteModal, setViewAndInviteModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/challenges/challenge-categories/biometric-result-challenges',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/challenge/challenge/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast(
          'Biometric result challenge has been deleted successfully.'
        );
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          challengesList,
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

  const copyRecord = async (id: number) => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/challenge/challenge/copy',
        { id },
        'put'
      );
      if (response?.data?.success) {
        successToast(
          'Biometric result challenge has been copied successfully.'
        );
        setBiometricsListRefetch();
        return router.push(
          `/challenges/challenge-categories/biometric-result-challenges/add/${response?.data?.data?.id}`
        );
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getChallengeType = (id: string) => {
    const challengeType = _find(challengeTypeList, { id });
    return challengeType?.title || EMPTY_FIELD;
  };

  return (
    <Box>
      <ViewAndInviteModal
        openModal={viewAndInviteModal}
        toggle={() => setViewAndInviteModal(!viewAndInviteModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='biometric result challenge'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(
              biometricResultChallengesListColumns,
              (column: any, index: number) => (
                <TableCell key={index} width={column?.width}>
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
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(biometricResultChallengesListColumns)}
              rowsNum={_size(challengesList) || 5}
            />
          ) : _size(challengesList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(biometricResultChallengesListColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(challengesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.challenge_name}</TableCell>
                <TableCell>
                  {getChallengeType(list?.bio_challenge_type)}
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    {list?.uid !== 0 ? (
                      <Fragment>
                        <ActionButton
                          path={`/challenges/challenge-categories/biometric-result-challenges/add/${list?.id}`}
                          icon={<EditIcon />}
                          title='Edit'
                        />
                        <ActionButton
                          icon={<InviteIcon />}
                          title='View And Invite Organization For Challenge'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                            });
                            setViewAndInviteModal(!viewAndInviteModal);
                          }}
                        />
                        <ActionButton
                          icon={<DeleteIcon />}
                          title='Delete'
                          onClick={() => {
                            setRecordId({
                              id: list?.id,
                            });
                            setDeleteConfirmationModal(
                              !deleteConfirmationModal
                            );
                          }}
                        />
                        <ActionButton
                          icon={<CopyIcon />}
                          title='Copy'
                          onClick={() => copyRecord(list?.id)}
                        />
                      </Fragment>
                    ) : (
                      <ActionButton
                        icon={<CopyIcon />}
                        title='Copy'
                        onClick={() => copyRecord(list?.id)}
                      />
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
