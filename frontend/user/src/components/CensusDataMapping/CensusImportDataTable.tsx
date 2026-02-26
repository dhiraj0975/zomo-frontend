import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  LIMIT,
} from '@common/constants/defaults';
import { useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import ProgressBar from '../ProgressBar';

const CensusImportDataTable = ({
  loading,
  submitLoading,
  showMappingList,
  tableHead,
  handleImport,
  navigateRoute,
  error,
  from,
  progressBuffer: { progress = 0, buffer = 10 } = {},
}: {
  loading: boolean;
  submitLoading: boolean;
  showMappingList: any[];
  tableHead: any[];
  handleImport: any;
  navigateRoute: string;
  error?: string;
  from?: string;
  progressBuffer?: any;
}) => {
  const router = useRouter();
  return loading ? (
    <CustomTable col={EMPTY_ARRAY} pagination={false}>
      <TableRowsLoader columnNum={5} rowsNum={LIMIT} />
    </CustomTable>
  ) : (
    <Fragment>
      <Stack>
        <CustomTable col={tableHead} pagination={false}>
          {_map(showMappingList, (row: any, index: number) => (
            <TableRow key={index}>
              {_map(tableHead, (_, index: number) => (
                <TableCell
                  key={index}
                  sx={{
                    whiteSpace: 'nowrap',
                    color:
                      error && row?.[index] === 'N/A'
                        ? 'var(--error-text-color) !important'
                        : 'var(--body-text-color)',
                  }}
                >
                  {row?.[index]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </CustomTable>
        {error && (
          <Typography variant='caption' color='var(--error-text-color)' mt={1}>
            {error}
          </Typography>
        )}
      </Stack>
      {progress && progress > 0 ? (
        <Stack>
          <ProgressBar
            variant='buffer'
            progress={progress}
            leftText={`Progress: ${progress}%`}
            valueBuffer={buffer}
          />
        </Stack>
      ) : progress >= 100 ? (
        <Stack>
          <ProgressBar
            variant='determinate'
            progress={100}
            leftText='Import completed successfully'
          />
        </Stack>
      ) : null}

      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          onClick={handleImport}
          loading={submitLoading}
          text='Import'
          disabled={from === 'incentive' && error?.trim() !== EMPTY_STRING}
        />
        <Button
          className='outline-primary'
          text='Back'
          onClick={() => {
            router.push(navigateRoute);
          }}
        />
      </Stack>
    </Fragment>
  );
};

export default CensusImportDataTable;
