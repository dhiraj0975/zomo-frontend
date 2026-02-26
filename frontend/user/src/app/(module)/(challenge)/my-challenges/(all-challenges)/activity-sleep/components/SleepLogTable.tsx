'use client';
// Libraries
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import _head from 'lodash/head';
import _split from 'lodash/split';
import _size from 'lodash/size';

// Material-UI Components
import TableCell from '@mui/material/TableCell';
import ActionButton from '@/components/Table/actionButton';
import TableRow from '@mui/material/TableRow';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// Common Components
import IconButtonStyled from '@/components/IconButton';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Utils
import { DATA_NOT_FOUND, DATE_FORMATE } from '@common/constants/defaults';
import { getDateFormat } from '@common/helpers/date';
import { useTranslation } from '@/contexts/LangContext';

const WaterLogTable = ({ mainData, data, loading }: any) => {
  const router = useRouter();
  const { t } = useTranslation();
  const fieldDisable = mainData?.challengeDetails?.challengeStatus !== 1;
  return (
    <CustomTable
      page={1}
      col={['Date', 'Sleep', 'Tracker']}
      rowCount={7}
      pagination={false}
      totalPages={0}
      totalRecords={7}
      maxHeight='377px'
      minWidth='377px'
      padding='16px 16px'
      headerBackgroundColor='var(--dashboard-plan-card)'
    >
      {loading ? (
        <TableRowsLoader columnNum={8} rowsNum={_size(data) || 5} />
      ) : _size(data) === 0 ? (
        <TableRow>
          <TableCell component='th' scope='row' colSpan={8} align='center'>
            {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
          </TableCell>
        </TableRow>
      ) : (
        _map(data, (row: any, index: any) => (
          <TableRow key={index}>
            <TableCell>{row?.collectionDate}</TableCell>
            <TableCell>{row?.totalTime}</TableCell>
            <TableCell>
              <ActionButton
                disabled={fieldDisable}
                icon={
                  <OpenInNewIcon
                    sx={{
                      fontSize: '1.2rem',
                    }}
                  />
                }
                title='View'
                mr='0'
                onClick={() => {
                  router.push(
                    `/trackers/sleep?filterDate=${getDateFormat(
                      row?.collectionDate_copy,
                      DATE_FORMATE.YYYY_MM_DD
                    )}`
                  );
                }}
              />
            </TableCell>
          </TableRow>
        ))
      )}
    </CustomTable>
  );
};

export default WaterLogTable;
