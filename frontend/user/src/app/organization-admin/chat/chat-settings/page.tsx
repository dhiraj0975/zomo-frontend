'use client';

import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import CustomizedSwitch from '@/components/Switch/Switch';

import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import Filter from '@/components/Filter';
import { chatSettingsColumns } from '@/utils/tableColumns';
import PageContainer from '@/components/Container/pageContainer';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import Button from '@/components/Button';
import WithRole from '@/utils/withRole';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { updateOrganizationSettings } from '@/redux/actions/oragnizationActions/organization';
import {
  addUpdateChatSettings,
  chatSetttingsPaginate,
} from '@/redux/actions/oragnizationActions/chat';
import { setChatSettingPaginate } from '@/redux/slices/organizationSlices/chatSlice';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { setCompanySettings } from '@/utils/localStorage';

const ChatSettings = () => {
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Chat'],
    },
  });
  const { t } = useTranslation();
  const router = useRouter();
  const { user, companySettings } = useAuth();
  // const { companySettings } = useSelector(
  //   (state: RootState) => state.commonSlice
  // );
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const {
    chatSettingList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.chat);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'id',
  });

  const [loading, setLoading] = useState(false);
  const [chatPrivate, setChatPrivate] = useState(
    companySettings?.chat_type || 0
  );
  const [checkedList, setCheckedList] = useState<any>([]);
  const [checkAll, setCheckAll] = useState<any>({
    chat_with_dept: 0,
    chat_with_loc: 0,
    chat_with_team: 0,
    chat_with_users: 0,
    chat_own_team: 0,
  });
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const payload = {
      org_id: user.org_id,
      page: newPage || 1,
      limit: limit || LIMIT,
      ...sorting,
      ...filters,
    };
    const res = await chatSetttingsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      const { list, page, pages, total, limit } = res?.data;
      dispatch(
        setChatSettingPaginate({
          list,
          paginate: {
            page,
            pages,
            limit,
            total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setChatSettingPaginate({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sortingData,
          refresh: false,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!_isEmpty(list)) {
      setCheckAll({
        chat_with_dept: list.every((item: any) => item.chat_with_dept === 1)
          ? 1
          : 0,
        chat_with_loc: list.every((item: any) => item.chat_with_loc === 1)
          ? 1
          : 0,
        chat_with_team: list.every((item: any) => item.chat_with_team === 1)
          ? 1
          : 0,
        chat_with_users: list.every((item: any) => item.chat_with_users === 1)
          ? 1
          : 0,
        chat_own_team: list.every((item: any) => item.chat_own_team === 1)
          ? 1
          : 0,
      });
      setCheckedList(list);
    }
  }, [list]);

  const handlePageChange = (page: any, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.CHAT_SETTINGS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      filter_by: 'full_name',
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.push(
      `${ORG_ROUTE.CHAT_SETTINGS}?search=${
        encodeURIComponent(values.searchValue) || ''
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.push(ORG_ROUTE.CHAT_SETTINGS);
  };

  const handleCheckBoxChange = (selectedRowId: any, type: any) => {
    if (selectedRowId === 'allSelected') {
      setCheckAll((prev: any) => {
        const newValue = prev[type] === 1 ? 0 : 1;
        setCheckedList((prevList: any[]) =>
          prevList.map((row) => ({
            ...row,
            [type]: newValue,
          }))
        );
        return {
          ...prev,
          [type]: newValue,
        };
      });
      return;
    }
    setCheckAll((prev: any) => ({
      ...prev,
      [type]: 0,
    }));
    setCheckedList((prevList: any[]) =>
      prevList.map((row) =>
        row.user_id === selectedRowId
          ? { ...row, [type]: row[type] === 1 ? 0 : 1 }
          : row
      )
    );
  };

  const handlePrivateChatSettings = async (type: any) => {
    const payload = {
      org_id: user.org_id,
      chat_type: type,
    };
    setLoading(true);
    const res = await updateOrganizationSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      setCompanySettings({ ...companySettings, chat_type: type });
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleChatSettingSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      chatSettings: checkAll,
      org_id: user.org_id,
      user_ids: _map(checkedList, (row) => ({
        id: row.id,
        user_id: row.user_id,
        ...(!checkAll['chat_with_dept']
          ? { chat_with_dept: row.chat_with_dept }
          : {}),
        ...(!checkAll['chat_with_loc']
          ? { chat_with_loc: row.chat_with_loc }
          : {}),
        ...(!checkAll['chat_with_team']
          ? { chat_with_team: row.chat_with_team }
          : {}),
        ...(!checkAll['chat_own_team']
          ? { chat_own_team: row.chat_own_team }
          : {}),
        ...(!checkAll['chat_with_users']
          ? { chat_with_users: row.chat_with_users }
          : {}),
      })),
    };
    const res = await addUpdateChatSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      refresh(currentPage, filtersData, sortingData, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer moduleTitle='Chat' pageTitle='Chat Setting' plugin='Chat'>
      <Stack direction={'row'} gap={'14px'}>
        <Typography variant='body2'>{t('Private')}</Typography>
        <CustomizedSwitch
          defaultChecked={chatPrivate === 1 ? false : true}
          onChange={() => {
            setChatPrivate(chatPrivate === 1 ? 0 : 1);
            handlePrivateChatSettings(chatPrivate === 1 ? 0 : 1);
          }}
        />
        <Typography variant='body2'>{t('Public')}</Typography>
      </Stack>
      {chatPrivate === 0 && (
        <Fragment>
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />

          <CustomTable
            col={chatSettingsColumns}
            handlePageChange={handlePageChange}
            limit={paginate?.limit}
            page={paginate?.page}
            totalRecords={paginate?.total}
            totalPages={paginate?.pages}
            pagination={true}
            multiCheckComponent={(item: any) => {
              return (
                <Stack direction={'row'} alignItems={'center'} gap={0.5}>
                  <CheckBoxButton
                    checked={checkAll?.[item.key] === 1 ? true : false}
                    onClick={() => {
                      handleCheckBoxChange('allSelected', item.key);
                    }}
                  />
                  {t(item.title)}
                </Stack>
              );
            }}
          >
            {loading ? (
              <TableRowsLoader
                columnNum={_size(chatSettingsColumns)}
                rowsNum={LIMIT}
              />
            ) : _size(checkedList) === 0 ? (
              <EmptyTable colNum={_size(chatSettingsColumns)} />
            ) : (
              _map(checkedList, (row) => (
                <TableRow key={row.user_id}>
                  <TableCell>{row?.user?.full_name || EMPTY_FIELD}</TableCell>
                  <TableCell>
                    <CheckBoxButton
                      checked={
                        checkAll['chat_with_dept'] === 1
                          ? true
                          : row.chat_with_dept === 1
                          ? true
                          : false
                      }
                      onClick={() => {
                        handleCheckBoxChange(row.user_id, 'chat_with_dept');
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <CheckBoxButton
                      checked={
                        checkAll['chat_with_loc'] === 1
                          ? true
                          : row.chat_with_loc === 1
                          ? true
                          : false
                      }
                      onClick={() => {
                        handleCheckBoxChange(row.user_id, 'chat_with_loc');
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <CheckBoxButton
                      checked={
                        checkAll['chat_with_team'] === 1
                          ? true
                          : row.chat_with_team === 1
                          ? true
                          : false
                      }
                      onClick={() => {
                        handleCheckBoxChange(row.user_id, 'chat_with_team');
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <CheckBoxButton
                      checked={
                        checkAll['chat_own_team'] === 1
                          ? true
                          : row.chat_own_team === 1
                          ? true
                          : false
                      }
                      onClick={() => {
                        handleCheckBoxChange(row.user_id, 'chat_own_team');
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <CheckBoxButton
                      checked={
                        checkAll['chat_with_users'] === 1
                          ? true
                          : row.chat_with_users === 1
                          ? true
                          : false
                      }
                      onClick={() => {
                        handleCheckBoxChange(row.user_id, 'chat_with_users');
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </CustomTable>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            effect='progress'
            onClick={handleChatSettingSubmit}
            text='Save Settings'
            minwidth={'fit-content'}
          />
        </Fragment>
      )}
    </PageContainer>
  );
};

export default WithRole(ChatSettings, modulesAccess.chat.chatSettings);
