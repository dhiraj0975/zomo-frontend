// Libraries
import { Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import _keys from 'lodash/keys';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _without from 'lodash/without';
import _isEmpty from 'lodash/isEmpty';
import _slice from 'lodash/slice';
import _values from 'lodash/values';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { EMPTY_FIELD } from '@common/constants/defaults';

// Icons
import CircleIcon from '@mui/icons-material/Circle';

const Summary = ({ loading, detailsReport }: any) => {
  const { t } = useTranslation();

  const averageScoreColumns = [
    {
      title: 'Assessment Summary',
      style: { width: '70%' },
    },
    {
      title: 'Section Score',
      style: { width: '30%' },
    },
  ];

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
      {!_isEmpty(detailsReport?.HRA_result) && (
        <Fragment>
          <CustomTable
            pagination={false}
            col={[
              {
                title: 'Average Score',
                style: { width: '70%' },
              },
              {
                title: detailsReport?.HRA_result?.[0]?.percentage,
                style: { width: '30%' },
              },
            ]}
          />
          <CustomTable pagination={false} col={averageScoreColumns}>
            {loading ? (
              <TableRowsLoader
                columnNum={_size(detailsReport?.HRA_result?.[0] || {})}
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
          </CustomTable>
        </Fragment>
      )}
      {!_isEmpty(detailsReport?.hra_summary_result) && (
        <Fragment>
          <Typography
            fontSize='1.125rem'
            fontWeight={500}
            color='var(--primary-button-background-color)'
            marginTop={_isEmpty(detailsReport?.HRA_result) ? 0 : 3}
            marginBottom={2}
          >
            {t('HRA Summary Result')}
          </Typography>
          <CustomTable pagination={false} col={hraSummaryResultColumns}>
            {loading ? (
              <TableRowsLoader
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
          </CustomTable>
        </Fragment>
      )}
      {!_isEmpty(detailsReport?.biometric_data) && (
        <Fragment>
          <Typography
            fontSize='1.125rem'
            fontWeight={500}
            color='var(--primary-button-background-color)'
            marginTop={_isEmpty(detailsReport?.hra_summary_result) ? 0 : 3}
            marginBottom={2}
          >
            {t('Biometric Summary')}
          </Typography>
          <CustomTable pagination={false} col={biometricSummaryColumns}>
            {loading ? (
              <TableRowsLoader
                columnNum={_size(biometricSummaryColumns)}
                rowsNum={_size(detailsReport?.biometric_data) || 5}
              />
            ) : (
              _map(detailsReport?.biometric_data, (list: any, index: any) => (
                <TableRow key={index}>
                  <TableCell>{list?.measurement}</TableCell>
                  <TableCell>{list?.average}</TableCell>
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
          </CustomTable>
        </Fragment>
      )}
      {!_isEmpty(detailsReport?.EHA_result) && (
        <Fragment>
          <Typography
            fontSize='1.125rem'
            fontWeight={500}
            color='var(--primary-button-background-color)'
            marginTop={_isEmpty(detailsReport?.biometric_data) ? 0 : 3}
            marginBottom={2}
          >
            {t(' Health Assessment Summary')}
          </Typography>
          <CustomTable
            pagination={false}
            col={_without(columns, 'marker_color')}
          >
            {loading ? (
              <TableRowsLoader
                columnNum={_size(detailsReport?.EHA_result?.[0] || {})}
                rowsNum={_size(detailsReport?.EHA_result) || 5}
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
          </CustomTable>
        </Fragment>
      )}
    </Box>
  );
};

export default Summary;
