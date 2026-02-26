// Libraries
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';

const CommonSSO = ({ formik }: any) => {
  return (
    <Grid container columnSpacing={2.5}>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='clientID'
          label='Client ID'
          marginBottom={15}
          required
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='clientPassword'
          label='Client Password'
          marginBottom={15}
          required
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='resourceURL'
          label='Resource URL'
          marginBottom={15}
          required
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='redirectURL'
          label='Redirect URL'
          marginBottom={15}
          required
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='domainName'
          label='Domain Name'
          marginBottom={15}
          required
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='apiVersion'
          label='API Version'
          marginBottom={15}
          required
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='authUrl'
          label='Auth URL'
          required
        />
      </Grid>
    </Grid>
  );
};

export default CommonSSO;
