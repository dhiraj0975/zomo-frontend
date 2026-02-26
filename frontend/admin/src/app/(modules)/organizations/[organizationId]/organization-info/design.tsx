// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Common Components
import Input from '@/components/Input';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';

// Utils
import { SUPPORTED_IMAGE_EXTENSIONS, NULL } from '@common/constants/defaults';

const Design = ({ formik }: any) => {
  const [organizationLogoLoading, setOrganizationLogoLoading] = useState(true);
  const [
    organizationDarkThemeLogoLoading,
    setOrganizationDarkThemeLogoLoading,
  ] = useState(true);
  const [
    organizationBrandingGuidelinesFileLoading,
    setOrganizationBrandingGuidelinesFileLoading,
  ] = useState(true);

  return (
    <Box>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <File
            formik={formik}
            name='organizationLogo'
            label='Organization Logo'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            message='(Type : JPG, PNG, or JPEG only)'
            marginBottom={15}
          />
          <UploadedFileView
            show={
              formik?.values?.organizationLogo?.fileView ||
              formik?.values?.organizationLogo?.uploadedFileView
            }
            src={
              formik?.values?.organizationLogo?.fileView ||
              formik?.values?.organizationLogo?.uploadedFileView
            }
            alt='Company Logo (For Light Theme)'
            loading={organizationLogoLoading}
            setLoading={setOrganizationLogoLoading}
            onClick={() => formik.setFieldValue('organizationLogo', NULL)}
            marginBottom={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <File
            formik={formik}
            name='organizationDarkThemeLogo'
            label='Dark Theme Logo (Only If This Org Is Using Dark Theme)'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            message='(Type : JPG, PNG, or JPEG only)'
            marginBottom={15}
          />
          <UploadedFileView
            show={
              formik?.values?.organizationDarkThemeLogo?.fileView ||
              formik?.values?.organizationDarkThemeLogo?.uploadedFileView
            }
            src={
              formik?.values?.organizationDarkThemeLogo?.fileView ||
              formik?.values?.organizationDarkThemeLogo?.uploadedFileView
            }
            alt='Company Logo (For Dark Theme)'
            loading={organizationDarkThemeLogoLoading}
            setLoading={setOrganizationDarkThemeLogoLoading}
            onClick={() =>
              formik.setFieldValue('organizationDarkThemeLogo', NULL)
            }
            marginBottom={15}
          />
        </Grid>
      </Grid>
      <File
        formik={formik}
        name='organizationBrandingGuidelinesFile'
        label='Organization Branding Guidelines'
        acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
        message='(Type : JPG, PNG, or JPEG only)'
        marginBottom={15}
      />
      <UploadedFileView
        show={
          formik?.values?.organizationBrandingGuidelinesFile?.fileView ||
          formik?.values?.organizationBrandingGuidelinesFile?.uploadedFileView
        }
        src={
          formik?.values?.organizationBrandingGuidelinesFile?.fileView ||
          formik?.values?.organizationBrandingGuidelinesFile?.uploadedFileView
        }
        alt='Organization Branding Guidelines'
        loading={organizationBrandingGuidelinesFileLoading}
        setLoading={setOrganizationBrandingGuidelinesFileLoading}
        onClick={() =>
          formik.setFieldValue('organizationBrandingGuidelinesFile', NULL)
        }
        marginBottom={15}
      />
      <Box className='flex-justify-align' marginBottom={2}>
        <Typography
          className='display-inline-flex'
          color='var(--color-common-text)'
          textAlign='center'
        >
          OR
        </Typography>
      </Box>
      <Input
        formik={formik}
        type='text'
        name='organizationBrandingGuidelines'
        label='Organization Branding Guidelines'
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='notesForDesignTeam'
        label='Notes For Design Team'
        marginBottom={15}
      />
    </Box>
  );
};

export default Design;
