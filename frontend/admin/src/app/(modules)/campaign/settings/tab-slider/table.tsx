// Libraries
import { useState } from 'react';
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
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { tabSliderSettingsColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  tabSliderSettingsList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setTabSliderSettingsListActions,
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
      basePath: '/campaign/settings/tab-slider',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setTabSliderSettingsListActions({
      id: recordId?.org_id,
      fieldName: recordId?.col === 1 ? 'activity_page_tab' : 'dashboard_tab',
      newValues:
        recordId?.col === 1
          ? recordId?.activity_page_tab
          : recordId?.dashboard_tab,
    });
    try {
      const response: any = await addUpdateQuery(
        '/campaign/slider-settings/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        const successToastCol1 = `Activity page setting has been ${
          recordId?.activity_page_tab === 1 ? 'show' : 'hide'
        } successfully.`;
        const successToastCol2 = `Dashboard setting has been ${
          recordId?.dashboard_tab === 1 ? 'show' : 'hide'
        } successfully.`;
        successToast(recordId?.col === 1 ? successToastCol1 : successToastCol2);
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const customTitleForCol1 = `Are you sure that you want to  ${
    recordId?.activity_page_tab === 1 ? 'show' : 'hide'
  } this activity page setting?`;
  const customTitleForCol2 = `Are you sure that you want to  ${
    recordId?.dashboard_tab === 1 ? 'show' : 'hide'
  } this dashboard setting?`;

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={
          recordId?.col === 1 ? customTitleForCol1 : customTitleForCol2
        }
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(tabSliderSettingsColumns, (column: any, index: number) => (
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
              columnNum={_size(tabSliderSettingsColumns)}
              rowsNum={_size(tabSliderSettingsList) || 5}
            />
          ) : _size(tabSliderSettingsList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(tabSliderSettingsColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(tabSliderSettingsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company_name || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        list?.slidersettings?.activity_page_tab === 1
                          ? true
                          : false
                      }
                      onChange={() => {
                        setRecordId({
                          col: 1,
                          id: list?.slidersettings?.id,
                          org_id: list?.id,
                          activity_page_tab:
                            list?.slidersettings?.activity_page_tab === 1
                              ? 0
                              : 1,
                        });
                        setChangeStatusModal(!changeStatusModal);
                      }}
                    />
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        list?.slidersettings?.dashboard_tab === 1 ? true : false
                      }
                      onChange={() => {
                        setRecordId({
                          col: 2,
                          id: list?.slidersettings?.id,
                          org_id: list?.id,
                          dashboard_tab:
                            list?.slidersettings?.dashboard_tab === 1 ? 0 : 1,
                        });
                        setChangeStatusModal(!changeStatusModal);
                      }}
                    />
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
