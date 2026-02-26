import ModalStyled from '@/components/Modal';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';
import { getOneAdditionalQuestionnaireUser } from '@/redux/actions/oragnizationActions/programs';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { NULL } from '@common/constants/defaults';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import { useApiQueries } from '@/api';

const ViewModal = ({ open, close, viewData }: any) => {
  const { getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(NULL);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    setDefaultValues();
  }, [open, viewData]);

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await getOneAdditionalQuestionnaireUser(getOneQuery, {
      id: viewData?.id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={viewData?.user?.full_name}
    >
      {loading ? (
        <ZomoLoadingScreen />
      ) : (
        <Fragment>
          <Stack direction={'column'} gap={1} mt={2}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('I am a current San Mateo County or Courts employee')}?
            </Typography>
            <Typography variant='body2'>
              {data?.medical_status_one === 1 ? t('Yes') : t('No')}
            </Typography>
          </Stack>
          <Stack direction={'column'} gap={1} mt={2}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('I am enrolled in a San Mateo County medical plan')}?
            </Typography>
            <Typography variant='body2'>
              {data?.medical_status_two === 1 ? t('Yes') : t('No')}
            </Typography>
          </Stack>
          <Stack direction={'column'} gap={1} mt={2}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t(
                'I am a dependent covered under another San Mateo County or Courts employees medical plan'
              )}
              ?
            </Typography>
            <Typography variant='body2'>
              {data?.participation_wp === 1 ? t('Yes') : t('No')}
            </Typography>
          </Stack>
          <Stack direction={'column'} gap={1} mt={2}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t(
                'No, = Did not complete 3 Different Wellness Elective Activities'
              )}
            </Typography>
            <Typography variant='body2'>
              {data?.participation_wp_data === 1 ? t('Yes') : t('No')}
            </Typography>
          </Stack>
          <Stack direction={'column'} gap={1} mt={2}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t(
                '1=Waived San Mateo County medical insurance and/or not enrolled in San Mateo County medical plan'
              )}
            </Typography>
            <Typography variant='body2'>
              {data?.wellness_score_one === 1 ? t('Yes') : t('No')}
            </Typography>
          </Stack>
          <Stack direction={'column'} gap={1} mt={2}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('0= Did not complete Online Health Assessment')}
            </Typography>
            <Typography variant='body2'>
              {data?.wellness_score_two === 1 ? t('Yes') : t('No')}
            </Typography>
          </Stack>
        </Fragment>
      )}
      <Button
        className='outline-primary'
        text='Close'
        mt={24}
        onClick={() => {
          close();
        }}
      />
    </ModalStyled>
  );
};

export default ViewModal;
