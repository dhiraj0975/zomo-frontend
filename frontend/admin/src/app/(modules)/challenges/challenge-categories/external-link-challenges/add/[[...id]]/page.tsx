'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import ChallengesIcon from '@/components/ChallengesIcon';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  SUPPORTED_IMAGE_EXTENSIONS,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { externalLinkChallengeAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { challengeIcons } from '@common/mocks/challenges';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setExternalLinksListRefetch } from '@/redux/slices/challengesSlice';

// API
import { useApiQueries } from '@/api';

const AddExternalLinkChallenge = () => {
  const params = useParams<{ id: string[] }>();
  const externalLinkChallengeId = params?.id?.[0]
    ? parseInt(params.id[0])
    : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Challenges',
    externalLinkChallengeAdd(
      externalLinkChallengeId
        ? 'Edit External Link Challenge'
        : 'Add External Link Challenge'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [iconLoading, setIconLoading] = useState(true);
  const [logoLoading, setLogoLoading] = useState(true);
  const [initialValues] = useState<any>({
    challengeName: EMPTY_STRING,
    challengeDescription: EMPTY_STRING,
    organizations: EMPTY_ARRAY,
    selectDefaultIcon: challengeIcons[0],
    selectDefaultLogo: challengeIcons[0],
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/challenge/challenge/get-one', {
        id: externalLinkChallengeId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'challengeName',
          response?.data?.data?.challenge_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'challengeDescription',
          response?.data?.data?.challenge_desc || EMPTY_STRING
        );
        if (parseInt(response?.data?.data?.icon)) {
          formik.setFieldValue(
            'selectDefaultIcon',
            _find(challengeIcons, {
              id: parseInt(response?.data?.data?.icon),
            }) || NULL
          );
        } else {
          formik.setFieldValue(
            'selectDefaultIcon',
            response?.data?.data?.icon
              ? {
                  file: NULL,
                  uploadedFileView: `${
                    response?.data?.data?.icon
                  }?${Date.now()}`,
                }
              : NULL
          );
        }
        if (parseInt(response?.data?.data?.logo)) {
          formik.setFieldValue(
            'selectDefaultLogo',
            _find(challengeIcons, {
              id: parseInt(response?.data?.data?.logo),
            }) || NULL
          );
        } else {
          formik.setFieldValue(
            'selectDefaultLogo',
            response?.data?.data?.logo
              ? {
                  file: NULL,
                  uploadedFileView: `${
                    response?.data?.data?.logo
                  }?${Date.now()}`,
                }
              : NULL
          );
        }
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (externalLinkChallengeId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    challengeName: Yup.string().required('Challenge name is required.'),
    challengeDescription: Yup.string().required(
      'Challenge description type is required.'
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = new FormData();
        if (externalLinkChallengeId) data.append('id', externalLinkChallengeId);
        data.append('challenge_type', 'E');
        data.append('challenge_name', values?.challengeName);
        data.append('challenge_desc', values?.challengeDescription);
        data.append(
          'company_id',
          getMultipleSelectBoxIds(values?.organizations)
        );
        if (values?.selectDefaultIcon?.id)
          data.append('icon', values?.selectDefaultIcon?.id);
        if (values?.selectDefaultIcon?.file)
          data.append('icon', values?.selectDefaultIcon?.file);
        if (values?.selectDefaultLogo?.id)
          data.append('logo', values?.selectDefaultLogo?.id);
        if (values?.selectDefaultLogo?.file)
          data.append('logo', values?.selectDefaultLogo?.file);
        const response: any = await addUpdateQuery(
          externalLinkChallengeId
            ? '/challenge/challenge/update'
            : '/challenge/challenge/create',
          data,
          externalLinkChallengeId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            externalLinkChallengeId
              ? 'External link challenge has been updated successfully.'
              : 'External link challenge has been created successfully.'
          );
          dispatch(setExternalLinksListRefetch(true));
          return router.push(
            `/challenges/challenge-categories/external-link-challenges${
              tableFilter?.externalLinkChallenges || EMPTY_STRING
            }`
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={
          externalLinkChallengeId
            ? 'Edit External Link Challenge'
            : 'Add External Link Challenge'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
            <Typography variant='h2'>
              {externalLinkChallengeId ? 'Edit' : 'Add'} External Link Challenge
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 3, lg: 3 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={externalLinkChallengeId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/challenges/challenge-categories/external-link-challenges${
                    tableFilter?.externalLinkChallenges || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='challengeName'
            label='Challenge Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='challengeDescription'
            label='Challenge Description'
            marginBottom={2}
            required
          />
          {!externalLinkChallengeId && (
            <SelectBox
              list={organizationsList}
              formik={formik}
              name='organizations'
              label='Invite Organizations'
              placeHolder='-Select Organizations-'
              onDropdownOpen={() =>
                dispatch(setOrganizationsList(getListQuery))
              }
              optionKey='company_name'
              loading={isLoading === 'organizations'}
              marginBottom={15}
              multiple
            />
          )}
          <Typography marginBottom={1.125}>Select A Default Icon</Typography>
          <Grid container alignItems='center' spacing={2.5} marginBottom={3}>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <ChallengesIcon
                iconId={formik?.values?.selectDefaultIcon?.id}
                onClick={(list: any) =>
                  formik.setFieldValue('selectDefaultIcon', list)
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 1, lg: 1 }}>
              <Typography
                className='text-decoration'
                fontSize={12}
                textAlign='center'
              >
                OR
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <File
                formik={formik}
                name='selectDefaultIcon'
                acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                fileSize={2}
              />
              <UploadedFileView
                show={
                  formik?.values?.selectDefaultIcon?.fileView ||
                  formik?.values?.selectDefaultIcon?.uploadedFileView
                }
                src={
                  formik?.values?.selectDefaultIcon?.fileView ||
                  formik?.values?.selectDefaultIcon?.uploadedFileView
                }
                alt='Challenge Icon'
                loading={iconLoading}
                setLoading={setIconLoading}
                onClick={() =>
                  formik.setFieldValue('selectDefaultIcon', challengeIcons[0])
                }
                marginTop={15}
              />
            </Grid>
          </Grid>
          <Typography marginBottom={1.125}>Select A Default Logo</Typography>
          <Grid container alignItems='center' spacing={2.5}>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <ChallengesIcon
                iconId={formik?.values?.selectDefaultLogo?.id}
                onClick={(list: any) =>
                  formik.setFieldValue('selectDefaultLogo', list)
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 1, lg: 1 }}>
              <Typography
                className='text-decoration'
                fontSize={12}
                textAlign='center'
              >
                OR
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
              <File
                formik={formik}
                name='selectDefaultLogo'
                acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                fileSize={2}
              />
              <UploadedFileView
                show={
                  formik?.values?.selectDefaultLogo?.fileView ||
                  formik?.values?.selectDefaultLogo?.uploadedFileView
                }
                src={
                  formik?.values?.selectDefaultLogo?.fileView ||
                  formik?.values?.selectDefaultLogo?.uploadedFileView
                }
                alt='Challenge Logo'
                loading={logoLoading}
                setLoading={setLogoLoading}
                onClick={() =>
                  formik.setFieldValue('selectDefaultLogo', challengeIcons[0])
                }
                marginTop={15}
              />
            </Grid>
          </Grid>
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddExternalLinkChallenge,
  modulesAccess?.challenges?.challengeCategories?.externalLinkChallenges?.add
);
