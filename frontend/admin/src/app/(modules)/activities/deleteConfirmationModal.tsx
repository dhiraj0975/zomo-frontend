// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Modal from '@/components/Modal';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const ViewDetailsModal = ({
  openModal,
  toggle,
  deleteRecord,
  recordId,
  setRecordId,
}: any) => {
  const serverErrorToast = useServerToast();

  const { getPaginationQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [detailsList, setDetailsList] = useState(EMPTY_ARRAY);
  const [isShowDetails, setIsShowDetails] = useState(false);
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  });

  const getDetailsList = async (newPage: number, limit?: number) => {
    setLoading(true);
    const paginateData = {
      page: newPage || 1,
      limit: limit || LIMIT,
      id: recordId?.id,
    };
    try {
      const response: any = await getPaginationQuery(
        recordId?.apiUrl,
        paginateData
      );
      setLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { is_assign, list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          page,
          pages,
          limit,
          total,
        });
        setIsShowDetails(is_assign);
        setDetailsList(list);
        return;
      }
      setIsShowDetails(false);
      setDetailsList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal) {
      getDetailsList(1);
    }
  }, [openModal]);

  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={isShowDetails ? 900 : 480}
      onClose={closeModel}
      onSave={deleteRecord}
      title={isShowDetails ? recordId?.title : 'Delete Confirmation'}
      yesButtonText='Confirm'
      yesButtonLoading={loading}
      content={
        <Box>
          {isShowDetails ? (
            <TableContainer
              page={paginate?.page}
              paginate={paginate}
              handlePageChange={(newPage: number) =>
                getDetailsList(newPage, paginate?.limit)
              }
            >
              <TableHead>
                <TableRow>
                  <TableCell width='50%'>Campaign Name</TableCell>
                  <TableCell width='50%'>Organization Name</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRowsSkeleton
                    columnNum={2}
                    rowsNum={_size(detailsList) || 2}
                  />
                ) : (
                  _map(detailsList, (list: any, index: any) => (
                    <TableRow key={index}>
                      <TableCell>{list?.campaign?.campaign_name}</TableCell>
                      <TableCell>
                        {list?.campaign?.company?.company_name}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </TableContainer>
          ) : (
            <Typography fontSize={18} lineHeight={'26px'}>
              {`Are you sure that you want to delete this ${recordId?.name}?`}
            </Typography>
          )}
        </Box>
      }
    />
  );
};

export default ViewDetailsModal;
