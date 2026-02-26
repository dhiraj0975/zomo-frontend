'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useRouter, useParams } from 'next/navigation';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _includes from 'lodash/includes';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import Button from '@/components/Button';
import TableContainer from '@/components/Table/SortableRow';
import SortableRow from '@/components/Table/SortableRow/row';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import ImageView from '@/components/UploadedFileView/tableColumnImage';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  EMPTY_STRING,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { TableFilterStyled } from '@/styles/common';
import { changeBlockActivitiesOrderColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { changeBlockActivitiesOrderTable } from '@/utils/breadcrumbList';
import { checkImageURL } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setChangeActivitiesOrderList,
  setActivitiesListRefetch,
} from '@/redux/slices/myPlanSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

// Icons
import { SortIcon } from '@/images/table';

const ChangeActivitiesOrder = () => {
  const params = useParams<{
    planId: string;
    blockId: string;
    totalRecord: string[];
  }>();
  const planId = params?.planId ? parseInt(params?.planId) : NULL;
  const blockId = params?.blockId ? parseInt(params?.blockId) : NULL;
  const totalRecord = params?.totalRecord?.[0]
    ? parseInt(params?.totalRecord[0])
    : NULL;

  const router = useRouter();
  const { userRole }: any = useAuth();
  const { getPaginationQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb(
    'My Plan',
    changeBlockActivitiesOrderTable(isGlobalCoach, planId, blockId)
  );

  const dispatch = useDispatch();
  const {
    changeActivitiesOrderList: { list, refetch, plnId, blkId },
  } = useSelector((state: RootState) => state.myPlanReducer);
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);

  const getLanguagesList = async () => {
    setTableLoading(true);
    const paginateData = {
      limit: 100,
      order: 'ASC',
      order_by: 'order_id',
      page: 1,
      plan_id: planId,
      block_id: blockId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/my-plan/activity/paginate',
        paginateData
      );
      if (response?.data?.success) {
        const {
          data: {
            data: { list },
          },
        } = response;
        dispatch(
          setChangeActivitiesOrderList({
            list,
            refetch: false,
            plnId: planId,
            blkId: blockId,
          })
        );
        return setTableLoading(false);
      }
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!planId || !blockId) {
      setLoading(true);
      return errorToast('Plan and block id is required.');
    }
    if (_size(list) !== 0 && !refetch && planId === plnId && blockId === blkId)
      return;
    getLanguagesList();
  }, []);

  const reordering = async (data: any) => {
    dispatch(
      setChangeActivitiesOrderList({
        list: data,
        refetch: false,
        plnId: planId,
        blkId: blockId,
      })
    );
    try {
      const response: any = await addUpdateQuery(
        '/my-plan/activity/change-order',
        {
          order: _map(data, 'id'),
        }
      );
      if (response?.data?.success) {
        return dispatch(setActivitiesListRefetch(true));
      }
      dispatch(
        setChangeActivitiesOrderList({
          list,
          refetch: false,
          plnId: planId,
          blkId: blockId,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Change Activities Order' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.75}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Change Activities Order</Typography>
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
                `/my-plan/plans/${planId}/view-blocks/${blockId}/view-activities${
                  tableFilter?.blockActivities || EMPTY_STRING
                }`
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
              changeBlockActivitiesOrderColumns,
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
            {tableLoading ? (
              <TableRowsSkeleton
                columnNum={_size(changeBlockActivitiesOrderColumns)}
                rowsNum={_size(list) || 5}
              />
            ) : _size(list) === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={_size(changeBlockActivitiesOrderColumns)}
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
                      <TableCell className={clsx(!list?.name && 'not-exit')}>
                        {list?.order_id}
                      </TableCell>
                      <TableCell className={clsx(!list?.name && 'not-exit')}>
                        {list?.name || 'This activity has been deleted'}
                      </TableCell>
                      <TableCell>
                        {checkImageURL(list?.icon) ? (
                          <ImageView
                            src={list?.icon}
                            alt='Activity Icon'
                            width={40}
                            height={40}
                          />
                        ) : (
                          EMPTY_FIELD
                        )}
                      </TableCell>
                      <TableCell className={clsx(!list?.name && 'not-exit')}>
                        {list?.days}
                      </TableCell>
                      <TableCell className={clsx(!list?.name && 'not-exit')}>
                        {list?.org_specific}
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
  ChangeActivitiesOrder,
  modulesAccess?.myPlan?.plans?.plans?.blocks?.activities?.list
);
