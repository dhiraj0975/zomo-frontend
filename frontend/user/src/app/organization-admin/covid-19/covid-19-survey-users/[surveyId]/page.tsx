'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { getOneCovidSurveyUsers } from '@/redux/actions/oragnizationActions/covid';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import ViewModal from '../components/ViewModal';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ViewSureyAnswers = () => {
  const { getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [viewData, setViewData] = useState<any>();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { surveyId } = useParams<any>();

  const [certificateModal, setCertificateModal] = useState(false);
  const [certificateData, setCertificateData] = useState<any>();

  const getSingleSurveyAnswers = async (id: any) => {
    setLoading(true);
    const res = await getOneCovidSurveyUsers(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setViewData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (surveyId) {
      getSingleSurveyAnswers(surveyId);
    }
  }, [surveyId]);

  return (
    <Fragment>
      {certificateModal && (
        <ViewModal
          open={certificateModal}
          close={() => setCertificateModal(false)}
          data={certificateData}
        />
      )}
      <PageContainer
        moduleTitle='COVID-19'
        pageTitle={`${viewData?.user?.name} Answers`}
        plugin='Covid'
      >
        {viewData?.are_you_vaccinated ? (
          <Fragment>
            <Stack direction={'column'} gap={'13px'}>
              <Typography color={'var(--placeholder-text-color)'}>
                {t('Are you Vaccinated?')}
              </Typography>
              <Typography variant='body2'>
                {viewData?.are_you_vaccinated === 1
                  ? t('Yes')
                  : viewData?.are_you_vaccinated === 2
                  ? t('No')
                  : viewData?.are_you_vaccinated === 3
                  ? t('Decline to Answer')
                  : EMPTY_FIELD}
              </Typography>
            </Stack>
            {viewData?.are_you_vaccinated === 2 && (
              <Fragment>
                <Stack direction={'column'} gap={'13px'}>
                  <Typography color={'var(--placeholder-text-color)'}>
                    {t('Have you tested positive for COVID-19?')}
                  </Typography>
                  <Typography variant='body2'>
                    {viewData?.tested_positive_covid === 1 ? t('Yes') : t('No')}
                  </Typography>
                </Stack>
                <Stack direction={'column'} gap={'13px'}>
                  <Typography color={'var(--placeholder-text-color)'}>
                    {t('Last Report Date')}
                  </Typography>
                  <Typography variant='body2'>
                    {viewData?.lastreportdate || EMPTY_FIELD}
                  </Typography>
                </Stack>
              </Fragment>
            )}
          </Fragment>
        ) : (
          EMPTY_STRING
        )}
        {viewData?.VacType?.title ? (
          <Stack direction={'column'} gap={'13px'}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('Vaccination Type?')}
            </Typography>
            <Typography variant='body2'>
              {viewData?.VacType?.title || EMPTY_FIELD}
            </Typography>
          </Stack>
        ) : (
          EMPTY_STRING
        )}
        {viewData?.lastvaccinationdate ? (
          <Stack direction={'column'} gap={'13px'}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('Last Vaccination Date')}
            </Typography>
            <Typography variant='body2'>
              {viewData?.lastvaccinationdate || EMPTY_FIELD}
            </Typography>
          </Stack>
        ) : (
          EMPTY_STRING
        )}
        {viewData?.are_you_vaccinated === 1 && viewData?.vecctionationrecord ? (
          <Button
            type={BUTTON_TYPE.BUTTON}
            text='View Certificate'
            minwidth={'fit-content'}
            onClick={() => {
              setCertificateModal(true);
              setCertificateData({
                ...viewData,
                title: viewData?.user?.name,
                certificate: viewData?.vecctionationrecord,
              });
            }}
          />
        ) : viewData?.are_you_vaccinated === 2 &&
          viewData?.testpositivecertificate ? (
          <Button
            type={BUTTON_TYPE.BUTTON}
            text='View Test Result'
            minwidth={'fit-content'}
            onClick={() => {
              setCertificateModal(true);
              setCertificateData({
                ...viewData,
                title: viewData?.user?.name,
                certificate: viewData?.vecctionationrecord,
              });
            }}
          />
        ) : (
          NULL
        )}
        {_map(viewData?.user_question_answers, (item: any, index: number) => (
          <Stack direction={'column'} gap={'13px'} key={item?.id}>
            <Typography
              color={
                item.q_id && !item.question
                  ? 'var(--error-text-color)'
                  : 'var(--placeholder-text-color)'
              }
            >
              {item?.question?.title
                ? item?.question?.title
                : item.q_id && !item.question
                ? '(Question Deleted)'
                : EMPTY_FIELD}
            </Typography>
            <Typography
              variant='body2'
              color={
                item.q_id && !item.question
                  ? 'var(--error-text-color)'
                  : 'var(--card-text-color)'
              }
            >
              {item?.title || EMPTY_FIELD}
            </Typography>
          </Stack>
        ))}
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(ORG_ROUTE.COVID_19_SURVEY_USERS);
          }}
        />
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ViewSureyAnswers, modulesAccess.covid);
