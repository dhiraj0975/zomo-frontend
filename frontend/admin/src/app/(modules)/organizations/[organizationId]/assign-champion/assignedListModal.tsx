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
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _every from 'lodash/every';

// Common Components
import Modal from '@/components/Modal';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { NULL, EMPTY_ARRAY } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const AssignedListModal = ({
  openModal,
  toggle,
  refreshUserDetails,
  setRefreshUserDetails,
  userIdForDetails,
  setUserIdForDetails,
  setAssignChampionsListActions,
}: any) => {
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { getOneQuery, deleteQuery } = useApiQueries();

  const [deleteRecordId, setDeleteRecordId] = useState<object | null | any>(
    NULL
  );
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [tableLoading, setTableLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(NULL);
  const [locationsList, setLocationsList] = useState<any>(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState<any>(EMPTY_ARRAY);
  const [statesList, setStatesList] = useState<any>(EMPTY_ARRAY);
  const [citiesList, setCitiesList] = useState<any>(EMPTY_ARRAY);

  const getDetails = async () => {
    setTableLoading(true);
    try {
      const response: any = await getOneQuery(
        '/company/wellness-assignment/get-one',
        {
          user_id: userIdForDetails,
          type: 'champion',
        }
      );
      if (response?.data?.success) {
        const data = response.data.data;
        const locations = _map(
          _filter(data, (item) => item?.Location),
          (item) => ({
            ...item.Location,
            id: item.id,
          })
        );
        const departments = _map(
          _filter(data, (item) => item?.Department),
          (item) => ({
            ...item.Department,
            id: item.id,
          })
        );
        const states = _filter(data, (items) => !_isEmpty(items?.state));
        const cities = _filter(data, (items) => !_isEmpty(items?.city));
        setLocationsList(locations);
        setDepartmentsList(departments);
        setStatesList(states);
        setCitiesList(cities);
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
    if (openModal) {
      if (!refreshUserDetails && userIdForDetails === currentUserId) return;
      setCurrentUserId(userIdForDetails);
      setRefreshUserDetails(false);
      getDetails();
    }
  }, [openModal]);

  useEffect(() => {
    if (
      openModal &&
      _every(
        [locationsList, departmentsList, statesList, citiesList],
        (list) => _size(list) === 0
      )
    ) {
      closeModel();
      setAssignChampionsListActions({ id: userIdForDetails });
    }
  }, [locationsList, departmentsList, statesList, citiesList]);

  const closeModel = () => {
    setUserIdForDetails(NULL);
    toggle();
  };

  const deleteHandlers: any = {
    location: {
      list: locationsList,
      setList: setLocationsList,
      successMsg: 'Location has been deleted successfully.',
    },
    department: {
      list: departmentsList,
      setList: setDepartmentsList,
      successMsg: 'Department has been deleted successfully.',
    },
    state: {
      list: statesList,
      setList: setStatesList,
      successMsg: 'State has been deleted successfully.',
    },
    city: {
      list: citiesList,
      setList: setCitiesList,
      successMsg: 'City has been deleted successfully.',
    },
  };

  const deleteRecordIdHandler = (record: any) => {
    setDeleteRecordId(record);
    const status = record?.status || 'city';
    const handler = deleteHandlers[status];
    if (handler) {
      const updatedList = _filter(
        handler.list,
        (item: any) => item?.id !== record?.id
      );
      handler.setList(updatedList);
    }
  };

  const deleteRecord = async () => {
    setDeleteConfirmationModal((prev) => !prev);
    deleteRecordIdHandler(deleteRecordId);
    try {
      const response: any = await deleteQuery(
        '/company/wellness-assignment/delete',
        {
          id: deleteRecordId?.id,
        }
      );
      if (response?.data?.success) {
        const status = deleteRecordId?.status || 'city';
        const handler = deleteHandlers[status];
        setDeleteRecordId(NULL);
        if (handler) {
          successToast(handler.successMsg);
        }
        return;
      }
      setDeleteRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setDeleteRecordId(NULL);
      serverErrorToast(error);
    }
  };

  const sections = [
    {
      key: 'location',
      label: 'Assigned Locations',
      title: 'Location',
      list: locationsList,
      fieldName: 'location_name',
    },
    {
      key: 'department',
      label: 'Assigned Departments',
      list: departmentsList,
      title: 'Department',
      fieldName: 'dept_name',
    },
    {
      key: 'state',
      label: 'Assigned States',
      list: statesList,
      title: 'State',
      fieldName: 'state',
    },
    {
      key: 'city',
      label: 'Assigned Cities',
      title: 'City',
      list: citiesList,
      fieldName: 'city',
    },
  ];

  const renderSection = ({ key, label, title, list, fieldName }: any) =>
    _size(list) > 0 && (
      <Box key={key}>
        <Typography variant='h2' fontSize={22} marginBottom={3}>
          {label}
        </Typography>
        <TableContainer marginBottom={25}>
          <TableHead>
            <TableRow>
              <TableCell width='90%'>{title}</TableCell>
              <TableCell width='10%'>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableLoading ? (
              <TableRowsSkeleton columnNum={2} rowsNum={_size(list) || 2} />
            ) : (
              _map(list, (item: any, index: number) => (
                <TableRow key={index}>
                  <TableCell>{item?.[fieldName]}</TableCell>
                  <TableCell>
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setDeleteRecordId({ id: item?.id, status: key });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </TableContainer>
      </Box>
    );

  const TableWithSkeleton = () => (
    <Box>
      <Typography variant='h2' fontSize={22} marginBottom={3}>
        Assigned List
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            <TableCell width='90%'>Name</TableCell>
            <TableCell width='10%'>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRowsSkeleton columnNum={2} rowsNum={3} />
        </TableBody>
      </TableContainer>
    </Box>
  );

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      showCloseIcon
      hideButtons
      content={
        <Box>
          <DeleteConfirmation
            openModal={deleteConfirmationModal}
            toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
            deleteRecord={deleteRecord}
            setRecordId={setDeleteRecordId}
            title={deleteRecordId?.status}
          />
          {tableLoading ? <TableWithSkeleton /> : _map(sections, renderSection)}
        </Box>
      }
    />
  );
};

export default AssignedListModal;
