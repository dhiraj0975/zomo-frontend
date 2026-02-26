import { useTranslation } from '@/contexts/LangContext';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { Fragment } from 'react';

interface LagendDesginProps {
  title?: any;
  range?: any;
  range1?: any;
  range2?: any;
  range3?: any;
  range4?: any;
  color?: any;
  main?: any;
}
const CustomBox = styled(Box)`
  height: 100%;
  padding: 24px 18px;
  border-radius: 12px;
  box-shadow: 0px 0px 4px 1px #00000014;
  background-color: var(--module-card-back-color);
`;

export const LagendDesgin: React.FC<LagendDesginProps> = ({
  title = '',
  range,
  color,
}) => {
  const { t } = useTranslation();
  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Stack
        direction={'row'}
        justifyContent={'space-between'}
        alignItems={'center'}
      >
        <Typography fontWeight={500}>{t(title)}</Typography>
        <Typography
          fontWeight={500}
          color='var(--login-label-color)'
          textAlign='right'
        >
          {range}
        </Typography>
      </Stack>
    </CustomBox>
  );
};
export const LagendHeightDesgin: React.FC<LagendDesginProps> = ({
  title,
  range1,
  range2,
  range3,
  range4,
  color,
  main,
}) => {
  const { t } = useTranslation();
  const metrics = ['Total', 'HDL', 'LDL', 'Triglycerides'];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography
        variant='body2'
        fontWeight={500}
        mb={2}
        textTransform='uppercase'
      >
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {metric == 'Total'
                ? range1
                : metric == 'HDL'
                ? range2
                : metric == 'LDL'
                ? range3
                : range4}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};

export const LagendBloodGlucosenDesgin: React.FC<LagendDesginProps> = ({
  title,
  range1,
  range2,
  color,
  main = '',
}) => {
  const { t } = useTranslation();
  const metrics = ['Fasting', 'Random'];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography variant='body2' fontWeight={500} mb={2}>
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {metric == 'Fasting' ? range1 : range2}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
export const LagendHypertensionDesgin: React.FC<LagendDesginProps> = ({
  title,
  range1,
  range2,
  color,
  main,
}) => {
  const { t } = useTranslation();
  const metrics = ['Systolic', 'Diastolic'];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography variant='body2' fontWeight={500} mb={2}>
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {metric == 'Systolic' ? range1 : range2}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
export const LagendModrateDesgin: React.FC<LagendDesginProps> = ({
  title,
  range,
  color,
  main = '',
}) => {
  const { t } = useTranslation();
  const metrics = [
    { label: 'Total', value: '200 - 239' },
    { label: 'HDL', value: '40 - 59' },
    { label: 'LDL', value: '130 - 159' },
    { label: 'Triglycerides', value: '150 - 199' },
  ];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography
        variant='body2'
        fontWeight={500}
        mb={2}
        textTransform='uppercase'
      >
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric.label}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric.label)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {metric.value}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
export const LagendLowDesgin: React.FC<LagendDesginProps> = ({
  title,
  range,
  color,
  main = '',
}) => {
  const { t } = useTranslation();

  const metrics = ['Total', 'HDL', 'LDL', 'Triglycerides'];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography variant='body2' fontWeight={500} mb={2}>
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {range}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
export const BGDIABETICDesgin: React.FC<LagendDesginProps> = ({
  title,
  range,
  color,
  main = '',
}) => {
  const { t } = useTranslation();
  const metrics = ['Fasting', 'Random'];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography variant='body2' fontWeight={500} mb={2}>
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {range}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
export const BGPREDIABETICDesgin: React.FC<LagendDesginProps> = ({
  title,
  range,
  color,
  main = '',
}) => {
  const { t } = useTranslation();

  const metrics = [
    { label: 'Fasting', value: '200 - 239' },
    { label: 'Random', value: '40 - 59' },
  ];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography variant='body2' fontWeight={500} mb={2}>
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric.label}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric.label)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {metric?.value}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
export const BGNORMALDesgin: React.FC<LagendDesginProps> = ({
  title,
  range,
  color,
  main = '',
}) => {
  const { t } = useTranslation();
  const metrics = ['Fasting', 'Random'];

  return (
    <CustomBox sx={{ borderBottom: `5px solid ${color}` }}>
      <Typography variant='body2' fontWeight={500} mb={2}>
        {t(main)}
      </Typography>
      {_map(metrics, (metric) => (
        <Grid container marginTop={1} key={metric}>
          <Grid size={{ xs: 6 }}>
            <Typography fontWeight={500}>{t(metric)}</Typography>
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Typography
              fontWeight={500}
              color='var(--login-label-color)'
              textAlign='right'
            >
              {range}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </CustomBox>
  );
};
const LegendAllTab = ({ TabName }: { TabName: string }) => {
  const { t } = useTranslation();
  return (
    <div>
      {TabName === 'weight' ? (
        <Fragment>
          <Grid container spacing={3} marginTop={3}>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 2.4 }}>
              <LagendDesgin
                range='<17.5'
                title='Very Underweight'
                color='#D9214E'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 2.4 }}>
              <LagendDesgin
                range='17.5 - 18.4'
                title='Underweight'
                color='#F04F47'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 2.4 }}>
              <LagendDesgin
                range='18.5 - 24.9'
                title='Normal'
                color='#11C15B'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 2.4 }}>
              <LagendDesgin
                range='25 - 29.9'
                title='Overweight'
                color='#F04F47'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 2.4 }}>
              <LagendDesgin range='> 29.9' title='Obese' color='#D9214E' />
            </Grid>
          </Grid>
        </Fragment>
      ) : TabName === 'blood_pressure' ? (
        <Fragment>
          <Grid container spacing={3} marginTop={3}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <LagendHypertensionDesgin
                main='Stage II Hypertension'
                range1='> 159'
                range2='>99'
                color='#D9214E'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <LagendHypertensionDesgin
                main='Stage I Hypertension'
                range1='140-159'
                range2='90-99'
                color='#F04F47'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <LagendHypertensionDesgin
                main='Prehypertension'
                range1='120-139'
                range2='80-89'
                color='#FCB040'
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <LagendHypertensionDesgin
                main='Optimal'
                range1='<120'
                range2='<80'
                color='#11C15B'
              />
            </Grid>
          </Grid>
        </Fragment>
      ) : TabName === 'cholesterol' ? (
        <Fragment>
          <Grid container spacing={3} marginTop={3}>
            <Grid size={{ xs: 12, md: 4 }}>
              <LagendHeightDesgin
                main='High'
                range1='> 239'
                range2='< 40'
                range3='> 159'
                range4='200 - 499'
                color='#D9214E'
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <LagendModrateDesgin main='Moderate' color='#F49820' />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <LagendHeightDesgin
                main='Low'
                range1='<200'
                range2='> 59'
                range3='< 130'
                range4='< 150'
                color='#11C15B'
              />
            </Grid>
          </Grid>
        </Fragment>
      ) : TabName === 'blood_glucose' ? (
        <Fragment>
          <Grid container spacing={3} marginTop={3}>
            <Grid size={{ xs: 12, md: 3 }}>
              <LagendBloodGlucosenDesgin
                main='Diabetic'
                range1='> 125'
                range2='> 199'
                color='#D9214E'
              />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <LagendBloodGlucosenDesgin
                main='Pre-Diabetic'
                color='#F49820'
                range1='100 - 125'
                range2='140 - 199'
              />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <LagendBloodGlucosenDesgin
                main='Normal'
                color='#11C15B'
                range1='70 - 99'
                range2='80 - 139'
              />
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <LagendBloodGlucosenDesgin
                main='Low Blood Sugar'
                color='#F04F47'
                range1='< 70'
                range2='< 80'
              />
            </Grid>
          </Grid>
        </Fragment>
      ) : (
        ''
      )}
    </div>
  );
};

export default LegendAllTab;
