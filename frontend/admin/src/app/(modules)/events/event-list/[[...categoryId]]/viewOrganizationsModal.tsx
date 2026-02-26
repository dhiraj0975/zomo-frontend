// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Modal from '@/components/Modal';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import { DATA_NOT_FOUND, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const ViewOrganizationsModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { getListQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [tableLoading, setTableLoading] = useState(false);
  const [currentEventId, setCurrentEventId] = useState(NULL);
  const [organizationsList, setOrganizationsList] = useState<any>(EMPTY_ARRAY);

  const refresh = async () => {
    setTableLoading(true);
    try {
      const response: any = await getListQuery(
        '/events/global-events/org-list',
        {
          event_id: recordId?.id,
        }
      );
      if (response?.data?.success) {
        setOrganizationsList(response?.data?.data);
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && recordId?.id !== currentEventId) {
      setOrganizationsList(EMPTY_ARRAY);
      setCurrentEventId(recordId?.id);
      refresh();
    }
  }, [openModal]);

  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModel}
      title='Assigned Organizations'
      hideButtons
      showCloseIcon
      content={
        <TableContainer>
          <TableHead>
            <TableRow>
              <TableCell width='100%'>Organization</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableLoading ? (
              <TableRowsSkeleton
                columnNum={1}
                rowsNum={_size(organizationsList) || 3}
              />
            ) : _size(organizationsList) === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align='center'>
                  {DATA_NOT_FOUND}
                </TableCell>
              </TableRow>
            ) : (
              _map(organizationsList, (list: any, index: any) => (
                <TableRow key={index}>
                  <TableCell>{list?.company?.company_name}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </TableContainer>
      }
    />
  );
};

export default ViewOrganizationsModal;
