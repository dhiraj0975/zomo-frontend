// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { videoSettingColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  videoSettingsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setVideoSettingsListActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/fitness-videos/video-settings',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setVideoSettingsListActions({
      id: recordId?.org_id,
      fieldName: 'video_action',
      newValues: recordId?.video_action,
    });
    try {
      const response: any = await addUpdateQuery(
        '/company/settings/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Video setting has been ${
            recordId?.video_action === 1 ? 'show' : 'hide'
          } successfully.`
        );
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const changeDisplaySetting = async (id: number, videoSetting: number) => {
    setVideoSettingsListActions({
      id,
      fieldName: 'video_setting',
      newValues: videoSetting === 1 ? 0 : 1,
    });
    try {
      const response: any = await addUpdateQuery(
        '/company/settings/update',
        { org_id: id, video_setting: videoSetting === 1 ? 0 : 1 },
        'put'
      );
      if (response?.data?.success) {
        successToast('Display setting has been saved successfully.');
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={`Are you sure that you want to  ${
          recordId?.video_action === 1 ? 'show' : 'hide'
        } this video setting?`}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(videoSettingColumns, (column: any, index: number) => (
              <TableCell key={index} align={column.align} width={column?.width}>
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
              columnNum={_size(videoSettingColumns)}
              rowsNum={_size(videoSettingsList) || 5}
            />
          ) : _size(videoSettingsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(videoSettingColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(videoSettingsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company_name}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        list?.company_settings?.video_action === 1
                          ? true
                          : false
                      }
                      onChange={() => {
                        setRecordId({
                          org_id: list?.id,
                          video_action:
                            list?.company_settings?.video_action === 1 ? 0 : 1,
                        });
                        setChangeStatusModal(!changeStatusModal);
                      }}
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-button-background-alt)'
                    className='cursor-pointer user-select'
                    whiteSpace='nowrap'
                    onClick={() =>
                      changeDisplaySetting(
                        list?.id,
                        list?.company_settings?.video_setting
                      )
                    }
                  >
                    {list?.company_settings?.video_setting === 1
                      ? 'View All'
                      : 'Show Organization Specify Video'}
                  </Typography>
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
