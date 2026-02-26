'use client';

import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import React, { Fragment, useEffect } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import { EMPTY_FIELD, LIMIT, NULL } from '@common/constants/defaults';
import { useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import GlobalModel from '@/components/Modal/GlobalModel';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import EmptyTable from '@/components/Table/EmptyTable';
import { CertificateSVG, ViewSvg } from '@/images/module';
import { setPageRoute } from '@common/helpers/defaults';
import { getDateFormat } from '@common/helpers/date';
import _size from 'lodash/size';
import _map from 'lodash/map';
import ActionButton from '@/components/Table/actionButton';
import { useTranslation } from '@/contexts/LangContext';
import { covidSurveyUsersColumns } from '@/utils/tableColumns';
import Filter from './components/Filter';
import { covidSurveyUsersPaginate } from '@/redux/actions/oragnizationActions/covid';
import WysiwygIcon from '@mui/icons-material/Wysiwyg';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { DownloadSvg } from '@/images/module';
import Close from '@mui/icons-material/Close';
import FallbackImage from '@/components/FallBackImage';

const CovidSurveyUsers = () => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const search_by: any = searchParams.get('search_by');
  const from_date: any = searchParams.get('from_date');
  const to_date: any = searchParams.get('to_date');
  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [loading, setLoading] = useState(false);

  const [paginateData, setPaginateData] = useState<any>([]);

  const [downloadButton, setDownloadButton] = useState(false);
  const [popup, setPopup] = useState(false);
  const [popupData, setPopupData] = useState<any>({});

  const serverErrorToast = useServerToast();

  useEffect(() => {
    refreshData(currentPage, { search_by, from_date, to_date }, currentLimit);
  }, [search_by, from_date, to_date, currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.COVID_19_SURVEY_USERS,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (
    page: any,
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
      search_str: filter.search_by || '',
      from_date: filter.from_date || '',
      to_date: filter.to_date || '',
    };
    setLoading(true);
    const res = await covidSurveyUsersPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.COVID_19_SURVEY_USERS}?search_by=${
        values.search_by?.id ? values.search_by?.id : ''
      }&from_date=${
        values.from_date ? getDateFormat(values.from_date, 'MM-DD-YYYY') : ''
      }&to_date=${
        values.to_date ? getDateFormat(values.to_date, 'MM-DD-YYYY') : ''
      }`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.COVID_19_SURVEY_USERS);
  };

  return (
    <Fragment>
      <GlobalModel openModal={popup} toggle={() => setPopup(false)}>
        <Grid container justifyContent='space-between'>
          <Grid>
            <Typography variant='h6'>{popupData?.title}</Typography>
          </Grid>
          <Grid container>
            <ActionButton
              icon={<DownloadSvg />}
              title='Download'
              mr='24px'
              onClick={() => setDownloadButton(true)}
            />
            <Box>
              <ActionButton
                icon={<Close />}
                title='Close '
                mr='0px'
                onClick={() => setPopup(false)}
              />
            </Box>
          </Grid>
        </Grid>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            minHeight: 500,
            alignItems: 'center',
          }}
        >
          <FallbackImage
            type='1'
            bucketImaga={popupData?.testpositivecertificate}
            width={100}
            height={100}
            sx={{ height: 'auto', width: 'auto', maxWidth: '100%' }}
            downloadFile={downloadButton}
            putDownlaod={() => setDownloadButton(false)}
          />
        </Box>
      </GlobalModel>
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={covidSurveyUsersColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(covidSurveyUsersColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(covidSurveyUsersColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row?.id}>
              <TableCell>{row?.id}</TableCell>
              <TableCell>{row?.user?.name || EMPTY_FIELD}</TableCell>
              <TableCell>{row?.created || EMPTY_FIELD}</TableCell>
              <TableCell>
                {row?.are_you_vaccinated === 1 ? (
                  <Fragment>
                    <Typography variant='caption'>{t('Yes')}</Typography>
                    {row?.VacType && row?.VacType?.title && (
                      <Typography variant='caption' fontWeight={500}>
                        {t('Vaccination Type')} :{' '}
                        {row?.VacType?.title || EMPTY_FIELD}
                      </Typography>
                    )}
                  </Fragment>
                ) : row?.are_you_vaccinated === 2 ? (
                  <Fragment>
                    <Typography variant='caption'>{t('No')}</Typography>
                    <Typography variant='caption' fontWeight={500}>
                      {t('Covid Test Positive')} :{' '}
                      {row?.tested_positive_covid === 1 ? t('Yes') : t('No')}
                    </Typography>
                  </Fragment>
                ) : row?.are_you_vaccinated === 3 ? (
                  <Fragment>
                    <Typography variant='caption'>
                      {t('Decline to Answer')}
                    </Typography>
                  </Fragment>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>

              <TableCell>
                {row.are_you_vaccinated === 1 && row.vecctionationrecord ? (
                  <ActionButton
                    icon={<CertificateSVG />}
                    title='View Certificate'
                    onClick={() => {
                      setPopup(true);
                      setPopupData({
                        ...row,
                        title: row.user?.name,
                        certificate: row.vecctionationrecord,
                      });
                      setDownloadButton(false);
                    }}
                  />
                ) : row.are_you_vaccinated === 2 &&
                  row.testpositivecertificate ? (
                  <ActionButton
                    icon={<WysiwygIcon fontSize='small' />}
                    title='View Test Result'
                    onClick={() => {
                      setPopup(true);
                      setPopupData({
                        ...row,
                        title: row.user?.name,
                        certificate: row.vecctionationrecord,
                      });
                      setDownloadButton(false);
                    }}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell width={'200px'}>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<ViewSvg />}
                    title='View'
                    link={`${ORG_ROUTE.COVID_19_SURVEY_USERS}/${row.id}`}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(CovidSurveyUsers, modulesAccess.covid);
