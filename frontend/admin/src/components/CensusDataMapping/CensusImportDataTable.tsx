// Libraries
import { Fragment } from 'react';
import { useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import LinearProgress from '@mui/material/LinearProgress';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import TableContainer from '@/components/Table';
import { StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';

const LinearProgressStyled = styled(LinearProgress)`
  background-color: var(--color-table-action-button-background);
  border-radius: 5px;
  height: 6px;

  .MuiLinearProgress-bar {
    background-color: var(--color-button-background-alt);
    border-radius: 5px;
  }

  .MuiLinearProgress-dashed {
    background-image: radial-gradient(
      var(--color-button-background-alt) 0%,
      var(--color-button-background-alt) 16%,
      transparent 42%
    );
  }
`;

const CensusImportDataTable = ({
  loading,
  submitLoading,
  showMappingList,
  tableHead,
  handleImport,
  navigateRoute,
  error,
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
    <TableContainer>
      <TableBody>
        <TableRowsSkeleton columnNum={6} rowsNum={6} />
      </TableBody>
    </TableContainer>
  ) : (
    <Fragment>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Import Data</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            text='Import'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            onClick={handleImport}
            loading={submitLoading}
            disabled={error?.trim() !== EMPTY_STRING}
            width={85}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Back'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() => {
              router.push(navigateRoute);
            }}
            width={85}
          />
        </Grid>
      </Grid>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(tableHead, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
                width={column?.width}
              >
                {column}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(tableHead)}
              rowsNum={_size(showMappingList) || 5}
            />
          ) : _size(showMappingList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(tableHead)} align='center'>
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(showMappingList, (row: any, index: number) => (
              <TableRow key={index}>
                {_map(tableHead, (_, index: number) => (
                  <TableCell
                    key={index}
                    sx={{
                      whiteSpace: 'nowrap',
                      color:
                        error && row?.[index] === 'N/A'
                          ? 'var(--color-text-error) !important'
                          : 'var(--body-text-color)',
                    }}
                  >
                    {row?.[index]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
      {error && (
        <Typography color='var(--color-text-error)' marginTop={2}>
          {error}
        </Typography>
      )}
      {progress && progress > 0 ? (
        <Stack>
          <Typography marginBottom={1.5}>{`Progress: ${progress}%`}</Typography>
          <LinearProgressStyled variant='buffer' value={progress} />
        </Stack>
      ) : progress >= 100 ? (
        <Stack>
          <Typography marginBottom={1.5}>
            Import completed successfully
          </Typography>
          <LinearProgressStyled variant='determinate' value={100} />
        </Stack>
      ) : (
        NULL
      )}
    </Fragment>
  );
};

export default CensusImportDataTable;
