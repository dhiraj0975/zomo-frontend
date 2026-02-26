'use client';

import PageContainer from '@/components/Container/pageContainer';
import Grid from '@mui/material/Grid';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PDFSvg, UserAvatarSvg } from '@/images/module/communication';
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import {
  getEmailCampaignRequests,
  getEmailCampaignRequestsDetails,
} from '@/redux/actions/oragnizationActions/communication';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _size from 'lodash/size';

const ViewCampaign = () => {
  const { getOneQuery } = useApiQueries();

  const params = useParams<{ id: string[] }>();
  const campaignId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const hashId = params?.id?.[1] ? params.id[1] : NULL;

  const { t } = useTranslation();
  const serverErrorToast = useServerToast();

  const [scheduleList, setScheduleList] = useState<any>(EMPTY_ARRAY);
  const [selectedScheduleEmail, setSelectedScheduleEmail] = useState<any>(NULL);
  const [requestsDetails, setRequestsDetails] = useState<any>(NULL);

  const getRequestsDetails = async (detailsId: number) => {
    // setLoading(true);
    const res = await getEmailCampaignRequestsDetails(getOneQuery, {
      id: campaignId,
      hash: hashId,
      sid: detailsId,
    });
    if (res?.success === 1) {
      setRequestsDetails(res?.data);
    } else {
      serverErrorToast(res);
    }
    // setLoading(false);
  };

  const getCampaignRequests = async () => {
    const res = await getEmailCampaignRequests(getOneQuery, {
      id: campaignId,
      hash: hashId,
    });
    if (res?.success === 1) {
      const id =
        _size(res?.data?.schedulelist) > 0
          ? res?.data?.schedulelist[0]?.ID
          : NULL;
      if (id) {
        getRequestsDetails(id);
        setSelectedScheduleEmail(id);
      }
      setScheduleList(res?.data?.schedulelist);
    } else {
      serverErrorToast(res);
    }
  };

  useEffect(() => {
    if (campaignId && hashId) {
      getCampaignRequests();
    }
  }, []);

  const testMailUserData = requestsDetails?.RequestData?.test_mail_user_data
    ? JSON.parse(requestsDetails?.RequestData?.test_mail_user_data)
    : EMPTY_ARRAY;

  console.log('testMailUserData', testMailUserData);

  const attachmentsList = requestsDetails?.RequestData?.attachment
    ? JSON.parse(requestsDetails?.RequestData?.attachment)
    : EMPTY_ARRAY;

  return (
    <PageContainer
      moduleTitle='Communications'
      pageTitle='View Campaigns'
      plugin='Communication'
    >
      <Grid container spacing={'20px'}>
        <Grid size={{ xs: 12, sm: 12, md: 4 }}>
          <Stack
            bgcolor={'var(--body-background-color)'}
            padding={'30px'}
            height={'100%'}
          >
            {_map(scheduleList, (data) => (
              <Stack
                key={data.ID}
                width={'100%'}
                padding={'16px'}
                bgcolor={
                  selectedScheduleEmail === data.ID
                    ? 'var(--primary-button-back-opacity)'
                    : ''
                }
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                borderRadius={'8px'}
                onClick={() => {
                  getRequestsDetails(data.ID);
                  setSelectedScheduleEmail(data.ID);
                }}
              >
                <Typography
                  variant='caption'
                  fontWeight={selectedScheduleEmail === data.ID ? 500 : 400}
                  color={
                    selectedScheduleEmail === data.ID
                      ? 'var(--parimary-button-background-color)'
                      : 'var(--card-text-color)'
                  }
                >
                  {data?.['First Name'] && data?.['Last Name']
                    ? `${data['First Name']} ${data['Last Name']}`
                    : data.Email}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 8 }}>
          <Stack bgcolor={'var(--body-background-color)'} height={'100%'}>
            <Stack
              direction={'row'}
              padding={'24px 24px 24px 29px'}
              borderBottom={'1px solid #D4D4D4'}
              justifyContent={'space-between'}
            >
              <Typography variant='h2' fontWeight={500}>
                {requestsDetails?.RequestData?.subject}
              </Typography>
              <Chip
                label={requestsDetails?.RequestData?.status}
                sx={{
                  backgroundColor:
                    requestsDetails?.RequestData?.status === 'Completed'
                      ? 'var(--primary-button-background-color)'
                      : 'var(--error-text-color)',
                  color: 'var(--white-color)',
                  borderRadius: '3px',
                  fontSize: '16px',
                  fontWeight: 400,
                  height: 'auto',
                }}
              />
            </Stack>
            <Stack padding={'24px'} gap={'24px'}>
              <Stack direction={'row'} gap={'14px'} alignItems={'center'}>
                <UserAvatarSvg />
                <Stack>
                  <Typography
                    variant='body2'
                    fontWeight={500}
                    color={'var(--placeholder-text-color)'}
                  >
                    {t('Wellness Support Team')} :
                    <Typography component={'span'} fontWeight={500} ml={1}>
                      {/* {requestsDetails?.RequestData?.testemail} */}
                      support@preventioncloud.com
                    </Typography>
                  </Typography>
                  <Typography
                    variant='body2'
                    fontWeight={500}
                    color={'var(--placeholder-text-color)'}
                  >
                    {t('To')} :
                    <Typography component={'span'} fontWeight={500} ml={1}>
                      {requestsDetails?.detailsOfMail?.MailScheduler?.Email}
                    </Typography>
                  </Typography>
                </Stack>
              </Stack>
              <Stack
                gap={'12px'}
                padding={'24px'}
                bgcolor={'var(--card-background-color)'}
              >
                {_map(testMailUserData, (value) => (
                  <Typography variant='caption' fontWeight={500}>
                    {value}
                  </Typography>
                ))}
                <Stack
                  direction={'row'}
                  gap={{ xs: '10px', md: '14px' }}
                  flexWrap={'wrap'}
                >
                  {_map(attachmentsList, (attachment) => (
                    <Stack
                      direction={'row'}
                      boxShadow={'0px 4px 4px 0px #00000014'}
                      width={'225px'}
                      padding={'10px'}
                      alignItems={'center'}
                      gap={'12px'}
                      borderRadius={'6px'}
                      bgcolor={'var(--card-background-color)'}
                      sx={{
                        cursor: 'pointer',
                        '.download-icon': {
                          display: 'none',
                        },
                        '&:hover': {
                          '.download-icon': {
                            display: 'flex',
                          },
                        },
                      }}
                      position={'relative'}
                    >
                      <PDFSvg />
                      <Stack gap={'4px'}>
                        <Typography variant='caption' fontWeight={500}>
                          {attachment}
                        </Typography>
                        {/* <Typography
                          fontSize={'1.6rem'}
                          color={'var(--placeholder-text-color)'}
                        >
                          {attachment.size}
                        </Typography> */}
                      </Stack>
                      {/* <Stack
                        className='download-icon'
                        width={'100%'}
                        position={'absolute'}
                        right={0}
                        padding={'18px 16px'}
                        alignItems={'end'}
                        bgcolor={'#00000080'}
                        borderRadius={'6px'}
                      >
                        <CommunicationDownloadSvg fillColor='var(--primary-button-background-color)' />
                      </Stack> */}
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default WithRole(ViewCampaign, modulesAccess.communication);
