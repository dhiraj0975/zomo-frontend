'use client';
// Component Imports
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import CustomTable from '@/components/Table';
import Button from '@/components/Button';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _trim from 'lodash/trim';
import Link from 'next/link';

// Image Imports
import { AttachmentSvg, DownloadSvg, EditSvg } from '@/images/module';

// Constant Imports
import ActionButton from '@/components/Table/actionButton';
import { BUTTON_TYPE, DATA_NOT_FOUND } from '@common/constants/defaults';

// API Imports
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';

// Library Imports
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { checkImageURL } from '@common/helpers/defaults';
import Box from '@mui/material/Box';
import Approvepopup from './form/Approvepopup';
import GlobalModel from '@/components/Modal/GlobalModel';
import UserContainer from '@/components/Container/userContainer';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import Close from '@mui/icons-material/Close';
import FallbackImage from '@/components/FallBackImage';

const CovidPassport = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['CovidPassport'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [CovidList, setCovidList] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const [appStatus, setappStatus] = useState(false);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [statusPopup, setStatusPopup] = useState(0);
  const [popup, setPopup] = useState(false);
  const [downlaodButton, setDownlaodButton] = useState(false);
  const [popupData, setPopupData] = useState('');
  // get Status from navbar route path
  const Status = searchParams.get('Status');
  const serverErrorToast = useServerToast();

  useEffect(() => {
    setStatusPopup(Status ? parseInt(Status) : 0);
  }, [Status]);

  useEffect(() => {
    const refreshList = async () => {
      setLoading(true);
      try {
        const response: any = await getListQuery('/covid/passport-users/list', {
          org_id: user?.org_id,
          created_by: user?.id,
        });
        if (response?.data?.success === 1) {
          setCovidList(response?.data?.data);
          if (
            statusPopup === 1 &&
            response?.data?.data?.covid_passport_setting?.approval_status === 0
          ) {
            setappStatus(true);
          }
        } else {
          serverErrorToast(response?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    };

    refreshList();
  }, [statusPopup, user?.company?.code, user?.id]);

  return (
    <UserContainer pageTitle={'Covid Passport'} plugin={'Covid'}>
      <GlobalModel openModal={popup} toggle={() => setPopup(false)}>
        <Grid container justifyContent='space-between'>
          <Grid>
            <Typography variant='h6'>{t('Attachment')}</Typography>
          </Grid>
          <Grid container>
            <ActionButton
              icon={<DownloadSvg />}
              title='Download'
              mr='24px'
              onClick={() => setDownlaodButton(true)}
            />
            <Box>
              <ActionButton
                icon={<Close />}
                title='Close'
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
            bucketImaga={popupData}
            width={100}
            height={100}
            sx={{ height: 'auto', width: 'auto', maxWidth: '100%' }}
            downloadFile={downlaodButton}
            putDownlaod={() => setDownlaodButton(false)}
          />
        </Box>
      </GlobalModel>
      <CardStyled
        ModelTitle={
          <Grid
            container
            spacing={2}
            justifyContent={'space-between'}
            alignItems={'center'}
          >
            <Grid>
              {t(
                `Covid Passport_${user?.org_id}`,
                matchedTitlesMap['Covid Passport'] || 'Covid Passport'
              )}
            </Grid>
            <Grid>
              {(CovidList as any)?.upload_button_show === 1 && (
                <Grid size={{ xs: 12 }} textAlign='right'>
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    loading={loading}
                    text={t('Upload New Card')}
                    minwidth={66}
                    width={154}
                    height={42}
                    onClick={() => router.push('/covid-passport/form')}
                  />
                </Grid>
              )}
            </Grid>
          </Grid>
        }
      >
        {loading ? (
          <CustomTable rowCount={10} pagination={false}>
            <TableRowsLoader columnNum={6} rowsNum={_size([1, 2, 3])} />
          </CustomTable>
        ) : (
          <Box>
            <CustomTable
              col={[
                'Title',
                'Submitted Date',
                'Status',
                'Attachment',
                'Action',
              ]}
              rowCount={10}
              pagination={false}
            >
              {!CovidList.data ||
              _size(CovidList.data) === 0 ||
              CovidList?.data?.length === 0 ? (
                <TableRow>
                  <TableCell
                    component='th'
                    scope='row'
                    colSpan={6}
                    align='center'
                  >
                    {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
                  </TableCell>
                </TableRow>
              ) : loading ? (
                <TableRowsLoader
                  columnNum={6}
                  rowsNum={_size(CovidList) || 5}
                />
              ) : (
                _map((CovidList as any)?.data, (row) => (
                  <TableRow key={row?.id}>
                    <TableCell>{row?.title}</TableCell>
                    <TableCell>{row?.created}</TableCell>
                    <TableCell>
                      {row?.approval_status === 0 ? (
                        <ChipStyled label='Pending' />
                      ) : row?.approval_status === 1 ? (
                        <ChipStyled label='Approved' />
                      ) : (
                        <ChipStyled
                          label='Declined'
                          backgroundColor='#FFCDD2'
                          textColor='#D32F2F'
                        />
                      )}
                    </TableCell>

                    <TableCell align='center' width='8px'>
                      {/* // <Link
                        //   href={row?.attachment}
                        //   target='_blank'
                        //   className='cursor-pointer text-decoration-none'
                        // >
                        //   <ActionButton
                        //     icon={<DownloadSvg />}
                        //     title='Download'
                        //   />
                        // </Link> */}
                      <TableCell align='center' width='8px'>
                        {row?.attachment !== 'null' &&
                        row?.attachment !== ' ' &&
                        row?.attachment !== '' ? (
                          <ActionButton
                            icon={<AttachmentSvg />}
                            title={row?.createForm?.title}
                            mr='0'
                            onClick={() => {
                              setPopup(true), setPopupData(row?.attachment);
                              setDownlaodButton(false);
                            }}
                          />
                        ) : (
                          '-'
                        )}
                      </TableCell>
                    </TableCell>
                    <TableCell>
                      {row?.approval_status === 0 && (
                        <ActionButton
                          icon={<EditSvg />}
                          title={t('Edit')}
                          mr='0'
                          link={`/covid-passport/form?&id=${row?.id}`}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </CustomTable>
          </Box>
        )}
      </CardStyled>
      <GlobalModel
        width={550}
        openModal={appStatus}
        backgroundColor='transparent'
        boxShadow='none'
        toggle={() => {
          setappStatus(false);
          setStatusPopup(0);
          router.replace('/covid-passport');
        }}
      >
        <Approvepopup
          close={() => {
            setappStatus(false);
            setStatusPopup(0);

            router.replace('/covid-passport');
          }}
          userData={user}
          popupDetails={CovidList?.covid_passport_setting}
        />
      </GlobalModel>
    </UserContainer>
  );
};

export default CovidPassport;
