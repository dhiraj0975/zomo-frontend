import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import { FormikProps } from 'formik';
import ColorPicker from '@/components/ColorPicker';
import Button from '@/components/Button';
import { Fragment } from 'react';
import { BUTTON_TYPE } from '@common/constants/defaults';
import CardStyled from '@/components/Card';
import CircularChart from '@/components/CircularChart';
import { useTranslation } from '@/contexts/LangContext';

const HraAndBioThemeSettings = ({
  formik,
  loading,
}: {
  formik: FormikProps<any>;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  return (
    <Fragment>
      <Grid size={{ xs: 6 }}>
        <Box
          display={'flex'}
          flexDirection={'column'}
          gap={{
            xs: 2,
            md: 3,
          }}
        >
          <Typography variant='body2' fontWeight={500}>
            {`"${t(
              'This is recommended setting to get visually appealing HRA as per your choice'
            )}"`}
          </Typography>
          <ColorPicker
            formik={formik}
            label='Color For Low'
            placeholder='Enter Color For Low (#6CA540)'
            name={`progress_hra_low_color`}
            required
          />
          <ColorPicker
            formik={formik}
            label='Color For Mod'
            placeholder='Enter Color For Mod (#FFB848)'
            name={`progress_hra_mod_color`}
            required
          />
          <ColorPicker
            formik={formik}
            label='Color For High'
            placeholder='Enter Color For High (#E34D43)'
            name={`progress_hra_high_color`}
            required
          />
          <ColorPicker
            formik={formik}
            label='Color For Very High'
            placeholder='Enter Color For Very High (#E02222)'
            name={`progress_hra_very_high_color`}
            required
          />
          <ColorPicker
            formik={formik}
            label='Color For Extreme High'
            placeholder='Enter Color For Extreme High (#E02222)'
            name={`progress_very_high_color`}
            required
          />
          <FormControl sx={{ flexDirection: 'row', gap: 1.25 }}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              onClick={formik.handleSubmit}
              loading={loading}
              formik={formik}
              effect='progress'
              text='Apply'
              width={119}
            />
            <Button
              className='outline-primary'
              text='Clear'
              onClick={() => {
                formik.resetForm();
              }}
            />
          </FormControl>
        </Box>
      </Grid>
      <Grid size={{ xs: 6 }}>
        <CardStyled>
          <Box
            maxWidth={'503px'}
            display={'flex'}
            flexDirection={'column'}
            gap={'24px'}
          >
            <Typography variant={'h2'} fontWeight={500}>
              {t('Preview')}
            </Typography>

            {/* progress low */}
            <Box display={'flex'} flexDirection={'column'} gap={1.5}>
              <Typography variant='body2' fontWeight={500}>
                {t('Progress Color Low')} :
              </Typography>

              <CircularChart
                value={10}
                strokeDasharray={`${10}, 100`}
                strokeColor={
                  formik.values.progress_hra_low_color || 'var(--theme-color)'
                }
                width='95px'
                height='95px'
                margin='0'
              />
            </Box>

            {/* progress mod */}
            <Box display={'flex'} flexDirection={'column'} gap={1.5}>
              <Typography variant='body2' fontWeight={500}>
                {t('Progress Color Mod')} :
              </Typography>

              <CircularChart
                value={50}
                strokeDasharray={`${50}, 100`}
                strokeColor={
                  formik.values.progress_hra_mod_color || 'var(--theme-color)'
                }
                width='95px'
                height='95px'
                margin='0'
              />
            </Box>

            {/* progress high*/}
            <Box display={'flex'} flexDirection={'column'} gap={1.5}>
              <Typography variant='body2' fontWeight={500}>
                {t('Progress Color High')} :
              </Typography>

              <CircularChart
                value={75}
                strokeDasharray={`${75}, 100`}
                strokeColor={
                  formik.values.progress_hra_high_color || 'var(--theme-color)'
                }
                width='95px'
                height='95px'
                margin='0'
              />
            </Box>

            {/* progress high*/}
            <Box display={'flex'} flexDirection={'column'} gap={1.5}>
              <Typography variant='body2' fontWeight={500}>
                {t('Progress Color Very High')} :
              </Typography>

              <CircularChart
                value={90}
                strokeDasharray={`${90}, 100`}
                strokeColor={
                  formik.values.progress_hra_very_high_color ||
                  'var(--theme-color)'
                }
                width='95px'
                height='95px'
                margin='0'
              />
            </Box>

            {/* progress high*/}
            <Box display={'flex'} flexDirection={'column'} gap={1.5}>
              <Typography variant='body2' fontWeight={500}>
                {t('Progress Color Extreme High')} :
              </Typography>

              <CircularChart
                value={90}
                strokeDasharray={`${90}, 100`}
                strokeColor={
                  formik.values.progress_very_high_color || 'var(--theme-color)'
                }
                width='95px'
                height='95px'
                margin='0'
              />
            </Box>
          </Box>
        </CardStyled>
      </Grid>
    </Fragment>
  );
};

export default HraAndBioThemeSettings;
