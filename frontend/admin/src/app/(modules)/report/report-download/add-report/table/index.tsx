// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _isEqual from 'lodash/isEqual';

// Common Components
import { notesList } from '@/components/Report/notes';
import Filters from './filters';
import Table from './table';

// Utils
import { UNDEFINED } from '@common/constants/defaults';

const ViewReport = ({
  loading,
  setTableLoading,
  downloadLoading,
  reportFilters,
  reportId,
  organizationId,
  currentPage,
  currentLimit,
  challengeDetails,
  reportDataList,
  downloadReport,
  sortingData,
  paginate,
  resetTableFilters,
  setResetTableFilters,
  refresh,
}: any) => {
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);

  const setFilters = (data: any) => {
    if (_isEqual(filtersData, data)) return;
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
      {notesList?.[reportId] &&
        _map(notesList?.[reportId], (item: any) => (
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
        reportId={reportId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        resetTableFilters={resetTableFilters}
        setResetTableFilters={setResetTableFilters}
        challengeDetails={challengeDetails}
        downloadReport={downloadReport}
      />
      <Table
        loading={loading}
        setTableLoading={setTableLoading}
        reportId={reportId}
        organizationId={organizationId}
        filtersFlag={filtersFlag}
        reportFilters={reportFilters}
        currentPage={currentPage}
        currentLimit={currentLimit}
        sortingData={sortingData}
        paginate={paginate}
        challengeDetails={challengeDetails}
        reportDataList={reportDataList}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default ViewReport;
