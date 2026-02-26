// Libraries
import { useState, Fragment } from 'react';
import styled from '@emotion/styled';
import { useRouter } from 'next/navigation';
import Collapse from '@mui/material/Collapse';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _include from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import { TableTabStyled } from '@/styles/common';
import Popover from '@/components/Popover';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import ResetPasswordModal from '@/components/Modal/resetPasswordModal';
import ClearChatModal from './clearChatModal';
import SetZipPasswordModal from './setZipPasswordModal';
import ActivePluginsModal from './activePluginsModal';
import AssignLanguagesModal from './assignLanguagesModal';
import CensusFrequency from './censusFrequencyModal';
import AddAgreementModal from './addAgreementModal';
import AssignBrokerModal from './assignBrokerModal';
import AssignCoachModal from './assignCoachModal';
import AssignMarketingManagerModal from './assignMarketingManagerModal';
import AssignDataManagerModal from './assignDataManagerModal';
import AssignClientEngagementManagerModal from './assignClientEngagementManagerModal';
import ManageDiseasesModal from './manageDiseasesModal';

// Utils
import ROLE from '@common/constants/roles';
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { organizationColumns } from '@/utils/tableColumns';
import { updatePageAndRefresh } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { ROLE_NAME } from '@common/constants/roleNames';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  EditIcon,
  DeleteIcon,
  DownIcon,
  UpIcon,
  UserPlusIcon,
} from '@/images/table';
// Icons
import {
  AgreementIcon,
  AssignLanguageIcon,
  CleanChatIcon,
  CustomizeDashboardIcon,
  DepartmentOrgIcon,
  GeneralSettingIcon,
  WidgetManagementIcon,
  LocationOrgIcon,
  ResetPasswordIcon,
  ZipPasswordIcon,
  FrequencyIcon,
  QuickLinkIcon,
  BiometricProgramIcon,
} from '@/images/org';

const StyledListItem = styled(ListItem)`
  cursor: pointer;

  &:hover {
    background-color: var(--color-select-box-items-hover);
  }
`;

const organizationsTabList = (organizationId: number) => [
  {
    id: 1,
    icon: <GeneralSettingIcon />,
    name: 'General Settings',
    pathname: `/organizations/${organizationId}/general-settings`,
  },
  {
    id: 2,
    icon: <CustomizeDashboardIcon />,
    name: 'Customize Dashboard',
    pathname: `/organizations/${organizationId}/dashboard`,
  },
  {
    id: 3,
    icon: <DepartmentOrgIcon />,
    name: 'Departments',
    pathname: `/organizations/${organizationId}/departments`,
  },
  {
    id: 4,
    icon: <LocationOrgIcon />,
    name: 'Locations',
    pathname: `/organizations/${organizationId}/locations`,
  },
  {
    id: 5,
    icon: <GeneralSettingIcon />,
    name: 'Active Plugins',
    pathname: '#',
  },
  {
    id: 6,
    icon: <ResetPasswordIcon />,
    name: 'Reset Password',
    pathname: '#',
  },
  {
    id: 7,
    icon: <AssignLanguageIcon />,
    name: 'Assign Languages',
    pathname: '#',
  },
  {
    id: 8,
    icon: <ZipPasswordIcon />,
    name: 'Automatic Report Password',
    pathname: '#',
  },
  {
    id: 9,
    icon: <CleanChatIcon />,
    name: 'Clean Chat',
    pathname: '#',
  },
  {
    id: 10,
    icon: <FrequencyIcon />,
    name: 'Census Frequency',
    pathname: '#',
  },
  {
    id: 11,
    icon: <AgreementIcon />,
    name: 'Agreement',
    pathname: '#',
  },
  {
    id: 12,
    icon: <FrequencyIcon />,
    name: 'Documents',
    pathname: `/organizations/${organizationId}/documents`,
  },
  {
    id: 13,
    icon: <GeneralSettingIcon />,
    name: 'Manage Diseases',
    pathname: '#',
  },
  {
    id: 14,
    icon: <WidgetManagementIcon />,
    name: 'Upcoming Activities',
    pathname: `/organizations/${organizationId}/upcoming-activities`,
  },
  {
    id: 15,
    icon: <QuickLinkIcon />,
    name: 'Quicklink',
    pathname: `/organizations/${organizationId}/quicklink`,
  },
  {
    id: 16,
    icon: <FrequencyIcon />,
    name: 'Add SSO',
    pathname: `/organizations/${organizationId}/add-sso`,
  },
  {
    id: 17,
    icon: <BiometricProgramIcon />,
    name: 'Biometric Program',
    pathname: `/organizations/${organizationId}/biometric-program`,
  },
];

const moduleListOrganizationTable = [
  {
    id: 1,
    name: ROLE_NAME[19],
  },
  {
    id: 2,
    name: ROLE_NAME[20],
  },
  {
    id: 3,
    name: ROLE_NAME[22],
  },
  {
    id: 4,
    name: ROLE_NAME[7],
  },
  { id: 5, name: ROLE_NAME[39] },
  {
    id: 6,
    name: ROLE_NAME[25],
  },
  {
    id: 7,
    name: ROLE_NAME[12],
  },
  {
    id: 8,
    name: ROLE_NAME[42],
  },
];

const Table = ({
  userRole,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  organizationsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setDataPackage,
  setDiseaseManagement,
  setNewAutomaticReportPassword,
  setOrganizationsListActions,
}: any) => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [activePluginsModal, setActivePluginsModal] = useState(false);
  const [assignLanguagesModal, setAssignLanguagesModal] = useState(false);
  const [resetPasswordModal, setResetPasswordModal] = useState(false);
  const [zipPasswordModal, setZipPasswordModal] = useState(false);
  const [clearChatModal, setClearChatModal] = useState(false);
  const [censusFrequencyModal, setCensusFrequencyModal] = useState(false);
  const [addAgreementModal, setAddAgreementModal] = useState(false);
  const [assignBrokerModal, setAssignBrokerModal] = useState(false);
  const [assignCoachModal, setAssignCoachModal] = useState(false);
  const [marketingManagerModal, setMarketingManagerModal] = useState(false);
  const [dataManagerModal, setDataManagerModal] = useState(false);
  const [
    assignClientEngagementManagerModal,
    setAssignClientEngagementManagerModal,
  ] = useState(false);
  const [manageDiseasesModal, setManageDiseasesModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/organizations',
    });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery('/organization/delete', recordId);
      if (response?.data?.success) {
        successToast('Organization has been deleted successfully.');
        setRecordId(NULL);
        return updatePageAndRefresh(
          currentPage,
          organizationsList,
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

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setOrganizationsListActions({
      actionName: 'update',
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/organization/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Organization is ${
            recordId?.status === 1 ? 'activated' : 'deactivated'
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

  const resetPassword = async () => {
    setResetPasswordModal(!resetPasswordModal);
    try {
      const response: any = await addUpdateQuery(
        '/organization/org-reset-password',
        recordId
      );
      if (response?.data?.success) {
        setRecordId(NULL);
        return successToast('Password has been reset successfully.');
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const clearChat = async () => {
    setClearChatModal(!clearChatModal);
    try {
      const response: any = await addUpdateQuery(
        '/chat/chat/clean-chat',
        recordId
      );
      if (response?.data?.success) {
        setRecordId(NULL);
        return successToast('Organization chat has been cleared successfully.');
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  const handleActions = (
    organizationId: number,
    organizationCode: string,
    tabId: number,
    route: string,
    list: any
  ) => {
    const modalActions: Record<number, () => void> = {
      5: () => {
        setRecordId({
          id: organizationId,
          membershipPlanId: list?.membership_plan_id,
        });
        setActivePluginsModal(!activePluginsModal);
      },
      6: () => {
        setRecordId({ code: organizationCode });
        setResetPasswordModal(!resetPasswordModal);
      },
      7: () => {
        setRecordId({ id: organizationId });
        setAssignLanguagesModal(!assignLanguagesModal);
      },
      8: () => {
        setRecordId({
          id: organizationId,
          password: list?.company_meta?.zip_report_password,
        });
        setZipPasswordModal(!zipPasswordModal);
      },
      9: () => {
        setRecordId({ org_id: organizationId, code: organizationCode });
        setClearChatModal(!clearChatModal);
      },
      10: () => {
        setRecordId({ id: organizationId });
        setCensusFrequencyModal(!censusFrequencyModal);
      },
      11: () => {
        setRecordId({ id: organizationId });
        setAddAgreementModal(!addAgreementModal);
      },
      13: () => {
        setRecordId({ id: organizationId });
        setManageDiseasesModal(!manageDiseasesModal);
      },
    };

    if (modalActions[tabId]) return modalActions[tabId]();
    return router.push(route);
  };

  const dropDownModules = (id: number, organizationId: number) => {
    if (id === 7)
      return router.push(`/organizations/${organizationId}/assign-champion`);

    const config: Record<number, { props?: object; toggleModal: () => void }> =
      {
        1: {
          props: { id: organizationId, isGlobalCoach: true },
          toggleModal: () => setAssignCoachModal(!assignCoachModal),
        },
        2: {
          props: { id: organizationId, isGlobalCoach: false },
          toggleModal: () => setAssignCoachModal(!assignCoachModal),
        },
        3: {
          props: { id: organizationId, isBrokerAdmin: true },
          toggleModal: () => setAssignBrokerModal(!assignBrokerModal),
        },
        4: {
          props: { id: organizationId, isBrokerAdmin: false },
          toggleModal: () => setAssignBrokerModal(!assignBrokerModal),
        },
        5: {
          toggleModal: () => setMarketingManagerModal(!marketingManagerModal),
        },
        6: {
          toggleModal: () => setDataManagerModal(!dataManagerModal),
        },
      };

    const fallbackAction = {
      props: {},
      toggleModal: () =>
        setAssignClientEngagementManagerModal(
          !assignClientEngagementManagerModal
        ),
    };

    const action = config[id] || fallbackAction;
    setRecordId({ id: organizationId, ...(action.props || {}) });
    action.toggleModal();
  };

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='organization'
      />
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        title='organization'
      />
      <ActivePluginsModal
        openModal={activePluginsModal}
        toggle={() => setActivePluginsModal(!activePluginsModal)}
        recordId={recordId}
        setRecordId={setRecordId}
        setDataPackage={setDataPackage}
        setDiseaseManagement={setDiseaseManagement}
      />
      <AssignLanguagesModal
        openModal={assignLanguagesModal}
        toggle={() => setAssignLanguagesModal(!assignLanguagesModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <ResetPasswordModal
        openModal={resetPasswordModal}
        toggle={() => setResetPasswordModal(!resetPasswordModal)}
        resetPassword={resetPassword}
        setRecordId={setRecordId}
      />
      {zipPasswordModal && (
        <SetZipPasswordModal
          openModal={zipPasswordModal}
          toggle={() => setZipPasswordModal(!zipPasswordModal)}
          recordId={recordId}
          setRecordId={setRecordId}
          setNewAutomaticReportPassword={setNewAutomaticReportPassword}
        />
      )}
      <ClearChatModal
        openModal={clearChatModal}
        toggle={() => setClearChatModal(!clearChatModal)}
        clearChat={clearChat}
        setRecordId={setRecordId}
      />
      {censusFrequencyModal && (
        <CensusFrequency
          openModal={censusFrequencyModal}
          toggle={() => setCensusFrequencyModal(!censusFrequencyModal)}
          recordId={recordId}
          setRecordId={setRecordId}
        />
      )}
      {addAgreementModal && (
        <AddAgreementModal
          openModal={addAgreementModal}
          toggle={() => setAddAgreementModal(!addAgreementModal)}
          recordId={recordId}
          setRecordId={setRecordId}
        />
      )}
      <ManageDiseasesModal
        openModal={manageDiseasesModal}
        toggle={() => setManageDiseasesModal(!manageDiseasesModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <AssignCoachModal
        openModal={assignCoachModal}
        toggle={() => setAssignCoachModal(!assignCoachModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <AssignBrokerModal
        openModal={assignBrokerModal}
        toggle={() => setAssignBrokerModal(!assignBrokerModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <AssignMarketingManagerModal
        openModal={marketingManagerModal}
        toggle={() => setMarketingManagerModal(!marketingManagerModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <AssignDataManagerModal
        openModal={dataManagerModal}
        toggle={() => setDataManagerModal(!dataManagerModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <AssignClientEngagementManagerModal
        openModal={assignClientEngagementManagerModal}
        toggle={() =>
          setAssignClientEngagementManagerModal(
            !assignClientEngagementManagerModal
          )
        }
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(organizationColumns, (column: any, index: number) => (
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
              columnNum={_size(organizationColumns)}
              rowsNum={_size(organizationsList) || 5}
            />
          ) : _size(organizationsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(organizationColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(organizationsList, (list: any, index: any) => {
              let backgroundColor =
                (index + 1) % 2 === 0
                  ? 'expand-table-bg-white'
                  : 'expand-table-bg-gray';
              return (
                <Fragment key={index}>
                  <TableRow className={clsx('cursor-pointer', backgroundColor)}>
                    <TableCell
                      onClick={() =>
                        setOpenCollapsibleRow(
                          openCollapsibleRow === list?.id ? false : list?.id
                        )
                      }
                    >
                      <Stack
                        direction='row'
                        alignItems='center'
                        flexWrap='wrap'
                        columnGap={6}
                        rowGap={2}
                        marginTop={1}
                        marginBottom={1.2}
                      >
                        <Box
                          minWidth={{ lg: 200, xl: 225 }}
                          maxWidth={{ lg: 200, xl: 225 }}
                        >
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-table-body-text)'
                          >
                            {list?.company_name}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-table-body-text)'
                          >
                            <Typography
                              variant='caption'
                              fontSize={{ lg: 14, xl: 16 }}
                              marginRight={0.375}
                            >
                              ID :
                            </Typography>
                            {list?.id}
                          </Typography>
                        </Box>
                      </Stack>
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
                            color='var(--color-table-body-text)'
                          >
                            <Typography
                              variant='caption'
                              fontSize={{ lg: 14, xl: 16 }}
                              marginRight={0.375}
                            >
                              Company Code :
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
                            color='var(--color-table-body-text)'
                          >
                            <Typography
                              variant='caption'
                              fontSize={{ lg: 14, xl: 16 }}
                              marginRight={0.375}
                            >
                              Type :
                            </Typography>
                            {list?.company_type?.company_type}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            fontSize={{ lg: 14, xl: 16 }}
                            color='var(--color-table-body-text)'
                          >
                            <Typography
                              variant='caption'
                              fontSize={{ lg: 14, xl: 16 }}
                              marginRight={0.375}
                            >
                              Location :
                            </Typography>
                            {list?.street_address || EMPTY_FIELD}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction='row' alignItems='center' spacing={1.3}>
                        <Switch
                          defaultChecked={list?.status === 1 ? true : false}
                          onChange={() => {
                            setRecordId({
                              id: list?.id,
                              status: list?.status === 1 ? 0 : 1,
                            });
                            setChangeStatusModal(!changeStatusModal);
                          }}
                        />
                        <ActionButton
                          path={`/organizations/${list?.id}/organization-info`}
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
                            setDeleteConfirmationModal(
                              !deleteConfirmationModal
                            );
                          }}
                        />
                        {_include(
                          [
                            ROLE.SUPER_ADMIN,
                            ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
                          ],
                          userRole
                        ) && (
                          <Popover
                            button={
                              <ActionButton
                                icon={<UserPlusIcon />}
                                title='Assign role'
                              />
                            }
                            content={
                              <List>
                                {_map(
                                  moduleListOrganizationTable,
                                  (item, index) => (
                                    <StyledListItem
                                      key={index}
                                      onClick={() =>
                                        dropDownModules(item?.id, list?.id)
                                      }
                                    >
                                      <Typography
                                        fontSize={{ lg: 14, xl: 16 }}
                                        fontWeight={400}
                                        color='var(--color-input-text-border)'
                                      >
                                        {item?.name}
                                      </Typography>
                                    </StyledListItem>
                                  )
                                )}
                              </List>
                            }
                          />
                        )}
                      </Stack>
                    </TableCell>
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
                  </TableRow>
                  <TableRow className={clsx(backgroundColor)}>
                    <TableCell className='expand-table-padding' colSpan={1}>
                      <Collapse
                        in={list?.id === openCollapsibleRow}
                        timeout='auto'
                        unmountOnExit
                      >
                        <Box margin='0 0 20px 0'>
                          <Stack
                            direction='row'
                            alignItems='center'
                            flexWrap='wrap'
                            gap={1.3}
                          >
                            {_map(
                              organizationsTabList(list?.id),
                              (items, key) => {
                                const isFrequency =
                                  items?.name === 'Frequency' &&
                                  list?.companytype_id !== 3;
                                const isManageDiseases =
                                  items?.name === 'Manage Diseases' &&
                                  list?.diseasemanagement !== 1;
                                if (isFrequency || isManageDiseases) return;
                                return (
                                  <TableTabStyled
                                    key={key}
                                    onClick={() =>
                                      handleActions(
                                        list?.id,
                                        list?.code,
                                        items?.id,
                                        items?.pathname,
                                        list
                                      )
                                    }
                                  >
                                    {items?.icon}
                                    <Typography
                                      className='tab-name'
                                      color='var(--color-button-background-alt)'
                                      fontSize={14}
                                      marginLeft={1.25}
                                    >
                                      {items?.name}
                                    </Typography>
                                  </TableTabStyled>
                                );
                              }
                            )}
                          </Stack>
                        </Box>
                      </Collapse>
                    </TableCell>
                    <TableCell className='expand-table-padding' colSpan={2} />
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
