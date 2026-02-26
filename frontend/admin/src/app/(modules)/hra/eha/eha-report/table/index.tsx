// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';

// Common Components
import Button from '@/components/Button';
import Filters from './filters';
import Table from './table';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';

const ViewReport = ({
  loading,
  currentPage,
  currentLimit,
  reportDataList,
  sortingData,
  paginate,
  resetTableFilters,
  setResetTableFilters,
  refresh,
}: any) => {
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);

  const setFilters = (data: any) => {
    refresh(1, data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };

  const resetFilters = () => {
    if (filtersFlag) {
      refresh(1);
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  return (
    <Box>
      <Button
        type={BUTTON_TYPE.SUBMIT}
        variant={BUTTON_VARIANT_TYPE.CONTAINED}
        text='Download Report'
        width={156}
        marginTop={40}
      />
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        resetTableFilters={resetTableFilters}
        setResetTableFilters={setResetTableFilters}
      />
      <Table
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        sortingData={sortingData}
        paginate={paginate}
        reportDataList={reportDataList}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default ViewReport;
