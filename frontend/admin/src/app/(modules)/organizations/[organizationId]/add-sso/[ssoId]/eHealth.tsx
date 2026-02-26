// Libraries
import Grid from '@mui/material/Grid';

// Common Components
import File from '@/components/Input/file';
import Input from '@/components/Input';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';

const chooseOnList = [
  { name: 'SAML', value: 1 },
  { name: 'Open ID', value: 2 },
];

const EHealthSSO = ({ formik }: any) => {
  return (
    <Grid container columnSpacing={2.5}>
      <Grid size={{ xs: 12, sm: 12, md: 12 }}>
        <RadioGroupButtons
          label='Choose one:'
          list={chooseOnList}
          checked={formik?.values?.chooseOn}
          onClick={(value: any) => formik.setFieldValue('chooseOn', value)}
          marginBottom={2}
        />
      </Grid>
      {formik?.values?.chooseOn?.value === 2 && (
        <Grid size={{ xs: 12, sm: 12, md: 12 }}>
          <File
            formik={formik}
            name='IDPMetadata'
            label='IDP metadata'
            acceptFile={['.xml']}
            fileSize={10}
            marginBottom={15}
            required
          />
        </Grid>
      )}
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='bpassMain'
          label='Bpass Main'
          marginBottom={15}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='sKey'
          label='S Key'
          marginBottom={15}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='corporateID'
          label='Corporate ID'
          marginBottom={15}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='appState'
          label='App State'
          marginBottom={15}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='screeningType'
          label='Screening Type'
          marginBottom={15}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
        <Input
          formik={formik}
          type='text'
          name='secretCallKey'
          label='Secret Call Key'
          marginBottom={15}
        />
      </Grid>
    </Grid>
  );
};

export default EHealthSSO;
