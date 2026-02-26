// Libraries
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import _upperCase from 'lodash/upperCase';

// Utils
import { EMPTY_STRING, ORDER_TYPE } from '@common/constants/defaults';
import { setPageRoute } from '@common/helpers/defaults';

type OrderDirection = 'asc' | 'desc';

interface UseTableControlsProps {
  currentPage: number;
  currentLimit: number;
  sortingData: any;
  defaultOrder?: OrderDirection;
  defaultOrderBy?: string;
  totalCount: number;
  refresh: (
    page: number,
    sortingData: { order: string; order_by: string },
    limit?: number
  ) => void;
  basePath: string;
  activeTab?: number;
}

export const useTableControls = ({
  currentPage,
  currentLimit,
  sortingData,
  defaultOrder = ORDER_TYPE.ASC as OrderDirection,
  defaultOrderBy = EMPTY_STRING,
  totalCount,
  refresh,
  basePath,
  activeTab,
}: UseTableControlsProps) => {
  const router = useRouter();

  const [page, setPage] = useState(currentPage);
  const [order, setOrder] = useState<OrderDirection>(defaultOrder);
  const [orderBy, setOrderBy] = useState(defaultOrderBy);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const handleSort = (property: string) => {
    const isAsc = orderBy === property && order === ORDER_TYPE.ASC;
    const newOrder: OrderDirection = isAsc ? 'desc' : 'asc';
    setOrder(newOrder);
    setOrderBy(property);
    refresh(
      page,
      { order: newOrder.toUpperCase(), order_by: property },
      currentLimit
    );
  };

  const handlePageChange = (newPage: number, newLimit: number) => {
    if (newPage === page && newLimit === currentLimit) return;
    const pagesSize = Math.ceil(totalCount / newLimit);
    const validPage = newPage > pagesSize ? 1 : newPage;
    setPage(validPage);
    refresh(validPage, sortingData, newLimit);

    const route = setPageRoute(
      basePath,
      page,
      currentLimit,
      validPage,
      newLimit,
      activeTab
    );
    router.push(route);
  };

  return {
    page,
    order,
    orderBy,
    handleSort,
    handlePageChange,
  };
};
