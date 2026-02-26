import PageContainer from '@/components/Container/pageContainer';
import CustomTable from '@/components/Table';
import { useParams } from 'next/navigation';
import { Fragment, useEffect, useRef, useState } from 'react';

import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _concat from 'lodash/concat';
import { MailSvg } from '@/images/module/communication';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { getEmailContacts } from '@/redux/actions/oragnizationActions/communication';
import { useServerToast } from '@/utils/serverError';
import _throttle from 'lodash/throttle';
import { FormikProps } from 'formik';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLText from '@/components/HTMLText';
import ModalStyled from '@/components/Modal';
import Button from '@/components/Button';
import EmptyTable from '@/components/Table/EmptyTable';
import { EMPTY_FIELD } from '@common/constants/defaults';
import { useApiQueries } from '@/api';

const Recipients = ({
  tableCol,
  formik,
}: {
  tableCol: string[];
  formik: FormikProps<any>;
}) => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const hash = _size(id) > 1 ? id[1] : null;
  const [loading, setLoading] = useState(false);
  const [paginate, setPaginate] = useState({
    page: 1,
    limit: 25,
    total: 0,
    pages: 1,
  });
  const [emailContacts, setEmailContacts] = useState<any>([]);
  const [viewModal, setViewModal] = useState(false);
  const userTableCol = [...tableCol, 'Action'];
  const serverErrorToast = useServerToast();
  const [viewData, setViewData] = useState<any>({});
  const [hasMore, setHasMore] = useState(true);
  const tableContainerRef = useRef<any>(null);

  useEffect(() => {
    const payload = {
      id: editId,
      hash: hash,
      page: 1,
    };

    if (loading) return;
    setDefaultValue(payload);
  }, [editId, hash]);

  useEffect(() => {
    const handleScroll = _throttle(() => {
      const { scrollTop, scrollHeight, clientHeight } =
        tableContainerRef.current;

      if (
        !loading &&
        hasMore &&
        scrollTop + clientHeight >= scrollHeight - 100
      ) {
        const payload = {
          id: editId,
          hash: hash,
          page: paginate.page + 1,
        };
        setPaginate({ ...paginate, page: paginate.page + 1 });
        setDefaultValue(payload);
      }
    }, 200); // Throttle to avoid excessive network requests

    if (tableContainerRef.current) {
      tableContainerRef.current?.addEventListener('scroll', handleScroll);

      return () => {
        tableContainerRef.current?.removeEventListener('scroll', handleScroll);
      };
    }
  }, [loading, hasMore, tableContainerRef]);

  const setDefaultValue = async (payload: any) => {
    setLoading(true);
    const res = await getEmailContacts(getPaginationQuery, payload);
    if (res?.success === 1) {
      const data =
        emailContacts !== res?.data.list &&
        _concat(emailContacts, res?.data.list);
      setEmailContacts(data);
      setPaginate({
        page: res?.data.page,
        total: res?.data.total,
        pages: res?.data.pages,
        limit: res?.data.limit,
      });
      setHasMore(res?.data.page === res?.data.pages ? false : true);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const renderedData = () => {
    const template = formik.values.template_content;

    if (!template) {
      return 'Please enter a email content.';
    }

    const renderedTemplate = template?.replace(
      /\{([^}]*?)\}/g,
      (_: any, v: string) => (v in viewData ? viewData[v] : v)
    );
    return renderedTemplate;
  };

  return (
    <Fragment>
      {viewModal && (
        <ModalStyled
          open={viewModal}
          width={800}
          onClose={() => setViewModal(false)}
          title={'Templates Preview'}
        >
          <Stack direction={'column'}>
            <RenderHTMLText text={renderedData()} />
          </Stack>
          <Button
            className='outline-primary'
            text='Cancel'
            mt={24}
            onClick={() => setViewModal(false)}
          />
        </ModalStyled>
      )}
      <PageContainer
        moduleTitle='Communication'
        pageTitle='Recipients'
        action={
          <Stack direction={'row'} gap={'16px'}>
            <Typography
              variant='body2'
              fontWeight={500}
              color={'var(--placeholder-text-color)'}
            >
              {t('Total Contacts')} :
              <Typography
                component={'span'}
                ml={1}
                fontWeight={500}
                color='var(--body-text-color)'
              >
                {paginate.total}
              </Typography>
            </Typography>
          </Stack>
        }
        plugin='Communication'
      >
        <CustomTable
          col={userTableCol}
          pagination={false}
          maxHeight={'350px'}
          padding='12px 16px'
          tableRef={tableContainerRef}
        >
          {_size(emailContacts) === 0 ? (
            <EmptyTable colNum={_size(userTableCol)} />
          ) : (
            <Fragment>
              {_map(emailContacts, (row, index) => (
                <TableRow key={row.id}>
                  {_map(tableCol, (key) => (
                    <TableCell key={key}>
                      <Box
                        sx={{
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {row[key] || EMPTY_FIELD}
                      </Box>
                    </TableCell>
                  ))}
                  <TableCell>
                    <Stack direction={'row'}>
                      <ActionButton
                        icon={<MailSvg />}
                        title='Mail'
                        onClick={() => {
                          setViewModal(true);
                          setViewData(row);
                        }}
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {loading && (
                <TableRowsLoader columnNum={_size(userTableCol)} rowsNum={1} />
              )}
            </Fragment>
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default Recipients;
