// Libraries
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _trim from 'lodash/trim';
import _find from 'lodash/find';

// Material-UI Components
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import ViewPrivateFile from '@/components/Modal/viewPrivateFile';

// Common Components
import ActionButton from '@/components/Table/actionButton';
import CustomTable from '@/components/Table';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Images
import { AttachmentSvg, DeleteSvg, ViewSvg } from '@/images/module';

// Utils
import {
  NULL,
  DATA_NOT_FOUND,
  PRIVATE_BUCKET_IMAGE_TYPE,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { setPageRoute } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { recipeTypeList } from '@common/mocks/challenges';
import { useTranslation } from '@/contexts/LangContext';

const SubmittedTable = ({
  loading,
  currentPage,
  paginate,
  sortingData,
  importRequestList,
  refreshTableData,
  setLoading,
  listLoading,
  listData,
}: any) => {
  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [page, setPage] = useState(currentPage);
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteRowid, setDeleteRow] = useState(null);
  const fieldDisable = listData?.challengeDetails?.challengeStatus !== 1;

  const [viewPrivateFile, setViewPrivateFile] = useState<boolean>(false);
  const [fileDetails, setFileDetails] = useState<object | null>(NULL);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  useEffect(() => {
    setLoading(loading);
  }, [loading, setLoading]);

  const deleteRow = useCallback(
    async (id: any) => {
      setLoading(true);
      try {
        const response = await getListQuery('challenge/recipe/delete', {
          id,
          org_id: user?.org_id,
          schedule_id: listData?.sc?.id,
        });
        if (response?.data?.success === 1) {
          successToast(response?.data?.message);
          setDeleteOpen(false);
          refreshTableData();
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
    [setLoading, user?.org_id, refreshTableData, successToast, serverErrorToast]
  );

  const handlePageChange = (page: any, limit: any) => {
    let route: any = setPageRoute(
      `/my-challenges/${listData?.challengeDetails?.challenge_id}`,
      paginate?.page,
      paginate?.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleDeleteOpen = (row: any) => {
    setDeleteRow(row?.id);
    setDeleteOpen(true);
  };

  const handleClose = () => {
    setDeleteOpen(false);
    setOpen(false);
  };

  return (
    <div>
      <ViewPrivateFile
        openModal={viewPrivateFile}
        toggle={() => setViewPrivateFile(!viewPrivateFile)}
        fileDetails={fileDetails}
        setFileDetails={setFileDetails}
      />
      <DeleteConfirmationModal
        openModal={deleteOpen}
        loading={loading}
        toggle={handleClose}
        deleteRecord={() => deleteRow(deleteRowid)}
        content='Are you sure that you want to delete this recipe?'
      />
      <CustomTable
        col={['Recipe Name', 'Recipe Type', 'Attachment', 'Date', 'Actions']}
        page={paginate?.page}
        limit={paginate?.limit}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
        minHeight='300px'
        maxHeight='calc(100vh - 440px)'
        headerbackColor='var(--body-background-color)'
        headerBackgroundColor='var(--body-background-color)'
      >
        {loading || listLoading ? (
          <TableRowsLoader
            columnNum={5}
            rowsNum={_size(importRequestList) || 5}
          />
        ) : _size(importRequestList) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={5} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(importRequestList, (row: any, index: any) => {
            let label =
              row?.status === 0
                ? 'Pending Review'
                : row.approval_type === 1 && row.status !== 2
                ? 'Auto Approved'
                : row.status === 2
                ? `${row?.approval_type === 1 ? 'Auto ' : ''}Not Approved`
                : 'Approved';

            return (
              <TableRow key={index}>
                <TableCell>{row?.recipe_name}</TableCell>
                <TableCell>
                  {t(
                    _find(
                      recipeTypeList,
                      (type) => type.id === row?.recipe_type
                    )?.title
                  ) || EMPTY_FIELD}
                </TableCell>
                <TableCell>
                  {row?.recipe_image === 'undefined' ||
                  row?.recipe_image === NULL ? (
                    '-'
                  ) : row?.recipe_image != NULL ? (
                    <ActionButton
                      // disabled={fieldDisable}
                      icon={<AttachmentSvg />}
                      title={row?.recipe_name}
                      mr='0'
                      onClick={() => {
                        setFileDetails({
                          type: PRIVATE_BUCKET_IMAGE_TYPE.CHALLENGE_RECIPE_IMAGE,
                          fileUrl: row?.recipe_image,
                          schedule_id: row?.schedule_id,
                        });
                        setViewPrivateFile(!viewPrivateFile);
                      }}
                    />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>{row?.created}</TableCell>
                <TableCell>
                  <ActionButton
                    // disabled={fieldDisable}
                    icon={<ViewSvg />}
                    title='View'
                    mr='10px'
                    link={`/my-challenges/${listData?.challengeDetails?.challenge_id}/view-recipe-detail?recipe_id=${row?.id}`}
                  />
                  <ActionButton
                    disabled={fieldDisable}
                    icon={<DeleteSvg />}
                    title='Delete'
                    onClick={() => handleDeleteOpen(row)}
                  />
                </TableCell>
              </TableRow>
            );
          })
        )}
      </CustomTable>
    </div>
  );
};

export default SubmittedTable;
