// Libraries
import { useState, Fragment } from 'react';
import Collapse from '@mui/material/Collapse';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import InfoButton from '@/components/InfoButton';
import { CustomTableCell } from '@/styles/common';
import ContactDetailsModal from './contactDetailsModal';

// Utils
import {
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { coachDashboardClientInformationColumns } from '@/utils/tableColumns';
import { getUserFullName } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  DownIcon,
  UpIcon,
  CommentsIcon,
  IncentiveSummaryIcon,
  EHAAssessmentIcon,
  EventAttendanceIcon,
  AddBiometricIcon,
  MyPlanIcon,
  CheckBoxIcon,
  CancelBoxIcon,
} from '@/images/table';

const Table = ({ loading, usersList, setLoading, refresh }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [contactDetailsModal, setContactDetailsModal] = useState(false);

  const changeStatus = async () => {
    setLoading(true);
    setChangeStatusModal(!changeStatusModal);
    try {
      const response: any = await addUpdateQuery(
        '/events/event/mark-attendance',
        recordId
      );
      if (response?.data?.success) {
        successToast(
          `Attendance has been ${
            recordId?.status === 1 ? 'add' : 'remove'
          } successfully.`
        );
        setRecordId(NULL);
        return refresh();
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
      <ContactDetailsModal
        openModal={contactDetailsModal}
        toggle={() => setContactDetailsModal(!contactDetailsModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={`Are you sure that you want to  ${
          recordId?.status === 1 ? 'add' : 'remove'
        } this attendance?`}
      />
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              coachDashboardClientInformationColumns,
              (column: any, index: number) => (
                <CustomTableCell
                  key={index}
                  align={column?.align}
                  width={column?.width}
                  columnMinWidth={column?.minWidth}
                >
                  {column.title}
                </CustomTableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(coachDashboardClientInformationColumns)}
              rowsNum={_size(usersList) || 5}
            />
          ) : _size(usersList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(coachDashboardClientInformationColumns)}
                align='center'
              >
                {START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(usersList, (list: any, index: any) => {
              let backgroundColor =
                (index + 1) % 2 === 0
                  ? 'expand-table-bg-white'
                  : 'expand-table-bg-gray';
              return (
                <Fragment key={index}>
                  <TableRow className={clsx('cursor-pointer', backgroundColor)}>
                    <TableCell>
                      <ActionButton
                        icon={
                          list?.id === openCollapsibleRow ? (
                            <UpIcon />
                          ) : (
                            <DownIcon />
                          )
                        }
                        title={
                          list?.id === openCollapsibleRow
                            ? 'Collapse'
                            : 'Expand'
                        }
                        onClick={() =>
                          setOpenCollapsibleRow(
                            openCollapsibleRow === list?.id ? false : list?.id
                          )
                        }
                      />
                    </TableCell>
                    <TableCell
                      onClick={() =>
                        setOpenCollapsibleRow(
                          openCollapsibleRow === list?.id ? false : list?.id
                        )
                      }
                    >
                      {getUserFullName(
                        list?.user?.full_name,
                        list?.user?.email
                      )}
                    </TableCell>
                    <TableCell>{list?.user?.company?.company_name}</TableCell>
                    <TableCell>{list?.user?.username}</TableCell>
                    <TableCell>{list?.event_name}</TableCell>
                    <TableCell>{list?.slotTiming?.slotdate}</TableCell>
                    <TableCell>{list?.slotTiming?.slotstarttime}</TableCell>
                    <TableCell>{list?.userBookingList?.lang}</TableCell>
                    <TableCell>
                      <Stack
                        direction='row'
                        alignItems='center'
                        spacing={1.3}
                        onClick={() => {
                          setContactDetailsModal(!contactDetailsModal);
                          setRecordId({
                            contact: list?.userBookingList?.ev_contact,
                            extension: list?.userBookingList?.ev_extension,
                            homeContact: list?.user?.userSetting?.hphone,
                          });
                        }}
                      >
                        {list?.userBookingList?.ev_contact}
                        <InfoButton content='Contact Details' />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      {list?.userBookingList?.ev_extension || EMPTY_FIELD}
                    </TableCell>
                    <TableCell>{list?.user?.timezone}</TableCell>
                    <TableCell>{list?.timezone_name}</TableCell>
                    <TableCell>
                      <Stack direction='row' alignItems='center' spacing={1.3}>
                        {list?.userBookingList?.ev_attend_status === 1 ? (
                          <ActionButton
                            icon={<CheckBoxIcon />}
                            title='Remove Attendance'
                            onClick={() => {
                              setRecordId({
                                id: list?.userBookingList?.id,
                                status: 0,
                              });
                              setChangeStatusModal(!changeStatusModal);
                            }}
                          />
                        ) : (
                          <ActionButton
                            icon={<CancelBoxIcon />}
                            title='Add Attendance'
                            onClick={() => {
                              setRecordId({
                                id: list?.userBookingList?.id,
                                status: 1,
                              });
                              setChangeStatusModal(!changeStatusModal);
                            }}
                          />
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                  <TableRow className={clsx(backgroundColor)}>
                    <TableCell className='expand-table-padding' colSpan={13}>
                      <Collapse
                        in={list?.id === openCollapsibleRow}
                        timeout='auto'
                        unmountOnExit
                      >
                        <Box margin='15px 0px'>
                          <Stack
                            direction='row'
                            alignItems='center'
                            flexWrap='wrap'
                            columnGap={6}
                            rowGap={2}
                            marginBottom={1.2}
                          >
                            <Box
                              minWidth={{ lg: 200, xl: 225 }}
                              maxWidth={{ lg: 200, xl: 225 }}
                            >
                              <Typography
                                fontSize={{ lg: 14, xl: 16 }}
                                color='var(--color-title)'
                              >
                                <Typography
                                  fontSize={{ lg: 14, xl: 16 }}
                                  marginRight={0.375}
                                >
                                  HRA Score :
                                </Typography>
                                {list?.code}
                              </Typography>
                            </Box>
                            <Box
                              minWidth={{ lg: 225, xl: 235 }}
                              maxWidth={{ lg: 225, xl: 235 }}
                            >
                              <Typography
                                fontSize={{ lg: 14, xl: 16 }}
                                color='var(--color-title)'
                              >
                                <Typography
                                  fontSize={{ lg: 14, xl: 16 }}
                                  marginRight={0.375}
                                >
                                  Biometric Score :
                                </Typography>
                                {list?.code}
                              </Typography>
                            </Box>
                            <Box>
                              <Stack
                                direction='row'
                                alignItems='center'
                                spacing={1.3}
                              >
                                <Box>
                                  <Typography
                                    fontSize={{ lg: 14, xl: 16 }}
                                    color='var(--color-title)'
                                  >
                                    <Typography
                                      fontSize={{ lg: 14, xl: 16 }}
                                      marginRight={0.375}
                                    >
                                      Actions :
                                    </Typography>
                                  </Typography>
                                </Box>
                                <ActionButton
                                  path={`/administration/users/${list?.id}/comments`}
                                  icon={<CommentsIcon />}
                                  title='Comments'
                                />
                                <ActionButton
                                  path={`/administration/users/${list?.id}/incentive-summary`}
                                  icon={<IncentiveSummaryIcon />}
                                  title='Incentive Summary'
                                />
                                <ActionButton
                                  path={`/administration/users/540963/eha-assessment`}
                                  icon={<EHAAssessmentIcon />}
                                  title='EHA Assessment'
                                />
                                <ActionButton
                                  path={`/administration/users/${list?.id}/biometric`}
                                  icon={<AddBiometricIcon />}
                                  title='Biometric'
                                />
                                <ActionButton
                                  path={`/administration/users/${list?.id}/event-attendance`}
                                  icon={<EventAttendanceIcon />}
                                  title='Event Attendance'
                                />
                                <ActionButton
                                  path={`/administration/users/${list?.id}/my-plan`}
                                  icon={<MyPlanIcon />}
                                  title='My Plan'
                                />
                              </Stack>
                            </Box>
                          </Stack>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </Fragment>
              );
            })
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
