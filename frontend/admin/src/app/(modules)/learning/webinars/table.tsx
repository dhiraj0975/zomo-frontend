// Libraries
import { useState } from 'react';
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
import ViewVideoModal from './viewVideoModal';
import AssignWebinarModal from './assignWebinarModal';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { webinarsColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { ViewVideoIcon, EditIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  categoriesList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setListingData,
}: any) => {
  const { deleteQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [viewVideoModal, setViewVideoModal] = useState(false);
  const [assignWebinarModal, setAssignWebinarModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/learning/webinars',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        endpoints?.learning?.webinars?.delete,
        recordId
      );
      if (response?.data?.success) {
        successToast('Webinar has been deleted successfully.');
        setRecordId(NULL);
        setListingData();
        return updatePageAndRefresh(
          currentPage,
          categoriesList,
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

  return (
    <Box>
      <ViewVideoModal
        openModal={viewVideoModal}
        toggle={() => setViewVideoModal(!viewVideoModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <AssignWebinarModal
        openModal={assignWebinarModal}
        toggle={() => setAssignWebinarModal(!assignWebinarModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='webinar'
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(webinarsColumns, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
                width={column?.width}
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
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(webinarsColumns)}
              rowsNum={_size(categoriesList) || 5}
            />
          ) : _size(categoriesList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(webinarsColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(categoriesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.id}</TableCell>
                <TableCell>{list?.title}</TableCell>
                <TableCell align='center'>
                  {list?.embedded_link ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <ActionButton
                        icon={<ViewVideoIcon />}
                        title='View Video'
                        onClick={() => {
                          setRecordId({
                            title: list?.title,
                            embeddedLink: list?.embedded_link,
                          });
                          setViewVideoModal(!viewVideoModal);
                        }}
                      />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <Box>
                      <Button
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='Webinar Quiz'
                        onClick={() =>
                          router.push(
                            `/learning/webinars/${list?.id}/webinar-quiz`
                          )
                        }
                        width={125}
                      />
                    </Box>
                    <Box>
                      <Button
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='Assign Webinar Video'
                        onClick={() => {
                          setRecordId({
                            id: list?.id,
                          });
                          setAssignWebinarModal(!assignWebinarModal);
                        }}
                        width={180}
                      />
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell>
                  {list?.is_default !== 1 ? (
                    <Stack direction='row' alignItems='center' spacing={1.3}>
                      <ActionButton
                        path={`/learning/webinars/add/${list?.id}`}
                        icon={<EditIcon />}
                        title='Edit'
                      />
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => {
                          setRecordId({
                            id: list?.id,
                          });
                          setDeleteConfirmationModal(!deleteConfirmationModal);
                        }}
                      />
                    </Stack>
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
