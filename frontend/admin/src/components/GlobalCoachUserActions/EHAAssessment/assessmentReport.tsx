// Libraries
import Stack from '@mui/material/Stack';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _slice from 'lodash/slice';

// Common Components
import CircularChart from '@/components/CircularChart';
import ReadMoreText from '@/components/ReadMoreText';

// Icons
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const StyledBox = styled(Box)`
  .add-border {
    border: 1px solid var(--color-common-border);
    padding: 20px;
  }
`;

const StyledFiberManualRecordIcon = styled(FiberManualRecordIcon)`
  width: 0.5em;
  height: 0.5em;
`;

const AssessmentReport = () => {
  return (
    <StyledBox>
      <Typography fontSize={25} fontWeight={700} marginBottom={3}>
        Screening Results
      </Typography>
      <Grid container spacing={3.7}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box className='add-border'>
            <Typography fontSize={20} fontWeight={700} marginBottom={3}>
              Health Assessment Results
            </Typography>
            <Stack
              direction='row'
              justifyContent='space-between'
              alignItems='center'
              spacing={3}
              className='add-border'
            >
              <Box>
                <Typography fontSize={26} fontWeight={700} marginBottom={1.25}>
                  Current Health
                </Typography>
                <Typography
                  fontSize={16}
                  fontWeight={700}
                  marginBottom={8}
                  color='var(--color-label)'
                >
                  Low Risk :
                </Typography>
                <ReadMoreText content='abc Indianapolis, Indiana Lorem ipsum dolor sit amet, consectetur' />
              </Box>
              <Box display='flex' flexDirection='column' marginBottom={0.5}>
                <CircularChart value={50} />
                <Stack
                  direction='row'
                  justifyContent='center'
                  alignItems='center'
                  spacing={0.5}
                >
                  <StyledFiberManualRecordIcon />
                  <Typography fontSize={14} fontWeight={400}>
                    Low
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box className='add-border'>
            <Typography fontSize={20} fontWeight={700} marginBottom={3}>
              Screening Results
            </Typography>
            <Stack
              direction='row'
              justifyContent='space-between'
              alignItems='center'
              spacing={3}
              className='add-border'
            >
              <Box>
                <Typography fontSize={26} fontWeight={700} marginBottom={1.25}>
                  B M I
                </Typography>
                <Typography
                  fontSize={16}
                  fontWeight={700}
                  marginBottom={1}
                  color='var(--color-label)'
                >
                  Low Risk :
                </Typography>
                <ReadMoreText content='abc Indianapolis, Indiana Lorem ipsum dolor sit amet, consectetur' />
              </Box>
              <Box display='flex' flexDirection='column' marginBottom={0.5}>
                <CircularChart value={50} strokeColor='#1dc894' />
                <Stack
                  direction='row'
                  justifyContent='center'
                  alignItems='center'
                  spacing={0.5}
                >
                  <StyledFiberManualRecordIcon />
                  <Typography fontSize={14} fontWeight={400}>
                    Low
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </StyledBox>
  );
};

export default AssessmentReport;
