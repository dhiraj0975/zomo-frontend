'use client';

// Libraries
import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import _debounce from 'lodash/debounce';
import SubmitFilter from './Filter';
import SubmittedTable from './Table';
interface SubmittedFormsProps {
  refreshTableData: (page: number, filters?: any, sorting?: any) => void;
  pageList: any[];
  paginate: {
    page: number;
    pages: number;
    total: number;
    limit: number;
  };
  filtersData: any;
  filtersFlag: any;
  resetFilters: () => void;
  setFilters: (filters: any) => void;
  sortingData: {
    order: string;
  };
  setLoading?: (loading: boolean) => void;
  listLoading?: boolean;
  listData?: any;
}

const RecipeChallengeDetails: React.FC<SubmittedFormsProps> = ({
  refreshTableData,
  pageList,
  paginate,
  sortingData,
  filtersFlag,
  filtersData,
  resetFilters,
  setFilters,
  listLoading,
  listData,
}) => {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const page = searchParams.get('page') || '1';
  const currentPage = parseInt(page, 10);
  return (
    <div>
      <SubmitFilter
        filtersFlag={filtersFlag}
        reset={resetFilters}
        apply={setFilters}
        listData={listData}
      />
      <SubmittedTable
        loading={loading}
        currentPage={currentPage}
        importRequestList={pageList}
        sortingData={sortingData}
        paginate={paginate}
        setLoading={setLoading}
        listLoading={listLoading}
        listData={listData}
        refreshTableData={(newPage: number, sorting: any) =>
          refreshTableData(newPage, filtersData, sorting)
        }
      />
    </div>
  );
};

export default RecipeChallengeDetails;
