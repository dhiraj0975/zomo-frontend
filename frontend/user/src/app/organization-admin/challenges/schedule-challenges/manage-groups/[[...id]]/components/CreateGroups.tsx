import useAuth from '@/contexts/useAuth';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { challengeIcons } from '@common/mocks/challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import _size from 'lodash/size';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import * as Yup from 'yup';
import {
  createGroup,
  getOneGroup,
} from '@/redux/actions/oragnizationActions/Challenges';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import StyledDropZone from '@/components/DropZone';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _map from 'lodash/map';
import _find from 'lodash/find';
import ChallengesIcon from '@/components/ChallengesIcon';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { RootState, useSelector } from '@/redux/store';

const IconBox = styled(Stack)`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 1px solid var(--box-input-border-color);

  & svg {
    width: 25px;
    height: 25px;
    fill: var(--box-input-border-color);
  }

  &:hover {
    background-color: var(--primary-button-back-opacity);
    border-color: var(--primary-button-back-opacity);

    & svg {
      fill: var(--primary-button-background-color);
    }
  }

  &&.active-stock-icon {
    background-color: var(--primary-button-background-color);
    border-color: var(--primary-button-background-color);

    & svg {
      fill: var(--white-color);
    }
  }
`;

const CreateGroups = ({ refreshData }: any) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const formik = useFormik({
    initialValues: {
      name: EMPTY_STRING,
      logo: challengeIcons[0],
    },
    validationSchema: Yup.object().shape({
      name: Yup.string()
        .matches(
          /^[a-z0-9 #$'!_@?-]*$/i,
          "This field must be alphanumeric and only some special characters like #$'!_@?-"
        )
        .required('Please enter group name'),
      logo: Yup.mixed().required('Please select an icon'),
    }),
    onSubmit: (values) => {
      handleCreateGroup(values);
    },
  });

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const setDefaultData = async (id: any) => {
    const payload = {
      id: id,
      schedule_id: scheduleId,
      org_id: user?.org_id,
    };
    setLoading(true);
    const res = await getOneGroup(getOneQuery, payload);
    if (res?.success === 1) {
      formik.setFieldValue('name', res?.data?.name);
      if (parseInt(res?.data?.logo)) {
        formik.setFieldValue(
          'logo',
          _find(challengeIcons, { id: parseInt(res?.data?.logo) }) ||
            challengeIcons[0]
        );
      } else {
        formik.setFieldValue('logo', { file: NULL, fileView: res?.data?.logo });
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleCreateGroup = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', JSON.stringify(editId));
    }
    formData.append('schedule_id', JSON.stringify(scheduleId));
    formData.append('org_id', user.org_id);
    formData.append('name', values.name);
    if (values.logo?.id) {
      formData.append('logo', values.logo?.id);
    }
    if (values.logo?.file) {
      formData.append('logo', values.logo?.file);
    }

    const res = await createGroup(addUpdateQuery, formData, editId);
    if (res?.success === 1) {
      formik.resetForm();
      if (editId) {
        router.replace(`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}`);
      }
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Create Groups'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      {/*  Create Group */}
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Input formik={formik} name='name' label='Group Name' required />
        <Grid container alignItems='center' spacing={2.5} marginBottom={3}>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
            <Typography color={'var(--placeholder-text-color)'} mb={1}>
              {t('Select a Logo')}
            </Typography>
            <ChallengesIcon
              iconId={formik?.values?.logo?.['id']}
              onClick={(list: any) => formik.setFieldValue('logo', list)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
            <Typography variant='body2' fontWeight={600} textAlign='center'>
              {t('OR')}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
            <StyledDropZone
              label='Upload A Logo'
              minWidth={'100%'}
              accept={{
                'image/*': ['.png', '.jpg', '.jpeg'],
              }}
              message='(Maximum file size: 2 MB)'
              fileSize={2}
              uploadedFile={formik.values.logo}
              uploadFile={(file: any) => formik.setFieldValue('logo', file)}
              isDragActive={true}
              fileTypeError={
                'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
              }
              errorToastMsg={
                'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
              }
            />
          </Grid>
        </Grid>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save And Add Another Group'}
          />
          <Button
            type={BUTTON_TYPE.BUTTON}
            className='outline-primary'
            onClick={() => {
              formik.resetForm();
              router.push(`${ORG_ROUTE.MANAGE_GROUPS}/${scheduleId}`);
            }}
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Reset'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(
                `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                  tableFilter.scheduleChallenge || EMPTY_STRING
                }`
              );
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default CreateGroups;
