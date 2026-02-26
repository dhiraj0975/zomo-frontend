'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import clsx from 'clsx';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import File from '@/components/Input/file';
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import { StatusSectionStyled } from '@/styles/common';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { importWeightLossData } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { downloadCSVFile } from '@common/helpers/document';

// Redux
import { useDispatch } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const ImportWeightLossData = () => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Challenges', importWeightLossData);

  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const organizationId = parseInt(
    searchParams.get('organizationId') ?? EMPTY_STRING
  );

  const [buttonLoading, setButtonLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState<any>(false);
  const [downloadTemplateLoading, setDownloadTemplateLoading] = useState(false);
  const [organizationsList, setOrganizationsList] = useState(EMPTY_ARRAY);
  const [defaultOrganization, setDefaultOrganization] = useState<any>(NULL);
  const [selectedOrganization, setSelectedOrganization] = useState<any>(NULL);
  const [initialValues] = useState<any>({
    usersFile: NULL,
    emailNotification: false,
  });

  const getOrganizationsList = async (organizationId?: string | any) => {
    setListingLoading('organizations');
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.importWeightLossData?.organizations
      );
      if (response?.data?.success) {
        setOrganizationsList(response?.data?.data);
        if (organizationId) {
          setDefaultOrganization(
            _find(
              response?.data?.data,
              (org: any) => org?.id === parseInt(organizationId)
            )
          );
        }
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const downloadTemplate = async () => {
    setDownloadTemplateLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.importWeightLossData?.downloadTemplate,
        {
          org_id: selectedOrganization,
        }
      );
      if (response?.data?.success) {
        downloadCSVFile(
          response?.data?.data?.excel_data,
          response?.data?.data?.sheet_name
        );
        return setDownloadTemplateLoading(false);
      }
      setDownloadTemplateLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setDownloadTemplateLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (organizationId) {
      setSelectedOrganization(organizationId);
      getOrganizationsList(organizationId);
    }
  }, []);

  useEffect(() => {
    dispatch(
      setTableFilter({ importWeightLossData: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

  const validationSchema = Yup.object().shape({
    usersFile: Yup.object().required('File is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      data.append('org_id', selectedOrganization);
      data.append('file', values?.usersFile?.file);
      data.append('mail_status', values?.emailNotification ? 1 : 0);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.challenges?.importWeightLossData?.weightPointUpload,
          data
        );
        if (response?.data?.success) {
          successToast(response?.data?.message);
          return router.push(
            `/challenges/import-weight-loss-data/mapping/${selectedOrganization}/${response?.data?.data?.id}?type=mapping_data`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Meta title='Import Weight Loss Data' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Import Weight Loss Data</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Filter'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            onClick={() => {
              setSelectedOrganization(defaultOrganization?.id);
              router.push(
                `/challenges/import-weight-loss-data?organizationId=${defaultOrganization?.id}`
              );
            }}
            width={75}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Clear'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() => {
              formik.resetForm();
              setDefaultOrganization(NULL);
              setSelectedOrganization(NULL);
              router.push('/challenges/import-weight-loss-data');
            }}
            width={75}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <SelectBox
          list={organizationsList}
          label='Organization'
          value={defaultOrganization}
          placeHolder='-Select Organization-'
          onDropdownOpen={() => getOrganizationsList()}
          optionKey='company_name'
          loading={listingLoading === 'organizations'}
          onChange={(value: any) => setDefaultOrganization(value)}
          marginBottom={15}
        />
      </Box>
      {selectedOrganization && (
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Typography marginTop={2} marginBottom={2}>
              Upload a weight for users.
            </Typography>
            <Typography marginBottom={2}>
              To do this now Download a weight Census Spreadsheet template.{' '}
              <Typography
                variant='caption'
                className={clsx(
                  'cursor-pointer',
                  downloadTemplateLoading && 'loading-text'
                )}
                color='var(--color-button-background-alt)'
                onClick={() => !downloadTemplateLoading && downloadTemplate()}
              >
                {downloadTemplateLoading
                  ? 'Downloading Template'
                  : 'Download a Census Spreadsheet Sample.'}
              </Typography>{' '}
              In the sample, the column headers in red text are required fields.
            </Typography>
            <Typography marginBottom={3.75}>
              If you experience any issues during the upload of the spreadsheet,
              please refer to the{' '}
              <Typography
                variant='caption'
                className='cursor-pointer'
                color='var(--color-button-background-alt)'
                onClick={() =>
                  router.push('/challenges/import-weight-loss-data/error-code')
                }
              >
                Error Reporting Manager
              </Typography>{' '}
              for a list of possible reasons
            </Typography>
            <File
              formik={formik}
              name='usersFile'
              label='Upload Weight'
              acceptFile={['.csv', '.xlsx']}
              fileSize={10}
              marginBottom={15}
              required
            />
            <SingleButton
              title='Please click on the check box if you want to send email notification to users.'
              checked={formik?.values?.emailNotification}
              onClick={() =>
                formik.setFieldValue(
                  'emailNotification',
                  !formik?.values?.emailNotification
                )
              }
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Submit'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
              marginTop={30}
            />
          </Form>
          <Table organizationId={selectedOrganization} />
        </Box>
      )}
    </Box>
  );
};

export default withRole(
  ImportWeightLossData,
  modulesAccess?.challenges?.importWeightLossData?.list
);
