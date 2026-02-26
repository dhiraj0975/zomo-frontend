// Libraries
import Box from '@mui/material/Box';
import _every from 'lodash/every';

// Common Components
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

// Utils
import { addHttpURL } from '@common/helpers/defaults';

const SSO = ({ formik }: any) => {
  const checkSSO = () => {
    let allChecked = _every(
      formik?.values?.sso,
      (item: any) => item.isCheck === 1
    );
    return !allChecked;
  };

  return (
    <Box>
      <CheckBoxGroupButtons
        list={formik?.values?.sso}
        onClick={(newList: any) => formik.setFieldValue('sso', newList)}
        marginBottom={2}
      />
      {checkSSO() && (
        <Box>
          <TextFormatter
            formik={formik}
            name='dynamicText'
            label='Dynamic Text'
            marginBottom={2}
            required
          />
          <Input
            formik={formik}
            type='textarea'
            name='dynamicLink'
            label='Dynamic Link'
            onBlur={() =>
              formik.setFieldValue(
                'dynamicLink',
                addHttpURL(formik?.values?.dynamicLink)
              )
            }
            required
          />
        </Box>
      )}
    </Box>
  );
};

export default SSO;
