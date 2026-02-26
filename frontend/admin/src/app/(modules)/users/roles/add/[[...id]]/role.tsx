// Libraries
import Box from '@mui/material/Box';

// Common Components
import Input from '@/components/Input';

const Role = ({ formik }: any) => {
  return (
    <Box>
      <Input
        formik={formik}
        type='text'
        name='title'
        label='Title'
        marginBottom={15}
        required
      />
      <Input
        formik={formik}
        type='text'
        name='alias'
        label='Alias'
        marginBottom={15}
        required
      />
      <Input
        formik={formik}
        type='textarea'
        name='description'
        label='Description'
        maxRows={5}
        height={150}
        multiline
        required
      />
    </Box>
  );
};

export default Role;
