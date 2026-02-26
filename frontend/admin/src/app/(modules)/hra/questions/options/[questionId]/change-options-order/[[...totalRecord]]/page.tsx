'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useRouter, useParams } from 'next/navigation';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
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
  NULL,
} from '@common/constants/defaults';
import { TableFilterStyled } from '@/styles/common';
import { changeQuestionOptionOrderColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { changeQuestionOptionOrderTable } from '@/utils/breadcrumbList';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setChangeQuestionOptionsOrderList,
  setQuestionOptionsListRefetch,
} from '@/redux/slices/hraSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { SortIcon } from '@/images/table';
import FiberSmartRecordIcon from '@mui/icons-material/FiberSmartRecord';

const ChangeOptionsOrder = () => {
  const params = useParams<{
    questionId: string;
    totalRecord: string[];
  }>();
  const questionId = params?.questionId ? parseInt(params?.questionId) : NULL;
  const totalRecord = params?.totalRecord?.[0]
    ? parseInt(params?.totalRecord[0])
    : NULL;

  const router = useRouter();
  const { getPaginationQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  useBreadcrumb('Languages', changeQuestionOptionOrderTable(questionId));

  const dispatch = useDispatch();
  const {
    changeQuestionOptionsOrderList: { list, refetch, qusId },
  } = useSelector((state: RootState) => state.hraReducer);
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);

  const getLanguagesList = async () => {
    setTableLoading(true);
    const paginateData = {
      // limit: totalRecord || 100,
      limit: 100,
      order: 'ASC',
      order_by: 'healthassessment.order',
      page: 1,
      question_id: questionId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-assessment/options/paginate',
        paginateData
      );
      if (response?.data?.success) {
        const {
          data: {
            data: { list },
          },
        } = response;
        dispatch(
          setChangeQuestionOptionsOrderList({
            list,
            refetch: false,
            qusId: questionId,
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
    if (!questionId) {
      setLoading(true);
      return errorToast('Question id is required.');
    }
    if (_size(list) !== 0 && !refetch && questionId === qusId) return;
    getLanguagesList();
  }, []);

  const reordering = async (data: any) => {
    dispatch(
      setChangeQuestionOptionsOrderList({
        list: data,
        refetch: false,
        qusId: questionId,
      })
    );
    try {
      const response: any = await addUpdateQuery(
        '/health-assessment/options/change-order',
        {
          order: _map(data, 'id'),
        }
      );
      if (response?.data?.success) {
        return dispatch(setQuestionOptionsListRefetch(true));
      }
      dispatch(
        setChangeQuestionOptionsOrderList({
          list,
          refetch: false,
          qusId: questionId,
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
      <Meta title='Change Options Order' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.75}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Change Options Order</Typography>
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
                `/hra/questions/options/${questionId}${
                  tableFilter?.questionOptions || EMPTY_STRING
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
              changeQuestionOptionOrderColumns,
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
                columnNum={_size(changeQuestionOptionOrderColumns)}
                rowsNum={_size(list) || 5}
              />
            ) : _size(list) === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={_size(changeQuestionOptionOrderColumns)}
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
                      <TableCell>
                        {list?.parent_id ? (
                          <Stack
                            direction='row'
                            alignItems='flex-start'
                            spacing={1}
                          >
                            <Tooltip
                              id='common-tooltip'
                              placement='top'
                              title={
                                <Box>
                                  <Typography
                                    variant='caption'
                                    fontWeight={600}
                                    color='var(--color-button-background-alt)'
                                  >
                                    Parent
                                  </Typography>{' '}
                                  : {list?.parent?.option_title}
                                </Box>
                              }
                            >
                              <FiberSmartRecordIcon fontSize='small' />
                            </Tooltip>
                            <Box>{list.option_title}</Box>
                          </Stack>
                        ) : (
                          list.option_title
                        )}
                      </TableCell>
                      <TableCell align='center'>{list?.algo_value}</TableCell>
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
  ChangeOptionsOrder,
  modulesAccess?.hra?.questions?.options?.list
);
