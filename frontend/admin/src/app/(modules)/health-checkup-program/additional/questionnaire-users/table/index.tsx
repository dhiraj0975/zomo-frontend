// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import { UNDEFINED } from '@common/constants/defaults';

const notesList = [
  {
    id: 1,
    note: 'WPN: Work Phone Number.',
  },
  {
    id: 2,
    note: 'HPN: Home Phone Number.',
  },
  {
    id: 3,
    note: 'Date: Submission Date.',
  },
  {
    id: 4,
    note: 'Action View: View Detail Of User Login Form.',
  },
  {
    id: 5,
    note: 'Action Remove: Remove Detail Of User Login Form.',
  },
];

const Departments = ({
  selectedOrganizationId,
  loading,
  downloadLoading,
  currentPage,
  currentLimit,
  reportDataList,
  downloadReport,
  sortingData,
  paginate,
  resetTableFilters,
  setResetTableFilters,
  setLoading,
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
      {_map(notesList, (item: any) => (
        <Typography
          key={item?.id}
          marginTop={item?.id === 1 ? 3 : 0}
          marginBottom={1}
        >
          {item?.id}. {item?.note}
        </Typography>
      ))}
      <Filters
        downloadLoading={downloadLoading}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        resetTableFilters={resetTableFilters}
        setResetTableFilters={setResetTableFilters}
        downloadReport={downloadReport}
      />
      <Table
        selectedOrganizationId={selectedOrganizationId}
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        sortingData={sortingData}
        paginate={paginate}
        setLoading={setLoading}
        reportDataList={reportDataList}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default Departments;
