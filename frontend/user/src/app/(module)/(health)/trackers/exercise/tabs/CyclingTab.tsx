import React from 'react';
import ExerciseAllForm from '../ExerciseAllForm';

const CyclingTab = ({
  Tabtype,
  listData,
  graphData,
  graphRecordData,
  refresh,
  refreshMonth,
  defaultDate,
  pagenameListing,
  listReset,
}: any) => {
  return (
    <div>
      <ExerciseAllForm
        Tabtype={Tabtype}
        listData={listData}
        pagenameListing={pagenameListing}
        graphData={graphData}
        graphRecordData={graphRecordData}
        refresh={refresh}
        refreshMonth={refreshMonth}
        defaultDate={defaultDate}
        listReset={listReset}
      />
    </div>
  );
};

export default CyclingTab;
