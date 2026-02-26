'use client';

// Libraries
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import _trim from 'lodash/trim';
import _size from 'lodash/size';

// Material-UI Components
import ActionButton from '@/components/Table/actionButton';

import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Utils
import { DATA_NOT_FOUND } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const WaterLogTable = ({ data, height, list, loading, activeTab }: any) => {
  const { t } = useTranslation();
  const router = useRouter();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  const handleRediraction = (row: any) => {
    window.open(
      '/trackers/nutrition?tab=1&logDate=' + row?.collectionDate_copy,
      '_blank'
    );
  };

  return (
    <CustomTable
      page={1}
      col={['Date', 'Water', 'Tracker']}
      rowCount={7}
      minHeight={activeTab === 1 ? '240px' : '370px'}
      maxHeight={'370px'}
      minWidth='100%'
      headerBackgroundColor='var(--module-card-back-color)'
      pagination={false}
      padding='10px 24px'
      totalPages={0}
      totalRecords={7}
      border='none'
    >
      {loading ? (
        <TableRowsLoader columnNum={3} rowsNum={_size(list) || 5} />
      ) : _size(list) === 0 ? (
        <TableRow>
          <TableCell component='th' scope='row' colSpan={3} align='center'>
            {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
          </TableCell>
        </TableRow>
      ) : (
        _map(list, (row: any, index: any) => (
          <TableRow key={index}>
            <TableCell width='45%'>{row?.collectionDate}</TableCell>
            <TableCell width='30%'>
              {row?.water} {t('Oz')}
            </TableCell>
            <TableCell>
              <ActionButton
                disabled={fieldDisable}
                icon={<OpenInNewIcon />}
                title='View'
                mr='0'
                onClick={() => handleRediraction(row)}
              />
            </TableCell>
          </TableRow>
        ))
      )}
    </CustomTable>
  );
};

export default WaterLogTable;
