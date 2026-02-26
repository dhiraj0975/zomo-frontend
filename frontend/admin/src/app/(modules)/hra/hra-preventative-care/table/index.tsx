// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { UNDEFINED } from '@common/constants/defaults';

const ViewReport = ({
  loading,
  currentPage,
  currentLimit,
  reportDataList,
  sortingData,
  paginate,
  resetTableFilters,
  setResetTableFilters,
  downloadReportLoading,
  downloadReport,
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
      <Filters
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        resetTableFilters={resetTableFilters}
        setResetTableFilters={setResetTableFilters}
        downloadReport={downloadReport}
        downloadReportLoading={downloadReportLoading}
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
