'use client';
import React, { Fragment, useState } from 'react';
import SubmitFilter from '../Filter';
import _debounce from 'lodash/debounce';
import SubmittedFormCard from '@/components/Card/SubmittedFormCard';

const SubmittedForms = ({
  refreshTableData,
  importRequestList,
  paginate,
  sortingData,
  filtersFlag,
  filtersData,
  resetFilters,
  setFilters,
  loading,
  setLoading,
  setPaginationLoading,
  paginationLoading,
}: any) => {
  return (
    <Fragment>
      <SubmitFilter
        filtersFlag={filtersFlag}
        reset={resetFilters}
        apply={setFilters}
      />
      <SubmittedFormCard
        loading={loading}
        paginate={paginate}
        sortingData={sortingData}
        importRequestList={importRequestList}
        refreshTableData={(isScroll: boolean, newPage: number, sorting: any) =>
          refreshTableData(isScroll, newPage, filtersData, sorting)
        }
        setLoading={setLoading}
        setPaginationLoading={setPaginationLoading}
        paginationLoading={paginationLoading}
        type='activity'
      />
    </Fragment>
  );
};

export default SubmittedForms;
