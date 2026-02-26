'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useRouter, useParams } from 'next/navigation';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import TableContainer from '@/components/Table/SortableRow';
import SortableRow from '@/components/Table/SortableRow/row';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  EMPTY_STRING,
  EMPTY_FIELD,
  POSSIBLE_TYPE,
  NULL,
} from '@common/constants/defaults';
import { TableFilterStyled } from '@/styles/common';
import { changeQuickLinksOrderColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { changeQuickLinksOrderTable } from '@/utils/breadcrumbList';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setChangeQuickLinksOrderList,
  setQuickLinksListRefetch,
} from '@/redux/slices/quickLinkSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { SortIcon } from '@/images/table';

const ChangeQuickLinksOrder = () => {
  const params = useParams<{
    totalRecord: string;
  }>();
  const totalRecord = params?.totalRecord?.[0]
    ? parseInt(params?.totalRecord[0])
    : NULL;

  const router = useRouter();
  const { getPaginationQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  useBreadcrumb('Quicklink', changeQuickLinksOrderTable);

  const dispatch = useDispatch();
  const {
    changeQuickLinksOrderList: { list, refetch },
  } = useSelector((state: RootState) => state.quickLinkReducer);
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);

  const getLanguagesList = async () => {
    setLoading(true);
    const paginateData = {
      limit: 100,
      order: 'ASC',
      order_by: 'ql.sort_order',
      page: 1,
      c_companies_id: 0,
      global_folder: 1,
    };
    try {
      const response: any = await getPaginationQuery(
        '/quick-link/quick-link/paginate',
        paginateData
      );
      if (response?.data?.success) {
        const {
          data: {
            data: { list },
          },
        } = response;
        dispatch(
          setChangeQuickLinksOrderList({
            list,
            refetch: false,
          })
        );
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
    if (_size(list) !== 0 && !refetch) return;
    getLanguagesList();
  }, []);

  const reordering = async (data: any) => {
    dispatch(
      setChangeQuickLinksOrderList({
        list: data,
        refetch: false,
      })
    );
    try {
      const response: any = await addUpdateQuery(
        '/quick-link/quick-link/change-order',
        {
          order: _map(data, 'id'),
        }
      );
      if (response?.data?.success) {
        return dispatch(setQuickLinksListRefetch(true));
      }
      dispatch(
        setChangeQuickLinksOrderList({
          list,
          refetch: false,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <Meta title='Change Quicklinks Order' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.75}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Change Quicklinks Order</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={TableFilterStyled}>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/quicklink${tableFilter?.globalQuickLinksList || EMPTY_STRING}`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <TableContainer
        list={list}
        setReordering={reordering}
        headChildren={
          <TableRow>
            {_map(
              changeQuickLinksOrderColumns,
              (column: any, index: number) => (
                <TableCell
                  key={index}
                  align={column?.align}
                  width={column?.width}
                >
                  {column.title}
                </TableCell>
              )
            )}
          </TableRow>
        }
        bodyChildren={
          <Fragment>
            {loading ? (
              <TableRowsSkeleton
                columnNum={_size(changeQuickLinksOrderColumns)}
                rowsNum={_size(list) || 5}
              />
            ) : _size(list) === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={_size(changeQuickLinksOrderColumns)}
                  align='center'
                >
                  {DATA_NOT_FOUND}
                </TableCell>
              </TableRow>
            ) : (
              _map(list, (list: any, index: any) => (
                <SortableRow key={index} row={list}>
                  {({ listeners }: any) => (
                    <Fragment>
                      <TableCell>
                        <Box className='cursor-grab' {...listeners}>
                          <ActionButton icon={<SortIcon />} title='Arrange' />
                        </Box>
                      </TableCell>
                      <TableCell>{list?.sort_order}</TableCell>
                      <TableCell>{list?.title}</TableCell>
                      <TableCell>{list?.description || EMPTY_FIELD}</TableCell>
                      <TableCell align='center'>
                        {list?.is_video === 1
                          ? POSSIBLE_TYPE.YES
                          : POSSIBLE_TYPE.NO}
                      </TableCell>
                    </Fragment>
                  )}
                </SortableRow>
              ))
            )}
          </Fragment>
        }
      />
    </Box>
  );
};

export default withRole(
  ChangeQuickLinksOrder,
  modulesAccess?.quickLink?.quickLinks?.list
);
