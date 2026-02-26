import CustomTable from '@/components/Table';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import { Fragment } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _get from 'lodash/get';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _includes from 'lodash/includes';
import EmptyTable from '@/components/Table/EmptyTable';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import CustomTooltip from '@/components/Tooltip';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';

interface Props {
  columns?: any;
  title?: string;
  data: any[];
  filter?: any;
  range?: any;
}

const CampaignDetailsTable = ({
  columns,
  data,
  title,
  filter,
  range,
}: Props) => {
  const { t } = useTranslation();

  const primaryKeys = [
    'activity_name',
    'lname',
    'dept_name',
    'gender_name',
    'age_group',
  ];

  const rows = [
    'activity_name',
    'complete',
    'completePer',
    'filterComplete',
    'EngDifference',
    'EngDifferencePer',
  ];

  const dashboardColumn = [
    {
      title: t(title || EMPTY_STRING),
      style: { width: { lg: '26%', xl: '34%' }, fontWeight: '400 !important' },
    },
    {
      title: `${t('Completed (#)')} <br /> ${t('From')} : ${
        range?.[0]?.start_date
      } <br /> ${t('To')} : ${range?.[0]?.end_date}`,
      style: { fontWeight: '400 !important' },
      attributes: {
        align: 'center',
      },
    },
    {
      title: t('Completed (%)'),
      style: { fontWeight: '400 !important' },
      attributes: {
        align: 'center',
      },
    },
    {
      title: `${t('Completed (#)')} <br /> ${t('From')} : ${
        range?.[1]?.start_date
      } <br /> ${t('To')} : ${range?.[1]?.end_date}`,
      style: { fontWeight: '400 !important' },
      attributes: {
        align: 'center',
      },
    },
    {
      title: t('Difference (#)'),
      style: { whiteSpace: 'unset !important', fontWeight: '400 !important' },
      attributes: {
        align: 'center',
      },
    },
    {
      title: t('Difference (%)'),
      style: { whiteSpace: 'unset !important', fontWeight: '400 !important' },
      attributes: {
        align: 'center',
      },
    },
  ];

  const getColor = (data: any, key: string) => {
    const value = data?.[key];
    if (['complete', 'completePer', 'filterComplete'].includes(key)) return;
    if (value === 0) return '#F49820 !important';
    if (value > 0) return '#11C15B !important';
    if (value < 0) return '#F1416C !important';
    return 'inherit';
  };

  const renderText = (data: any, key: string) => {
    const value = data?.[key];
    if (value === NULL) return 'N/A';
    if (['completePer', 'EngDifferencePer'].includes(key))
      return Number(value) ? `${Number(value)?.toFixed(2)}%` : value;
    return value;
  };

  return (
    <Fragment>
      <CustomTable
        col={dashboardColumn}
        rowCount={data?.length}
        pagination={false}
        headerTextColor='var(--module-card-light-text-color)'
        headerBackgroundColor='var(--transparent)'
        columnBackgroundColor='var(--table-background-color)'
        colHtmlType
      >
        {_size(data) === 0 ? (
          <EmptyTable colNum={_size(dashboardColumn)} message={'-'} />
        ) : (
          _map(data, (row, index) => (
            <Fragment key={index}>
              <TableRow>
                {_map(rows, (key, index) => {
                  let cellValue;
                  if (index === 0) {
                    const foundKey: any = _find(
                      primaryKeys,
                      (k) => !!_get(row, k)
                    );
                    cellValue = renderText(row, foundKey) || '---';
                  } else {
                    if (
                      key === 'complete' &&
                      _includes(['App Login', 'Web Login'], row?.activity_name)
                    ) {
                      cellValue = (
                        <Box
                          display='flex'
                          alignItems='center'
                          justifyContent='center'
                          gap={1}
                        >
                          <Box height='14px'>{renderText(row, key)}</Box>
                          <CustomTooltip
                            title={t(
                              'Login data is counted only within the campaign date range.'
                            )}
                            bgColor='var(--card-background-color)'
                            placement='right'
                          >
                            <InfoRoundedIcon
                              sx={{
                                color: 'var(--light-icon-color)',
                                fontSize: '20px',
                                cursor: 'pointer',
                              }}
                            />
                          </CustomTooltip>
                        </Box>
                      );
                    } else {
                      cellValue = renderText(row, key);
                    }
                  }
                  return (
                    <TableCell
                      align={index === 0 ? 'left' : 'center'}
                      sx={{
                        color:
                          index === 0
                            ? 'var(--theme-color) !important'
                            : getColor(row, key),
                        fontWeight: '500 !important',
                      }}
                      key={key}
                      scope='row'
                    >
                      {cellValue}
                    </TableCell>
                  );
                })}
              </TableRow>
              {!_isEmpty(row?.activitys) &&
                _map(row?.activitys, (activity, index) => (
                  <TableRow key={index}>
                    {_map(rows, (key, index) => (
                      <TableCell
                        align={index === 0 ? 'left' : 'center'}
                        sx={{
                          color:
                            index === 0
                              ? 'var(--theme-color) !important'
                              : getColor(activity, key),
                          fontWeight: '500 !important',
                        }}
                        key={key}
                        scope='row'
                      >
                        {index === 0 ? (
                          <Stack
                            direction={'row'}
                            gap={1.5}
                            alignItems={'center'}
                            ml={1.5}
                          >
                            <Stack
                              sx={{
                                background: 'var(--theme-color)',
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                              }}
                            ></Stack>
                            {activity?.[key]}
                          </Stack>
                        ) : (
                          renderText(activity, key)
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
            </Fragment>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default CampaignDetailsTable;
