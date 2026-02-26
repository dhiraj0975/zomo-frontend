// Libraries
import { useState } from 'react';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import Switch from '@/components/Switch';
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import PhoneNumber from '@/components/Input/phoneNumber';
import File from '@/components/Input/file';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import ActionButton from '@/components/Table/actionButton';
import { downloadDocument } from '@common/helpers/document';
import DatePicker from '@/components/DatePicker';
import { StatusSectionStyled } from '@/styles/common';

// Utils
import ROLE from '@/utils/roles';
import {
  DOCUMENT_EXTENSIONS,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { addHttpURL } from '@common/helpers/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { useServerToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationTypesList } from '@/redux/slices/commonSlice';

// Icons
import { FilesIcon, DeleteFilesIcon } from '@/images/icons';
// Icons
import { DownloadIcon, DeleteIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const FilesList = styled('ul')`
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--color-common-border);
    gap: 30px;

    &:last-child {
      margin-bottom: 0;
      padding-bottom: 0;
      border-bottom: none;
    }
  }
`;

const Organization = ({
  formik,
  organizationId,
  zipPostalCodeVerify,
  setZipPostalCodeVerify,
}: any) => {
  const { getListQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { isLoading, organizationTypesList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [commonListingLoader, setCommonListingLoader] = useState<any>(false);
  const [organizationIndustryList, setOrganizationIndustryList] =
    useState(EMPTY_ARRAY);
  const [brokersList, setBrokersList] = useState(EMPTY_ARRAY);
  const [brokerPortalsList, setBrokerPortalsList] = useState(EMPTY_ARRAY);
  const [
    clientEngagementManagerUsersList,
    setClientEngagementManagerUsersList,
  ] = useState<any>(EMPTY_ARRAY);

  const getBrokers = async () => {
    setCommonListingLoader('brokers');
    try {
      const response: any = await getListQuery('/organization/broker-list');
      if (response?.data?.success) {
        setBrokersList(response?.data?.data);
        return setCommonListingLoader(false);
      }
      setCommonListingLoader(false);
      serverErrorToast(response);
    } catch (error) {
      setCommonListingLoader(false);
      return serverErrorToast(error);
    }
  };

  const getBrokersPortals = async () => {
    setCommonListingLoader('broker-portals');
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: [ROLE.BROKER],
      });
      if (response?.data?.success) {
        setBrokerPortalsList(response?.data?.data);
        return setCommonListingLoader(false);
      }
      setCommonListingLoader(false);
      serverErrorToast(response);
    } catch (error) {
      setCommonListingLoader(false);
      return serverErrorToast(error);
    }
  };

  const getClientEngagementManagerUsersList = async () => {
    setCommonListingLoader('engagement-manager-users');
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: [ROLE.CLIENT_ENGAGEMENT_MANAGER],
      });
      if (response?.data?.success) {
        const usersList = _map(
          response?.data?.data,
          ({ email, full_name, id }) => ({
            full_name: `${full_name} (${email})`,
            name: full_name,
            id,
          })
        );
        setClientEngagementManagerUsersList(usersList);
        return setCommonListingLoader(false);
      }
      setCommonListingLoader(false);
      serverErrorToast(response);
    } catch (error) {
      setCommonListingLoader(false);
      return serverErrorToast(error);
    }
  };

  const getOrganizationIndustryList = async () => {
    setCommonListingLoader('organization-industry');
    try {
      const response: any = await getListQuery('/organization/industry-list');
      if (response?.data?.success) {
        setOrganizationIndustryList(response?.data?.data);
        return setCommonListingLoader(false);
      }
      setCommonListingLoader(false);
      serverErrorToast(response);
    } catch (error) {
      setCommonListingLoader(false);
      return serverErrorToast(error);
    }
  };

  const isUploadedFileBAA = formik?.values?.BAA?.uploadedFileView
    ?.split('/')
    ?.pop();

  return (
    <Box>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }} />
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          {organizationId && (
            <Box>
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={formik?.values?.status}
                  onChange={() =>
                    formik.setFieldValue('status', !formik?.values?.status)
                  }
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            </Box>
          )}
          <Box>
            <SingleButton
              title='Mark As A Test Account'
              checked={formik?.values?.testingOrg}
              onClick={() =>
                formik.setFieldValue('testingOrg', !formik?.values?.testingOrg)
              }
            />
          </Box>
        </Grid>
      </Grid>
      <SelectBox
        list={organizationTypesList}
        formik={formik}
        name='organizationType'
        label='Organization Type'
        placeHolder='-Select Organization Type-'
        onDropdownOpen={() => dispatch(setOrganizationTypesList(getListQuery))}
        optionKey='company_type'
        loading={isLoading === 'organizationsTypes'}
        disabled={organizationId}
        marginBottom={15}
        required
      />
      <Input
        formik={formik}
        type='text'
        name='organizationName'
        label='Organization Name'
        marginBottom={15}
        required
      />
      <SelectBox
        list={organizationIndustryList}
        formik={formik}
        name='organizationIndustry'
        label='Organization Industry'
        placeHolder='-Select Organization Industry-'
        onDropdownOpen={getOrganizationIndustryList}
        optionKey='name'
        loading={commonListingLoader === 'organization-industry'}
        marginBottom={15}
      />
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <PhoneNumber
            formik={formik}
            phoneNumberLabel='Phone Number'
            countryCodeFieldName='countryCode'
            phoneNumberFieldName='phoneNumber'
            marginBottom={2}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='organizationWebsite'
            label='Organization Website'
            onBlur={() =>
              formik.setFieldValue(
                'organizationWebsite',
                addHttpURL(formik?.values?.organizationWebsite)
              )
            }
            marginBottom={15}
            required
          />
        </Grid>
      </Grid>
      <Input
        formik={formik}
        type='text'
        name='organizationStreetAddress'
        label='Organization Street Address'
        marginBottom={15}
        required
      />
      <ZipPostalCodeVerification
        formik={formik}
        countryLabel='Country'
        stateLabel='State/Province'
        cityLabel='City'
        label='Zip/Postal Code'
        countryFieldName='country'
        stateFieldName='state'
        stateCodeFieldName='stateCode'
        cityFieldName='city'
        zipPostalCodeFieldName='zipPostalCode'
        countryId={formik?.values?.country?.id}
        zipPostalCodeVerify={zipPostalCodeVerify}
        setZipPostalCodeVerify={setZipPostalCodeVerify}
        marginBottom={15}
      />
      <Input
        formik={formik}
        type='text'
        name='wellnessProgramName'
        label='Wellness Program Name'
        marginBottom={15}
      />
      <SelectBox
        list={brokersList}
        formik={formik}
        name='broker'
        label='Broker'
        placeHolder='-Select Broker-'
        onDropdownOpen={getBrokers}
        optionKey='name'
        marginBottom={15}
        loading={commonListingLoader === 'brokers'}
      />
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <SelectBox
            list={brokerPortalsList}
            formik={formik}
            name='brokerPortals'
            label='Broker Portals'
            placeHolder='-Select Broker Portals-'
            onDropdownOpen={getBrokersPortals}
            optionKey='full_name'
            marginBottom={15}
            loading={commonListingLoader === 'broker-portals'}
            multiple
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Input
            formik={formik}
            type='text'
            name='brokerageFirmName'
            label='Brokerage Firm Name'
            marginBottom={15}
            required
          />
        </Grid>
      </Grid>
      <SelectBox
        list={clientEngagementManagerUsersList}
        formik={formik}
        name='clientEngagementManager'
        label='Engagement Manager Name & Email'
        placeHolder='-Select Client Engagement Manager-'
        onDropdownOpen={() => getClientEngagementManagerUsersList()}
        optionKey='full_name'
        loading={commonListingLoader === 'engagement-manager-users'}
        marginBottom={15}
        multiple
        required
      />
      <File
        formik={formik}
        name='CSA'
        label='CSA'
        acceptFile={DOCUMENT_EXTENSIONS}
        marginBottom={15}
        fileSize={100}
        multiple
        required
      />
      {_size(formik?.values?.CSA) > 0 && (
        <Grid container columnSpacing={2.5} marginBottom={2}>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <FilesList>
              {_map(formik?.values?.CSA, (list: any, index: number) => {
                const isUploadedFile = list?.uploadedFileView
                  ?.split('/')
                  ?.pop();
                return (
                  <li key={index} className='flex-justify-space-between-align'>
                    <Box className='flex-align-center'>
                      <FilesIcon />
                      <Typography
                        color='var(--color-common-text)'
                        marginLeft={1}
                      >
                        {list?.file?.name || isUploadedFile}
                      </Typography>
                    </Box>
                    <Stack direction='row' alignItems='center' spacing={1.3}>
                      {isUploadedFile && (
                        <ActionButton
                          icon={<DownloadIcon />}
                          title='Download'
                          onClick={() =>
                            downloadDocument(6, list?.uploadedFileView)
                          }
                        />
                      )}
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => {
                          const updatedFiles = _filter(
                            formik?.values?.CSA,
                            (_: any, i: number) => i !== index
                          );
                          formik.setFieldValue('CSA', updatedFiles);
                        }}
                      />
                    </Stack>
                  </li>
                );
              })}
            </FilesList>
          </Grid>
        </Grid>
      )}
      <File
        formik={formik}
        name='BAA'
        label='BAA'
        acceptFile={DOCUMENT_EXTENSIONS}
        marginBottom={15}
        fileSize={100}
        required
      />
      {isUploadedFileBAA && (
        <Grid container columnSpacing={2.5} marginBottom={2}>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <FilesList>
              <li className='flex-justify-space-between-align'>
                <Box className='flex-align-center'>
                  <FilesIcon />
                  <Typography color='var(--color-common-text)' marginLeft={1}>
                    {isUploadedFileBAA}
                  </Typography>
                </Box>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    icon={<DownloadIcon />}
                    title='Download'
                    onClick={() =>
                      downloadDocument(6, formik?.values?.BAA?.uploadedFileView)
                    }
                  />
                  <ActionButton
                    icon={<DeleteIcon />}
                    title='Delete'
                    onClick={() => {
                      formik.setFieldValue('BAA', NULL);
                    }}
                  />
                </Stack>
              </li>
            </FilesList>
          </Grid>
        </Grid>
      )}
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <DatePicker
            formik={formik}
            name='contractStartDate'
            maxDate={setDatePickerFormat(formik?.values?.contractEndDate)}
            label='Contract Start Date'
            marginBottom={15}
            disablePast
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <DatePicker
            formik={formik}
            name='contractEndDate'
            label='Contract End Date'
            minDate={setDatePickerFormat(formik?.values?.contractStartDate)}
            marginBottom={15}
            disablePast
            required
          />
        </Grid>
      </Grid>
      <File
        formik={formik}
        name='additionalAgreement'
        label='Additional Agreement(s)'
        acceptFile={DOCUMENT_EXTENSIONS}
        fileSize={100}
        multiple
      />
      {_size(formik?.values?.additionalAgreement) > 0 && (
        <Grid container columnSpacing={2.5} marginTop={2}>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <FilesList>
              {_map(
                formik?.values?.additionalAgreement,
                (list: any, index: number) => {
                  const isUploadedFile = list?.uploadedFileView
                    ?.split('/')
                    ?.pop();
                  return (
                    <li
                      key={index}
                      className='flex-justify-space-between-align'
                    >
                      <Box className='flex-align-center'>
                        <FilesIcon />
                        <Typography
                          color='var(--color-common-text)'
                          marginLeft={1}
                        >
                          {list?.file?.name || isUploadedFile}
                        </Typography>
                      </Box>
                      <Stack direction='row' alignItems='center' spacing={1.3}>
                        {isUploadedFile && (
                          <ActionButton
                            icon={<DownloadIcon />}
                            title='Download'
                            onClick={() =>
                              downloadDocument(6, list?.uploadedFileView)
                            }
                          />
                        )}
                        <ActionButton
                          icon={<DeleteIcon />}
                          title='Delete'
                          onClick={() => {
                            const updatedFiles = _filter(
                              formik?.values?.additionalAgreement,
                              (_: any, i: number) => i !== index
                            );
                            formik.setFieldValue(
                              'additionalAgreement',
                              updatedFiles
                            );
                          }}
                        />
                      </Stack>
                    </li>
                  );
                }
              )}
            </FilesList>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default Organization;
