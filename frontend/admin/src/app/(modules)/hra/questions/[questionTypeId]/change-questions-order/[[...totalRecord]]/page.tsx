'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useRouter, useParams } from 'next/navigation';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';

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
import { changeQuestionOrderColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import {
  hraQuestionsList,
  hraQuestionTypeList,
  hraQuestionShowToList,
} from '@common/mocks/hraAndEha';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setChangeQuestionsOrderList,
  setQuestionsListRefetch,
} from '@/redux/slices/hraSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { SortIcon } from '@/images/table';
import FiberSmartRecordIcon from '@mui/icons-material/FiberSmartRecord';

const ChangeQuestionsOrder = () => {
  const params = useParams<{
    questionTypeId: string;
    totalRecord: string[];
  }>();
  const questionTypeId = params?.questionTypeId
    ? parseInt(params?.questionTypeId)
    : 0;
  const totalRecord = params?.totalRecord?.[0]
    ? parseInt(params?.totalRecord[0])
    : NULL;

  const router = useRouter();
  const { getPaginationQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const getQuestionSectionName = () => {
    return _find(hraQuestionsList, { id: questionTypeId })?.title;
  };

  useBreadcrumb('Questions', [
    {
      title: 'Home',
      path: '/dashboard',
    },
    {
      title: getQuestionSectionName(),
      path: `/hra/questions/${questionTypeId}`,
      filterKay: 'questionSection',
    },
    { title: 'Change Questions Order', path: '#', isActive: true },
  ]);

  const dispatch = useDispatch();
  const { changeQuestionsOrderList } = useSelector(
    (state: RootState) => state.hraReducer
  );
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
      order_by: 'order',
      page: 1,
      questioncat_id: questionTypeId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-assessment/questions/paginate',
        paginateData
      );
      if (response?.data?.success) {
        const {
          data: {
            data: { list },
          },
        } = response;
        dispatch(
          setChangeQuestionsOrderList({
            id: questionTypeId,
            data: { list, refetch: false },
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
    if (!questionTypeId) {
      setLoading(true);
      return errorToast('Question section id is required.');
    }
    if (
      _size(changeQuestionsOrderList[questionTypeId]?.list) !== 0 &&
      !changeQuestionsOrderList[questionTypeId]?.refetch
    )
      return;
    getLanguagesList();
  }, []);

  const reordering = async (data: any) => {
    dispatch(
      setChangeQuestionsOrderList({
        id: questionTypeId,
        data: {
          ...changeQuestionsOrderList[questionTypeId],
          list: data,
          refetch: false,
        },
      })
    );
    try {
      const response: any = await addUpdateQuery(
        '/health-assessment/questions/change-order',
        {
          order: _map(data, 'id'),
        }
      );
      if (response?.data?.success) {
        return dispatch(
          setQuestionsListRefetch({ id: questionTypeId, status: true })
        );
      }
      dispatch(
        setChangeQuestionsOrderList({
          id: questionTypeId,
          data: {
            ...changeQuestionsOrderList[questionTypeId],
            list: changeQuestionsOrderList[questionTypeId],
            refetch: false,
          },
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
      <Meta title='Change Questions Order' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.75}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Change Questions Order</Typography>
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
                `/hra/questions/${questionTypeId}${
                  tableFilter[`questionSection${questionTypeId}`] ||
                  EMPTY_STRING
                }`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <TableContainer
        list={changeQuestionsOrderList[questionTypeId]?.list}
        setReordering={reordering}
        headChildren={
          <TableRow>
            {_map(changeQuestionOrderColumns, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
                width={column?.width}
              >
                {column.title}
              </TableCell>
            ))}
          </TableRow>
        }
        bodyChildren={
          <Fragment>
            {tableLoading ? (
              <TableRowsSkeleton
                columnNum={_size(changeQuestionOrderColumns)}
                rowsNum={
                  _size(changeQuestionsOrderList[questionTypeId]?.list) || 5
                }
              />
            ) : _size(changeQuestionsOrderList[questionTypeId]?.list) === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={_size(changeQuestionOrderColumns)}
                  align='center'
                >
                  {DATA_NOT_FOUND}
                </TableCell>
              </TableRow>
            ) : (
              _map(
                changeQuestionsOrderList[questionTypeId]?.list,
                (list: any, index: any) => (
                  <SortableRow key={index} row={list}>
                    {({ listeners }: any) => (
                      <Fragment>
                        <TableCell>
                          <Box className='cursor-grab' {...listeners}>
                            <ActionButton icon={<SortIcon />} title='Arrange' />
                          </Box>
                        </TableCell>
                        <TableCell>{list?.sr_no}</TableCell>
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
                                    : {list?.parent?.question_title}
                                  </Box>
                                }
                              >
                                <FiberSmartRecordIcon fontSize='small' />
                              </Tooltip>
                              <Box>{list.question_title}</Box>
                            </Stack>
                          ) : (
                            list.question_title
                          )}
                        </TableCell>
                        <TableCell>
                          {hraQuestionTypeList[list.type]?.name}
                        </TableCell>
                        <TableCell>
                          {hraQuestionShowToList[list.show]?.name}
                        </TableCell>
                      </Fragment>
                    )}
                  </SortableRow>
                )
              )
            )}
          </Fragment>
        }
      />
    </Box>
  );
};

export default withRole(
  ChangeQuestionsOrder,
  modulesAccess?.hra?.questions?.list
);
