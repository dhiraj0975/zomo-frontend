'use client';

import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table/SortableRow';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import _filter from 'lodash/filter';
import { useTranslation } from '@/contexts/LangContext';
import SortableRow from '@/components/Table/SortableRow/row';
import Modal from '@mui/material/Modal';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';

const CustomModal: any = styled(Modal)`
  display: flex;
  align-items: center;
  justify-content: center;

  .reorder-modal {
    width: 1200px;
    max-height: calc(100vh - 5rem);
    border-radius: 12px;
    padding: 24px;

    @media (min-width: 320px) and (max-width: 1199px) {
      width: 90%;
    }
  }
`;

interface ReorderQuicklink {
  open: boolean;
  close: () => void;
  listApi: any;
  reOrderApi: any;
  tableColumns: any;
  tableBody: any;
  modalTitle: string;
  listApiType?: any;
}

const ReOrderListModal = ({
  open,
  close,
  listApi,
  modalTitle,
  reOrderApi,
  tableColumns,
  tableBody,
  listApiType,
}: ReorderQuicklink) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [paginateData, setPaginateData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useEffect(() => {
    if (open) {
      refreshData();
    }
  }, [open]);

  const refreshData = async () => {
    setLoading(true);
    const res = await listApi();
    if (res?.success === 1) {
      setPaginateData(listApiType === 'list' ? res?.data : res?.data?.list);
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const reordering = async (data: any) => {
    setLoading(true);
    const res = await reOrderApi(data);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <CustomModal open={open} onClose={close} disableEnforceFocus>
      <Card className='reorder-modal'>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
          sx={{
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '16px',
            marginBottom: '16px',
          }}
        >
          <Typography
            variant='h2'
            fontWeight={600}
            color={'var(--primary-second-button-background-color)'}
            noWrap
          >
            {t(modalTitle)}
          </Typography>
          <ActionButton
            icon={<CloseIcon />}
            title='Close'
            onClick={close}
            mr='0'
          />
        </Stack>
        <TableContainer
          maxHeight='calc(100vh - 200px)'
          list={paginateData}
          pagination={false}
          setReordering={reordering}
          headChildren={
            <TableRow>
              {_map(tableColumns, (list: any, index: number) => (
                <TableCell
                  key={index}
                  scope='col'
                  sx={{
                    ...list.style,
                  }}
                  {...list.attributes}
                >
                  {t(list.title)}
                </TableCell>
              ))}
            </TableRow>
          }
          bodyChildren={
            <Fragment>
              {loading ? (
                <TableRowsLoader
                  columnNum={_size(tableColumns)}
                  rowsNum={_size(paginateData) || 5}
                />
              ) : _size(paginateData) === 0 ? (
                <EmptyTable colNum={_size(tableColumns)} />
              ) : (
                _map(paginateData, (row, index: number) => (
                  <SortableRow key={index} row={row}>
                    {({ listeners }: any) => (
                      <Fragment>
                        <TableCell
                          sx={{
                            width: '10%',
                          }}
                          {...listeners}
                        >
                          <ActionButton
                            icon={<DragIndicatorIcon />}
                            cursor='grab'
                            title='Arrange'
                            mr='0'
                          />
                        </TableCell>
                        {tableBody(row)}
                      </Fragment>
                    )}
                  </SortableRow>
                ))
              )}
            </Fragment>
          }
        />
      </Card>
    </CustomModal>
  );
};

export default ReOrderListModal;
