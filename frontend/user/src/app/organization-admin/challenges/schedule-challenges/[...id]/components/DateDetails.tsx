import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { getTimeFormat } from '@common/helpers/date';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { FormikProps } from 'formik';
import CheckCondition from '../../../components/CheckCondition';
import { CH_BIO_TYPE, CH_TYPE, EMPTY_FIELD } from '@common/constants/defaults';
import CardStyled from '@/components/Card';
import styled from '@emotion/styled';

const CustomCard = styled(CardStyled)`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const DateDetails = ({
  formik,
  challengeData,
}: {
  formik: FormikProps<any>;
  challengeData: any;
}) => {
  const { t } = useTranslation();
  return (
    <CustomCard
      IncardTitle={'Date Details'}
      backgroundColor='var(--theme-opacity-4)'
      mb={'0'}
    >
      <Grid container spacing={'16px'}>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardStyled mb={'0'}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              gap={{ xs: 2, md: 3 }}
            >
              <Stack>
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('Challenge Start Date')}
                </Typography>
                <Typography variant='body2' mt={1.5}>
                  {challengeData?.start_date || EMPTY_FIELD}
                </Typography>
              </Stack>
              <Stack>
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('Challenge End Date')}
                </Typography>
                <Typography variant='body2' mt={1.5}>
                  {challengeData?.end_date || EMPTY_FIELD}
                </Typography>
              </Stack>
            </Stack>
          </CardStyled>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardStyled mb={'0'}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              gap={{ xs: 2, md: 3 }}
            >
              <Stack>
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('Registration Start Date')}
                </Typography>
                <Typography variant='body2' mt={1.5}>
                  {challengeData?.reg_start_date || EMPTY_FIELD}
                </Typography>
              </Stack>
              <Stack>
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('Registration End Date')}
                </Typography>
                <Typography variant='body2' mt={1.5}>
                  {challengeData?.reg_end_date || EMPTY_FIELD}
                </Typography>
              </Stack>
            </Stack>
          </CardStyled>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardStyled height={'100%'} mb={'0'}>
            <Stack>
              <Typography color={'var(--placeholder-text-color)'}>
                {t('De-active Date and Time')}
              </Typography>
              <Typography variant='body2' mt={1.5}>
                {`${challengeData?.deactive_date || EMPTY_FIELD} ${
                  getTimeFormat(challengeData?.deactive_time) || EMPTY_FIELD
                }`}
              </Typography>
            </Stack>
          </CardStyled>
        </Grid>
        <CheckCondition
          challengeType={[CH_TYPE.B]}
          bioType={[
            CH_BIO_TYPE.WEIGHT_PROGRESS,
            CH_BIO_TYPE.WEIGHT_PROGRESS_WITHOUT_TEAM,
          ]}
          values={formik.values}
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <CardStyled height={'100%'} mb={'0'}>
              <Typography color={'var(--placeholder-text-color)'}>
                {t('First Weight Date')}
              </Typography>
              <Typography variant='body2' mt={1.5}>
                {challengeData?.rangestartdate || EMPTY_FIELD}
              </Typography>
            </CardStyled>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <CardStyled height={'100%'} mb={'0'}>
              <Typography color={'var(--placeholder-text-color)'}>
                {t('Second Weight Date')}
              </Typography>
              <Typography variant='body2' mt={1.5}>
                {challengeData?.s_rangestartdate || EMPTY_FIELD}
              </Typography>
            </CardStyled>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <CardStyled height={'100%'} mb={'0'}>
              <Typography color={'var(--placeholder-text-color)'}>
                {t('Backdating Frequency')}
              </Typography>
              <Typography variant='body2' mt={1.5}>
                {challengeData?.backdating_frequency || EMPTY_FIELD}
              </Typography>
            </CardStyled>
          </Grid>
        </CheckCondition>
      </Grid>
    </CustomCard>
  );
};

export default DateDetails;
