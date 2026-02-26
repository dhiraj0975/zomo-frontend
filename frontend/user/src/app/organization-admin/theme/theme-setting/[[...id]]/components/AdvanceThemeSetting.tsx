import { FormikProps } from 'formik';
import { Fragment } from 'react';
import ColorPicker from '@/components/ColorPicker';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';

const AdvanceThemeSetting = ({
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
            'This is recommended setting to get visually appealing platform as per your choice'
          )}."`}
        </Typography>
        <ColorPicker
          formik={formik}
          placeholder='Enter Primary Color (#00000)'
          label='Primary Color'
          name={`theme_color`}
          required
        />
        <ColorPicker
          formik={formik}
          label='Progress Bar Color'
          placeholder='Enter Progress Bar Color (#00000)'
          name={`progress_color`}
          required
        />
        <ColorPicker
          formik={formik}
          label='Link Color'
          placeholder='Enter Link Color (#00000)'
          name={`link_color`}
          required
        />
        <ColorPicker
          formik={formik}
          label='Button Color'
          placeholder='Enter Button Color (#00000)'
          name={`button_color`}
          required
        />
        <ColorPicker
          formik={formik}
          label='Heading Color'
          placeholder='Enter Heading Color (#00000)'
          name={`header_color`}
          required
        />
        <ColorPicker
          formik={formik}
          label='Icon Color'
          placeholder='Enter Icon Color (#00000)'
          name={`icons_color`}
          required
        />
        <ColorPicker
          formik={formik}
          label='Table Color'
          placeholder='Enter Table Color (#00000)'
          name={`table_color`}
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

export default AdvanceThemeSetting;
