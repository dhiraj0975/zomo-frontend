import { FormikProps } from 'formik';
import { Fragment } from 'react';
import ColorPicker from '@/components/ColorPicker';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';

const ThemeSetting = ({
  formik,
  loading,
}: {
  formik: FormikProps<any>;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  return (
    <Fragment>
      <Box display={'flex'} flexDirection={'column'} gap={'24px'}>
        <Typography variant='body2' fontWeight={500}>
          {`"${t(
            'This is recommended setting to get the best visually appealing platform'
          )}."`}
        </Typography>
        <ColorPicker
          formik={formik}
          placeholder='Enter Theme Color (#00000)'
          label='Theme Color'
          name={`theme_color`}
          required
        />
        <FormControl sx={{ flexDirection: 'row', gap: '10px' }}>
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
    </Fragment>
  );
};

export default ThemeSetting;
