// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _isEmpty from 'lodash/isEmpty';
import _slice from 'lodash/slice';
import _values from 'lodash/values';
import _keys from 'lodash/keys';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _without from 'lodash/without';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import { REPORT_TYPE } from '@/components/Report/mockData';
import { EMPTY_FIELD } from '@common/constants/defaults';

// Icons
import CircleIcon from '@mui/icons-material/Circle';

const Summary = ({ reportId, loading, detailsReport }: any) => {
  const averageScoreColumns = ['Assessment Summary', '	Section Score'];

  const hraSummaryResultColumns = [
    'Category',
    'Doing Great (Low Risk)',
    'Almost There (Moderate Risk)',
    'We Can Help (High Risk)',
    'Total %',
  ];

  const biometricSummaryColumns = [
    'Biometric Measurement',
    'Average',
    'Low Risk',
    'Moderate Risk',
    'High Risk',
    'Very High Risk',
    'Total %',
  ];

  const columns = _keys(detailsReport?.EHA_result?.[0] || {});

  return (
    <Box>
      {_includes([REPORT_TYPE.HCP_HEALTH, REPORT_TYPE.HRA_EHA], reportId) &&
        !_isEmpty(detailsReport?.HRA_result) && (
          <TableContainer marginTop={30}>
            <TableHead>
              <TableRow>
                <TableCell width='50%'>Average Score</TableCell>
                <TableCell width='50%'>
                  {detailsReport?.HRA_result?.[0]?.percentage}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableHead>
              <TableRow>
                {_map(averageScoreColumns, (col, index) => (
                  <TableCell key={col} width={index === 0 ? '70%' : '30%'}>
                    {col}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRowsSkeleton
                  columnNum={_size(averageScoreColumns)}
                  rowsNum={_size(detailsReport?.HRA_result) || 5}
                />
              ) : (
                _map(
                  _slice(_values(detailsReport?.HRA_result), 1),
                  (list: any, index: any) => (
                    <TableRow key={index}>
                      <TableCell>{list?.title}</TableCell>
                      <TableCell>{list?.percentage}</TableCell>
                    </TableRow>
                  )
                )
              )}
            </TableBody>
          </TableContainer>
        )}
      {!_isEmpty(detailsReport?.hra_summary_result) && (
        <Box>
          <Typography
            variant='h2'
            fontSize={18}
            marginTop={3.75}
            marginBottom={2}
          >
            HRA Summary Result
          </Typography>
          <TableContainer>
            <TableHead>
              <TableRow>
                {_map(hraSummaryResultColumns, (col) => (
                  <TableCell key={col} width='14%'>
                    {col}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRowsSkeleton
                  columnNum={_size(hraSummaryResultColumns)}
                  rowsNum={_size(detailsReport?.hra_summary_result) || 5}
                />
              ) : (
                _map(
                  detailsReport?.hra_summary_result,
                  (list: any, index: any) => (
                    <TableRow key={index}>
                      <TableCell>{list?.title}</TableCell>
                      <TableCell>
                        {list?.low_risk?.total} / {list?.low_risk?.percentage}
                      </TableCell>
                      <TableCell>
                        {list?.moderate_risk?.total} /{' '}
                        {list?.moderate_risk?.percentage}
                      </TableCell>
                      <TableCell>
                        {list?.high_risk?.total} / {list?.high_risk?.percentage}
                      </TableCell>
                      <TableCell>{list?.total}</TableCell>
                    </TableRow>
                  )
                )
              )}
            </TableBody>
          </TableContainer>
        </Box>
      )}
      {!_isEmpty(detailsReport?.biometric_data) && (
        <Box>
          <Typography
            variant='h2'
            fontSize={18}
            marginTop={3.75}
            marginBottom={2}
          >
            Biometric Summary
          </Typography>
          <TableContainer>
            <TableHead>
              <TableRow>
                {_map(biometricSummaryColumns, (col) => (
                  <TableCell key={col} width='14%'>
                    {col}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRowsSkeleton
                  columnNum={_size(biometricSummaryColumns)}
                  rowsNum={_size(detailsReport?.biometric_data) || 5}
                />
              ) : (
                _map(detailsReport?.biometric_data, (list: any, index: any) => (
                  <TableRow key={index}>
                    <TableCell>{list?.measurement}</TableCell>
                    <TableCell>
                      {list?.average} {list?.unit}
                    </TableCell>
                    <TableCell>
                      {list?.lowRisk?.count} / {list?.lowRisk?.percentage}
                    </TableCell>
                    <TableCell>
                      {list?.moderateRisk?.count} /{' '}
                      {list?.moderateRisk?.percentage}
                    </TableCell>
                    <TableCell>
                      {list?.highRisk?.count} / {list?.highRisk?.percentage}
                    </TableCell>
                    <TableCell>
                      {list?.veryHighRisk?.count} /{' '}
                      {list?.veryHighRisk?.percentage}
                    </TableCell>
                    <TableCell>
                      {list?.total?.count} / {list?.total?.percentage}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </TableContainer>
        </Box>
      )}
      {_includes([9, 33], reportId) && !_isEmpty(detailsReport?.EHA_result) && (
        <Box>
          <Typography
            variant='h2'
            fontSize={18}
            marginTop={3.75}
            marginBottom={2}
          >
            Health Assessment Summary
          </Typography>
          <TableContainer>
            <TableHead>
              <TableRow>
                {_map(_without(columns, 'marker_color'), (col) => (
                  <TableCell key={col}>{col}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRowsSkeleton
                  columnNum={_size(detailsReport?.EHA_result?.[0] || {})}
                  rowsNum={_size(detailsReport?.EHA_result?.[0] || {}) || 5}
                />
              ) : (
                _map(detailsReport?.EHA_result, (item, index) => (
                  <TableRow key={index}>
                    {_map(_without(columns, 'marker_color'), (col) => (
                      <TableCell key={col}>
                        {col === 'Health Assesment Section' ? (
                          <Stack
                            direction='row'
                            alignItems='flex-start'
                            spacing={1}
                          >
                            <CircleIcon
                              fontSize='small'
                              sx={{ fill: item?.marker_color || '#ccc' }}
                            />
                            <Box>{item[col] ?? EMPTY_FIELD}</Box>
                          </Stack>
                        ) : (
                          item[col] ?? EMPTY_FIELD
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </TableContainer>
        </Box>
      )}
    </Box>
  );
};

export default Summary;
