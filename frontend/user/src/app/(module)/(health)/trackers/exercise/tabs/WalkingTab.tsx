import React, { Fragment } from 'react';
import ExerciseAllForm from '../ExerciseAllForm';

const WalkingTab = ({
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
      <ExerciseAllForm
        Tabtype={Tabtype}
        listData={listData}
        graphData={graphData}
        pagenameListing={pagenameListing}
        graphRecordData={graphRecordData}
        refresh={refresh}
        refreshMonth={refreshMonth}
        defaultDate={defaultDate}
        listReset={listReset}
      />
  );
};

export default WalkingTab;
