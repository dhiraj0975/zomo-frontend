'use client';

// Libraries
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import IconButtonStyled from '@/components/IconButton';
import CustomTable from '@/components/Table';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Utils
import { errorReportingColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { UNDEFINED, LIMIT } from '@common/constants/defaults';

// Redux
import { useSelector, RootState, useDispatch } from '@/redux/store';
import { setErrorReportList } from '@/redux/slices/commonSlice';
import { getOneErrorList } from '@/redux/actions/oragnizationActions/Challenges';

// API
import { useApiQueries } from '@/api';

// Icons
import { BackSvg } from '@/images/module';

interface ErrorReportData {
  code: number | string;
  field_name: string;
  data: string[];
}

interface ErrorReport {
  data: ErrorReportData[];
  error: number;
  success: number;
  message: string;
}

const ErrorReportingManager = () => {
  const { getOneQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();

  const searchParams = useSearchParams();
  const from: any = searchParams.get('from');
  const defaultFrom = from || 'common';

  const dispatch = useDispatch();
  const {
    errorReportList: { type, list },
  } = useSelector((state: RootState) => state.commonSlice);

  const [loading, setLoading] = useState<boolean>(false);

  const getErrorReport = async () => {
    setLoading(true);
    const response: ErrorReport = await getOneErrorList(getOneQuery, {
      module:
        defaultFrom === 'credit_upload' || defaultFrom === 'miles_upload'
          ? 'challenge'
          : defaultFrom,
      type:
        defaultFrom === 'credit_upload'
          ? 'credit_upload'
          : defaultFrom === 'challenge'
          ? 'import_users'
          : defaultFrom === 'miles_upload'
          ? 'miles_upload'
          : UNDEFINED,
    });
    if (response?.success === 1) {
      dispatch(
        setErrorReportList({
          type: defaultFrom,
          list: response?.data,
        })
      );
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (defaultFrom === type) return;
    getErrorReport();
  }, []);

  return (
    <PageContainer
      moduleTitle=''
      pageTitle='Error Reporting Manager'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <CustomTable
        col={errorReportingColumns}
        pagination={false}
        padding='14px 16px'
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(errorReportingColumns)}
            rowsNum={_size(list) || LIMIT}
          />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(errorReportingColumns)} />
        ) : (
          _map(list, (item: ErrorReportData) => {
            return (
              <TableRow key={item.code}>
                <TableCell>{item.code}</TableCell>
                <TableCell>{item.field_name}</TableCell>
                <TableCell>
                  <ul>
                    {_map(item.data, (desc, index) => {
                      return (
                        <li
                          key={index}
                          style={{
                            listStyle: 'auto',
                          }}
                        >
                          {desc}
                        </li>
                      );
                    })}
                  </ul>
                </TableCell>
              </TableRow>
            );
          })
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default ErrorReportingManager;
