'use client';

import React, { useEffect } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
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
import { BackSvg, ChatSvg } from '@/images/module';
import PageContainer from '@/components/Container/pageContainer';
import WithRole from '@/utils/withRole';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { selectEventUserPaginate } from '@/redux/actions/oragnizationActions/chat';
import { setEventUserPaginate } from '@/redux/slices/organizationSlices/chatSlice';
import IconButtonStyled from '@/components/IconButton';
import ChatTable from '@/app/organization-admin/chat/chats/components/Table';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const EventChat = () => {
  const { getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const { eventId } = useParams<any>();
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
    eventUsersList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.chat);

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

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      `${ORG_ROUTE.EVENTS}/${eventId}/chat`,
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
      event_id: parseInt(eventId),
      page,
      limit,
      ...sorting,
      ...filters,
    };
    setLoading(true);
    const res = await selectEventUserPaginate(getPaginationQuery, payload);

    if (res?.success === 1) {
      const { list, page, pages, total, limit } = res?.data;

      const finalList = _map(list, (item: any) => {
        return {
          id: item?.id,
          title: item?.name,
          total: item?.total,
          button: { icon: <ChatSvg />, text: 'Start Chat' },
          url: `${`${ORG_ROUTE.EVENTS}/${eventId}/chat`}/${item?.id}`,
        };
      });
      dispatch(
        setEventUserPaginate({
          list: finalList,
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
        setEventUserPaginate({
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

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.EVENTS}/${eventId}/chat?search=${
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
    router.replace(`${ORG_ROUTE.EVENTS}/${eventId}/chat`);
  };

  return (
    <PageContainer
      moduleTitle='Chat'
      pageTitle={'Select User For Chat With'}
      plugin='Chat'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(ORG_ROUTE.EVENTS);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <ChatTable
        loading={loading}
        handlePageChange={handlePageChange}
        paginate={paginate}
        paginateData={list}
        handleFilterSubmit={handleFilterSubmit}
        handleFilterReset={handleFilterReset}
        navigateRoute={`${ORG_ROUTE.EVENTS}/${eventId}/chat`}
      />
    </PageContainer>
  );
};

export default WithRole(EventChat, modulesAccess.event);
