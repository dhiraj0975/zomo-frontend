import ModalStyled from '@/components/Modal';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { templatesPaginate } from '@/redux/actions/oragnizationActions/communication';
import { LIMIT, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useEffect, useState } from 'react';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _size from 'lodash/size';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Button from '@/components/Button';
import SearchInput from '@/components/Input/searchInput';
import EmptyTable from '@/components/Table/EmptyTable';
import { useApiQueries } from '@/api';

interface InsertTemplateProps {
  openModal: boolean;
  toggle: () => void;
  InsertTemplate: (data: any) => void;
}

const InsertTemplateModal = ({
  openModal,
  toggle,
  InsertTemplate,
}: InsertTemplateProps) => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [templatesData, setTemplatesData] = useState<any>([]);
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [searchStr, setSearchStr] = useState('');

  const tableCol = ['Subject', 'Template Type', 'Organization', 'Actions'];

  const handlePageChange = (page: number, limit: any) => {
    setPaginate({ ...paginate, page, limit });
    refreshData(page, { search_str: searchStr }, limit);
  };

  useEffect(() => {
    refreshData(paginate.page, { search_str: searchStr }, paginate.limit);
  }, []);

  const refreshData = async (
    page: any,
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      for_org_id: user.org_id,
      page,
      limit,
      ...filter,
    };
    setLoading(true);
    const res = await templatesPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setTemplatesData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setTemplatesData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const templateTypeText = (type: any) => {
    if (type === 1) {
      return t('Regular');
    } else if (type === 2) {
      return t('System Messages');
    } else if (type === 3) {
      return t('Challenge');
    } else if (type === 4) {
      return t('Incentive');
    } else if (type === 5) {
      return t('Quiz');
    } else if (type === 6) {
      return t('Event');
    } else if (type === 7) {
      return t('Common Challenge');
    } else {
      return t('-');
    }
  };

  return (
    <ModalStyled
      title={'Insert Template'}
      open={openModal}
      width={1000}
      onClose={toggle}
      closeButton
      stickyHeader
    >
      <Stack gap={'24px'}>
        <SearchInput
          name={`searchValue`}
          value={searchStr}
          placeholder='Search'
          width={'100%'}
          onChange={(e: any) => {
            const { value } = e.target;
            setSearchStr(value.trim());
            refreshData(1, { search_str: value }, paginate.limit);
          }}
          onClear={() => {
            setSearchStr('');
            refreshData(1, { search_str: '' }, paginate.limit);
          }}
          closeIcon={true}
        />
        <CustomTable
          col={tableCol}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader columnNum={_size(tableCol)} rowsNum={LIMIT} />
          ) : _size(templatesData) === 0 ? (
            <EmptyTable colNum={_size(tableCol)} />
          ) : (
            _map(templatesData, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>{row.subject}</TableCell>
                <TableCell>{templateTypeText(row.temp_type)}</TableCell>
                <TableCell>
                  {row.go_type === 1 ? t('Org Specific') : t('Global')}
                </TableCell>
                <TableCell width={'200px'}>
                  <Stack direction={'row'}>
                    <Button
                      text='Select'
                      minwidth={'fit-content'}
                      onClick={() => {
                        InsertTemplate(row);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </Stack>
    </ModalStyled>
  );
};

export default InsertTemplateModal;
