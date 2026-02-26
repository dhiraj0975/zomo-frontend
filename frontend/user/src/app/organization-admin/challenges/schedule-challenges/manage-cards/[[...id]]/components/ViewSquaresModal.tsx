import ModalStyled from '@/components/Modal';
import { useEffect, useState } from 'react';
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import _find from 'lodash/find';
import styled from '@emotion/styled';
import { useParams, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import { viewSquaresModalColumns } from '@/utils/tableColumns';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { bingoSquaresPaginate } from '@/redux/actions/oragnizationActions/Challenges';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import FallbackImage from '@/components/FallBackImage';
import { EditSvg } from '@/images/module';
import { useApiQueries } from '@/api';

interface ViewModalProps {
  open: boolean;
  close: () => void;
  data: any;
}

const IconBox = styled(Stack)`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 1px solid var(--primary-button-background-color);

  & svg {
    width: 25px;
    height: 25px;
    fill: var(--primary-button-background-color);
  }
`;

const ViewSquaresModal = ({ open, close, data }: ViewModalProps) => {
  const { getPaginationQuery } = useApiQueries();
  const { id } = useParams<any>();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();
  const { user } = useAuth();
  const [paginateLoading, setPaginateLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [squaresList, setSquaresList] = useState<any>([]);

  useEffect(() => {
    open && refreshData(paginate.page, paginate.limit);
  }, [open]);

  const handlePageChange = (page: number, limit: any) => {
    refreshData(page, limit);
  };

  const refreshData = async (page: any, limit: any = paginate.limit) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      card_id: data?.id,
      page,
      limit,
      order: 'ASC',
    };
    setPaginateLoading(true);
    const res = await bingoSquaresPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setSquaresList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setSquaresList(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={data?.name}
      closeButton
      stickyHeader
    >
      <CustomTable
        col={viewSquaresModalColumns}
        handlePageChange={handlePageChange}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        limit={paginate?.limit}
        pagination={true}
      >
        {paginateLoading ? (
          <TableRowsLoader
            columnNum={_size(viewSquaresModalColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(squaresList) === 0 ? (
          <EmptyTable colNum={_size(viewSquaresModalColumns)} />
        ) : (
          _map(squaresList, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>
                {row?.logo?.trim() ? (
                  <FallbackImage
                    src={row?.logo}
                    alt={row?.name}
                    width={50}
                    height={50}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>{row?.name}</TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<EditSvg />}
                    title='Manage Squares'
                    link={`${ORG_ROUTE.ADD_SQUARES}/${scheduleId}/${row.id}`}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </ModalStyled>
  );
};

export default ViewSquaresModal;
