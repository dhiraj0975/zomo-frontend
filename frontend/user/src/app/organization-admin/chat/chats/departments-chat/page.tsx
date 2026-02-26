'use client';
import useAuth from '@/contexts/useAuth';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import ChatTable from '../components/Table';
import PageContainer from '@/components/Container/pageContainer';
import { BackSvg, ChatSvg } from '@/images/module';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setDepartmentPaginate } from '@/redux/slices/organizationSlices/chatSlice';
import { selectDepartmentPaginate } from '@/redux/actions/oragnizationActions/chat';
import IconButtonStyled from '@/components/IconButton';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { useApiQueries } from '@/api';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const DepartmentsChat = () => {
  const { getPaginationQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [sortingData] = useState({
    order: 'ASC',
    order_by: '',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    departmentsList: { list, paginate, filters, sorting, refetch },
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
      ORG_ROUTE.DEPARTMENTS_CHAT,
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
      page,
      limit,
      ...sorting,
      ...filters,
    };
    setLoading(true);
    const res = await selectDepartmentPaginate(getPaginationQuery, payload);

    if (res?.success === 1) {
      const { list, page, pages, total, limit } = res?.data;

      const finalList = _map(list, (item: any) => {
        return {
          id: item.id,
          title: item?.dept_name,
          total: item?.total,
          button: { icon: <ChatSvg />, text: 'Start Chat' },
          url: `${ORG_ROUTE.DEPARTMENTS_CHAT}/${item.id}`,
        };
      });

      dispatch(
        setDepartmentPaginate({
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
        setDepartmentPaginate({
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
      `${ORG_ROUTE.DEPARTMENTS_CHAT}?search=${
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
    router.replace(ORG_ROUTE.DEPARTMENTS_CHAT);
  };

  return (
    <PageContainer
      moduleTitle='Chat'
      pageTitle={'Select Department For Chat With'}
      plugin='Chat'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(ORG_ROUTE.CHAT);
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
        navigateRoute={ORG_ROUTE.DEPARTMENTS_CHAT}
      />
    </PageContainer>
  );
};

export default WithRole(DepartmentsChat, modulesAccess.chat.chat);
