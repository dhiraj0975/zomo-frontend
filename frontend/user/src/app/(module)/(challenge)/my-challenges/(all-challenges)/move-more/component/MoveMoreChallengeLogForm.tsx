'use client';

import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import ExerciseCommForm from './ExerciseCommForm';

const StyledBox = styled(Box)`
  padding: 20px;
  margin-top: 20px;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
`;
const MoveMoreChallengeLogForm = ({ refreshList, data }: any) => {
  return (
    <StyledBox maxHeight={'400px'} overflow={'auto'}>
      <ExerciseCommForm refreshList={refreshList} data={data} />
    </StyledBox>
  );
};

export default MoveMoreChallengeLogForm;
