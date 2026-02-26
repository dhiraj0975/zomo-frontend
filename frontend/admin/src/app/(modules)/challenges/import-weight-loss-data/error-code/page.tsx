'use client';

// Libraries
import { useEffect, useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { DATA_NOT_FOUND } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { errorCodeImportHealthDataColumns } from '@/utils/tableColumns';
import { importWightLossDataErrorCode } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setErrorCodesList } from '@/redux/slices/challengesSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const ErrorCode = () => {
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { errorCodesList } = useSelector(
    (state: RootState) => state.challengesReducer
  );

  useBreadcrumb('Error Code', importWightLossDataErrorCode);

  const [loading, setLoading] = useState<any>(false);

  const getErrorCodesList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.importWeightLossData?.errorCode,
        {
          module: 'challenge',
          type: 'credit_upload',
        }
      );
      if (response?.data?.success) {
        dispatch(setErrorCodesList(response?.data?.data));
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (_size(errorCodesList) === 0) getErrorCodesList();
  }, []);

  return (
    <Box>
      <Meta title='Import Users Error Code' description='' />
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              errorCodeImportHealthDataColumns,
              (column: any, index: number) => (
                <TableCell key={index} width={column?.width}>
                  {column.title}
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(errorCodeImportHealthDataColumns)}
              rowsNum={_size(errorCodesList) || 5}
            />
          ) : _size(errorCodesList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(errorCodeImportHealthDataColumns)}
                align='center'
              >
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(errorCodesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.field_name}</TableCell>
                <TableCell>
                  {_map(list?.data, (description: any, index: any) => (
                    <Box key={index}>
                      {index + 1}. {description}
                    </Box>
                  ))}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default withRole(
  ErrorCode,
  modulesAccess?.challenges?.importWeightLossData?.errorCodeList
);
