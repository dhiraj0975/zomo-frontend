import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Skeleton from '@mui/material/Skeleton';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import Link from 'next/link';
import ViewMore from '@/components/ViewMore';
import { EMPTY_FIELD, UNDEFINED } from '@common/constants/defaults';

interface WatchSvgProps extends React.SVGProps<SVGSVGElement> {
  fillColor?: string | undefined;
}

const ElipseSvg: React.FC<WatchSvgProps> = ({ fillColor, ...props }) => {
  return (
    <svg
      width='12'
      height='12'
      viewBox='0 0 12 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <circle cx='6' cy='6' r='6' fill={fillColor} />
    </svg>
  );
};

const CustomList = styled(Box)({
  // maxHeight: '236px', for https://linear.app/zomo-health/issue/ZOMO-619/22-upcoming-activity-the-value-is-not-displayed-completely
  padding: ' 0 !important',
});

const TableRowStyled = styled(TableRow)({
  borderBottom: 'none !important',
});

const TableCellStyled = styled(TableCell)({
  padding: '6px 0px',
  borderBottom: 'none !important',
  fontSize: '0.875rem',
});
const TableHeaderCellStyled = styled(TableCell)({
  backgroundColor: 'var(--card-background-color) !important',
  padding: '12px 0px  !important',
  borderBottom: 'none !important',
  fontSize: '1rem !important',
  fontWeight: 500,
  color: 'var(--body-text-color) !important',
});
const UpcomingActivities = ({ data, mainLoading }: any) => {
  const { t } = useTranslation();

  const columns = [
    { id: 'ActivityName', label: t('Activity Name'), style: { width: '15%' } },
    { id: 'StartDate', label: t('Start Date'), style: { width: '10%' } },
    { id: 'EndDate', label: t('End Date'), style: { width: '10%' } },
    { id: 'Location', label: t('Location'), style: { width: '15%' } },
    { id: 'Details', label: t('Details'), style: { width: '50%' } },
  ];
  const fillColors = ['#D8BCFE', '#96E1B8', '#FAD966', '#F78DA7'];
  return (
    <CardStyled width='100%' height='auto' pr='0'>
      <ToolBar currentTitle='Upcoming Activities' isViewall={false} />
      {mainLoading ? (
        <Grid container spacing={4} mt={5}>
          {_map(new Array(12), (item, index) => (
            <Grid size={{ md: 3 }} key={index}>
              <Skeleton
                variant='rectangular'
                width='100%'
                height='10px'
                sx={{ borderRadius: '8px' }}
              />
            </Grid>
          ))}
        </Grid>
      ) : data?.length === 0 || data === UNDEFINED ? (
        <Stack>
          <Typography
            fontSize={'0.875rem'}
            fontWeight={400}
            color='var(--module-card-light-text-color)'
            textAlign='center'
            mt={3}
          >
            {t('There are no Upcoming Activities')}
          </Typography>
        </Stack>
      ) : (
        <CustomList className={'overflow-auto'}>
          <Table sx={{ minWidth: 1260 }} stickyHeader>
            <TableHead>
              <TableRowStyled>
                {_map(columns, (column) => (
                  <TableHeaderCellStyled
                    key={column?.id}
                    align='left'
                    color='var(--body-text-color) !important'
                    sx={{
                      ...column.style,
                    }}
                  >
                    {t(column?.label)}
                  </TableHeaderCellStyled>
                ))}
              </TableRowStyled>
            </TableHead>
            <TableBody>
              {_map(data, (row, rowIndex) => (
                <TableRowStyled key={rowIndex}>
                  <TableCellStyled align='left' width={'25%'}>
                    <Stack direction='row' gap={2} alignItems='center'>
                      <ElipseSvg
                        fillColor={fillColors[rowIndex % 4]}
                        style={{
                          minWidth: '12px',
                        }}
                      />
                      <Link
                        className='link'
                        href={
                          row?.category === 'Challenge'
                            ? '/join-challenges'
                            : row?.category === 'Incentive'
                            ? '/incentive-summary'
                            : row?.category === 'Events'
                            ? row.category_id !== null
                              ? `/events/category?category_id=${row.category_id}`
                              : '/events'
                            : row?.link || '#'
                        }
                        target='_blank'
                      >
                        <Typography
                          fontSize={'0.875rem'}
                          fontWeight={400}
                          pr={1.75}
                          lineHeight={1.6}
                        >
                          {row?.category === 'Challenge'
                            ? row?.custom_cname
                            : row?.category === 'Incentive'
                            ? row?.campaign_name
                            : row?.category === 'Events'
                            ? row?.event_name
                            : row?.title}
                        </Typography>
                      </Link>
                    </Stack>
                  </TableCellStyled>
                  <TableCellStyled align='left'>
                    {row?.start_date || EMPTY_FIELD}
                  </TableCellStyled>
                  <TableCellStyled align='left'>
                    {row?.end_date || EMPTY_FIELD}
                  </TableCellStyled>
                  <TableCellStyled
                    align='left'
                    sx={{
                      pr: 1,
                    }}
                  >
                    {row?.category === 'Events'
                      ? `${row?.event_address}  ${row?.event_city}  ${row?.event_state}`
                      : EMPTY_FIELD}
                  </TableCellStyled>
                  <TableCellStyled align='left'>
                    <ViewMore
                      title={
                        row?.category === 'Challenge'
                          ? row?.custom_cname
                          : row?.category === 'Incentive'
                          ? row?.campaign_name
                          : row?.category === 'Events'
                          ? row?.event_name
                          : row?.title
                      }
                      description={
                        row?.category === 'Challenge'
                          ? row?.custom_desc || '- - -'
                          : row?.category === 'Incentive'
                          ? row?.CampaignReward?.reward_desc || '- - -'
                          : row?.category === 'Events'
                          ? row?.event_description || '- - -'
                          : row?.description || '- - -'
                      }
                      additionalText={
                        // start date and end date
                        <Typography fontWeight={600}>
                          {row?.start_date}{' '}
                          {row?.start_date && row?.end_date ? '-' : ''}{' '}
                          {row?.end_date}
                        </Typography>
                      }
                      fontsize={'0.875rem'}
                      maxChar={70}
                    />
                  </TableCellStyled>
                </TableRowStyled>
              ))}
            </TableBody>
          </Table>
        </CustomList>
      )}
    </CardStyled>
  );
};

export default UpcomingActivities;
