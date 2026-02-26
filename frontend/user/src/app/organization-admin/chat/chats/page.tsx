'use client';

import React, { useEffect } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import {
  ChatDepartmentSVG,
  ChatLocationSVG,
  ChatSvg,
  ChatTeamSVG,
  ChatUserSVG,
} from '@/images/module';
import PageContainer from '@/components/Container/pageContainer';
import WithRole from '@/utils/withRole';
import ChatTable from './components/Table';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { chatsPaginate } from '@/redux/actions/oragnizationActions/chat';
import { setChatsPaginate } from '@/redux/slices/organizationSlices/chatSlice';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Chat = () => {
  const { getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [sortingData] = useState({
    order: 'DESC',
    order_by: '',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    chatsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.chat);

  const serverErrorToast = useServerToast();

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

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.CHAT,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      org_id: user.org_id,
      role_id: user.role_id,
      ...filters,
    };
    setLoading(true);
    const res = await chatsPaginate(getPaginationQuery, payload);

    if (res?.success === 1) {
      const finalList = _map(res?.data, (item: any, key) => {
        return {
          id: key,
          title: item.title,
          total: item.total,
          button:
            key === 'spec_dep'
              ? { icon: <ChatDepartmentSVG />, text: 'Select Department' }
              : key === 'spec_loc'
              ? { icon: <ChatLocationSVG />, text: 'Select Location' }
              : key === 'spec_team'
              ? { icon: <ChatTeamSVG />, text: 'Select Team' }
              : key === 'spec_user'
              ? { icon: <ChatUserSVG />, text: 'Select User' }
              : { icon: <ChatSvg />, text: 'Start Chat' },
          url:
            key === 'spec_dep'
              ? ORG_ROUTE.DEPARTMENTS_CHAT
              : key === 'spec_loc'
              ? ORG_ROUTE.LOCATIONS_CHAT
              : key === 'spec_team'
              ? ORG_ROUTE.TEAMS_CHAT
              : key === 'spec_user'
              ? ORG_ROUTE.USERS_CHAT
              : ORG_ROUTE.ORG_CHAT,
        };
      });

      dispatch(
        setChatsPaginate({
          list: finalList,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setChatsPaginate({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sortingData,
          refetch: false,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.CHAT}?search=${encodeURIComponent(values.searchValue) || ''}`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(ORG_ROUTE.CHAT);
  };

  return (
    <PageContainer moduleTitle='Chat' pageTitle={'Chat With'} plugin='Chat'>
      <ChatTable
        loading={loading}
        handlePageChange={handlePageChange}
        paginate={paginate}
        paginateData={list}
        handleFilterSubmit={handleFilterSubmit}
        handleFilterReset={handleFilterReset}
      />
    </PageContainer>
  );
};

export default WithRole(Chat, modulesAccess.chat.chat);
