// Libraries
import { Fragment } from 'react';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import TableContainer from '@/components/Table';
import Chip from '@/components/Chip';

// Utils
import {
  DATA_NOT_FOUND,
  UNDEFINED,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const Block = styled(Box)`
  background-color: var(--color-body-background);
  border: 1px solid var(--color-table-border);
  border-top: 0;
  padding: 16px;

  .flex-grow {
    flex-grow: 1;
  }
`;

const Table = ({
  data,
  rewardLoading,
  campaignData,
  spouseOrUserReward,
}: any) => {
  return (
    <Box marginTop={rewardLoading ? 0.7 : 3.75}>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              campaignData?.tableTitles,
              (title: string, key: string, index: number) => (
                <TableCell key={key} align={key === 'c1' ? 'left' : 'center'}>
                  {title}
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {rewardLoading ? (
            <TableRowsSkeleton
              columnNum={_size(campaignData?.tableTitles)}
              rowsNum={_size(data) || 5}
            />
          ) : _size(data) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(campaignData?.tableTitles)}
                align='center'
              >
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(data, (list: any, index: any) => (
              <Fragment key={index}>
                <TableRow>
                  <TableCell width='30%' sx={{ minWidth: '250px' }}>
                    {list?.activity_name || EMPTY_FIELD}
                  </TableCell>
                  <TableCell
                    align='center'
                    sx={{ whiteSpace: 'nowrap' }}
                    width='10%'
                  >
                    {list?.startDate || EMPTY_FIELD}
                  </TableCell>
                  <TableCell
                    align='center'
                    sx={{ whiteSpace: 'nowrap' }}
                    width='10%'
                  >
                    {list?.endDate || EMPTY_FIELD}
                  </TableCell>
                  <TableCell align='center' width='10%'>
                    {list?.type || EMPTY_FIELD}
                  </TableCell>
                  <TableCell align='center' width='10%'>
                    {list?.pointForEach || EMPTY_FIELD}
                  </TableCell>
                  <TableCell align='center' width='10%'>
                    {list?.maxPoints || EMPTY_FIELD}
                  </TableCell>
                  <TableCell align='center' width='10%'>
                    {typeof list?.earnPoints === 'number' ? (
                      <Chip
                        label={list?.earnPoints || 0}
                        backgroundColor='var(--color-common-icon)'
                        textColor='var(--color-box-background)'
                      />
                    ) : (
                      list?.earnPoints
                    )}
                  </TableCell>
                  <TableCell align='center' width='10%'>
                    {list?.completionDate || EMPTY_FIELD}
                  </TableCell>
                </TableRow>
                {list?.activitys &&
                  campaignData?.rewards[0]?.cat_activity_visibility === 1 &&
                  _map(list?.activitys, (activity: any, index: any) => {
                    return (
                      <TableRow key={index}>
                        <TableCell
                          sx={{
                            paddingLeft: '30px !important',
                            minWidth: '250px',
                          }}
                        >
                          {activity?.activity_name || EMPTY_FIELD}
                        </TableCell>
                        <TableCell
                          align='center'
                          sx={{ whiteSpace: 'nowrap' }}
                          width='10%'
                        >
                          {activity?.startDate || EMPTY_FIELD}
                        </TableCell>
                        <TableCell
                          align='center'
                          sx={{ whiteSpace: 'nowrap' }}
                          width='10%'
                        >
                          {activity?.endDate || EMPTY_FIELD}
                        </TableCell>
                        <TableCell align='center' width='10%'>
                          {activity?.type || EMPTY_FIELD}
                        </TableCell>
                        <TableCell align='center' width='10%'>
                          {activity?.pointForEach || EMPTY_FIELD}
                        </TableCell>
                        <TableCell align='center' width='10%'>
                          {activity?.maxPoints || EMPTY_FIELD}
                        </TableCell>
                        <TableCell align='center' width='10%'>
                          {typeof activity?.earnPoints === 'number' ? (
                            <Chip
                              label={activity?.earnPoints || 0}
                              backgroundColor='var(--color-common-icon)'
                              textColor='var(--color-box-background)'
                            />
                          ) : (
                            activity?.earnPoints
                          )}
                        </TableCell>
                        <TableCell align='center' width='10%'>
                          {activity?.completionDate || EMPTY_FIELD}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </Fragment>
            ))
          )}
        </TableBody>
      </TableContainer>
      {!rewardLoading && (
        <Fragment>
          <Block marginBottom={2}>
            <Grid container spacing={2}>
              <Grid
                size={{ xs: 12, sm: 6, md: 6 }}
                display={{ xs: 'none', sm: 'block' }}
              />
              <Grid
                size={{ xs: 12, sm: 6, md: 6 }}
                paddingLeft={{ xs: 0, sm: 2 }}
              >
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={2}
                  marginBottom={2}
                >
                  <Box className='flex-grow'>
                    <Typography
                      fontSize={16}
                      color='var(--color-button-text-secondary)'
                    >
                      Required Items
                    </Typography>
                  </Box>
                  <Box className='flex-justify-flex-end'>
                    <Typography
                      fontSize={16}
                      fontWeight={600}
                      color='var(--color-button-text-secondary)'
                    >
                      {spouseOrUserReward?.requiredItemStatus}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction='row' alignItems='center' spacing={2}>
                  <Box className='flex-grow'>
                    <Typography
                      fontSize={16}
                      color='var(--color-button-text-secondary)'
                    >
                      Total Points Earned
                    </Typography>
                  </Box>
                  <Box className='flex-justify-flex-end'>
                    <Typography
                      fontSize={16}
                      fontWeight={600}
                      color='var(--color-button-text-secondary)'
                    >
                      {getSingularPluralLabel(
                        spouseOrUserReward?.totalPointEarned,
                        'Points',
                        'Point',
                        true
                      )}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </Block>
          <Box>
            <Grid container spacing={2}>
              {_map(spouseOrUserReward?.rewards, (belowReward, index) => {
                const content = _map(Object.keys(belowReward), (key) => {
                  return belowReward[key];
                });
                const lastIndex = _size(spouseOrUserReward?.rewards) - 1;
                const isLastItem = index === lastIndex;
                const isLastOld = index % 2 === 0;
                return (
                  <Grid
                    key={index}
                    sx={{
                      backgroundColor: 'var(--color-body-background)',
                      padding: 2,
                    }}
                    size={{
                      xs: 12,
                      sm: 6,
                      md: isLastItem && isLastOld ? 12 : 6,
                    }}
                  >
                    {_map(content, (item, key) => {
                      if (item?.leftText === UNDEFINED) return;
                      return (
                        <Stack
                          key={key}
                          direction='row'
                          alignItems='center'
                          spacing={2}
                          marginTop={key === 0 ? 0 : 2}
                        >
                          <Box flexGrow={1}>
                            <Typography
                              fontSize={16}
                              fontWeight={key === 0 ? 600 : 500}
                              color='var(--color-button-text-secondary)'
                            >
                              {item?.leftText}
                            </Typography>
                          </Box>
                          <Box className='flex-justify-flex-end'>
                            <Typography
                              fontSize={16}
                              fontWeight={600}
                              color='var(--color-button-text-secondary)'
                            >
                              {item?.rightText}
                            </Typography>
                          </Box>
                        </Stack>
                      );
                    })}
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Fragment>
      )}
    </Box>
  );
};

export default Table;
