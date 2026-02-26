import ModalStyled from '@/components/Modal';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import {
  deleteAssignChampion,
  getOneAssignedChampion,
} from '@/redux/actions/oragnizationActions/users';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Stack from '@mui/material/Stack';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import { DeleteSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

const ViewModal = ({
  open,
  close,
  editId,
  refresh,
}: {
  open: boolean;
  close: () => void;
  editId?: any;
  refresh: any;
}) => {
  const { deleteQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [deleteRecordId, setDeleteRecordId] = useState<object | null | any>(
    NULL
  );
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const { user } = useAuth();

  const [title, setTitle] = useState<string>();
  const [locationsList, setLocationsList] = useState<any>(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState<any>(EMPTY_ARRAY);
  const [statesList, setStatesList] = useState<any>(EMPTY_ARRAY);
  const [citiesList, setCitiesList] = useState<any>(EMPTY_ARRAY);

  useEffect(() => {
    setDefaultData(editId);
  }, [editId]);

  const setDefaultData = async (id: any) => {
    setLoading(true);
    const response = await getOneAssignedChampion(getOneQuery, {
      type: 'champion',
      user_id: editId,
      assign_org: user.assign_org,
    });

    if (response?.success) {
      const data = response?.data;
      setTitle(data?.[0]?.user?.full_name);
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
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const deleteHandlers: any = {
    location: {
      list: locationsList,
      setList: setLocationsList,
    },
    department: {
      list: departmentsList,
      setList: setDepartmentsList,
    },
    state: {
      list: statesList,
      setList: setStatesList,
    },
    city: {
      list: citiesList,
      setList: setCitiesList,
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
    setDeleteLoading(true);
    setDeleteConfirmationModal((prev) => !prev);
    deleteRecordIdHandler(deleteRecordId);
    const response = await deleteAssignChampion(deleteQuery, {
      id: deleteRecordId?.id,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      successToast(response?.message);
      setDeleteRecordId(NULL);
      refresh();
      close();
    } else {
      serverErrorToast(response);
    }
    setDeleteLoading(false);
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
        <Typography
          variant='body2'
          fontWeight={500}
          color='var(--theme-color)'
          mb={3}
        >
          {t(label)}
        </Typography>
        <CustomTable
          col={[
            {
              title: title,
              style: { width: '90%' },
            },
            {
              title: 'Action',
              style: { width: '10%' },
            },
          ]}
          pagination={false}
        >
          {loading ? (
            <TableRowsLoader columnNum={2} rowsNum={_size(list) || 2} />
          ) : (
            _map(list, (item: any, index: number) => (
              <TableRow key={index}>
                <TableCell>{item?.[fieldName]}</TableCell>
                <TableCell>
                  <ActionButton
                    icon={<DeleteSvg />}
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
        </CustomTable>
      </Box>
    );

  const TableWithSkeleton = () => (
    <Box>
      <Typography
        variant='body2'
        fontWeight={500}
        color='var(--theme-color)'
        mb={3}
      >
        Assigned List
      </Typography>
      <CustomTable
        col={[
          {
            title: 'Name',
            style: { width: '90%' },
          },
          {
            title: 'Action',
            style: { width: '10%' },
          },
        ]}
        pagination={false}
      >
        <TableRowsLoader columnNum={2} rowsNum={3} />
      </CustomTable>
    </Box>
  );

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={loading ? <Skeleton variant='text' width={'500px'} /> : title}
      closeButton
      stickyHeader
    >
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        loading={deleteLoading}
        content={
          deleteRecordId?.status === 'location'
            ? 'Are you sure that you want to delete this assign location?'
            : deleteRecordId?.status === 'department'
            ? 'Are you sure that you want to delete this assign department?'
            : deleteRecordId?.status === 'city'
            ? 'Are you sure that you want to delete this assign city?'
            : deleteRecordId?.status === 'state'
            ? 'Are you sure that you want to delete this assign state?'
            : 'Are you sure that you want to delete this record?'
        }
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
      />
      <Stack gap={3}>
        {loading ? <TableWithSkeleton /> : _map(sections, renderSection)}
      </Stack>
    </ModalStyled>
  );
};

export default ViewModal;
