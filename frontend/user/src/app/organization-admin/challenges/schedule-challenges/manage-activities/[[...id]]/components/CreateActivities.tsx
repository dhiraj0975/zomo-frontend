import useAuth from '@/contexts/useAuth';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { challengeCheckList } from '@common/mocks/challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import _size from 'lodash/size';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import {
  createHealthyHabitActivity,
  getOneHealthyHabitActivity,
} from '@/redux/actions/oragnizationActions/Challenges';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import { useTranslation } from '@/contexts/LangContext';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _map from 'lodash/map';
import _find from 'lodash/find';
import ControlledCheckbox from '@/components/CheckBox';
import RadioButton from '@/components/RadioButton';
import SelectBox from '@/components/SelectBox';
import Typography from '@mui/material/Typography';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { RootState, useSelector } from '@/redux/store';

const CreateActivities = ({ refreshData }: any) => {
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
      avalue: EMPTY_STRING,
      atype: challengeCheckList.activity_type[0],
      amax: NULL,
      frequency: challengeCheckList?.frequency[0]?.value,
      is_track: 0,
    },
    validationSchema: Yup.object().shape({
      name: Yup.string().required('Activity Name is required'),
      avalue: Yup.string().required('Value is required'),
      atype: Yup.object().required('Type is required'),
      amax: Yup.number().required('Max Value is required'),
      frequency: Yup.string().required('Earning Frequency is required'),
    }),
    onSubmit: (values) => {
      handleCreateActivities(values);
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
    const res = await getOneHealthyHabitActivity(getOneQuery, payload);
    if (res?.success === 1) {
      formik.setFieldValue('name', res?.data?.name);
      formik.setFieldValue('avalue', res?.data?.avalue);
      formik.setFieldValue(
        'atype',
        _find(challengeCheckList.activity_type, { id: res?.data?.atype })
      );
      formik.setFieldValue('amax', res?.data?.amax);
      formik.setFieldValue('frequency', res?.data?.frequency);
      formik.setFieldValue('is_track', res?.data?.is_track);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleCreateActivities = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId ? editId : UNDEFINED,
      schedule_id: scheduleId,
      org_id: user.org_id,
      name: values.name,
      avalue: values.avalue ? parseInt(values.avalue) : 0,
      atype: values.atype.id,
      amax: values.amax ? parseInt(values.amax) : 0,
      frequency: values.frequency,
      is_track: values.is_track,
    };

    const res = await createHealthyHabitActivity(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      formik.resetForm();
      if (editId) {
        router.replace(`${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}`);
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
      pageTitle='Scheduled Activities'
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
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Input formik={formik} name='name' label='Activity Name' required />
        <Box sx={{ display: 'inline-flex' }}>
          <Typography color={'var(--placeholder-text-color)'}>
            {t('Required to complete this activity')}
          </Typography>
          <Typography ml={'2px'} color='var(--error-text-color)'>
            *
          </Typography>
        </Box>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Input
            formik={formik}
            name='avalue'
            label='Value'
            type='number'
            minValue={0}
          />
          <SelectBox
            list={challengeCheckList.activity_type}
            formik={formik}
            name={`atype`}
            value={formik?.values?.atype}
            label='Type'
            optionKey='name'
            disableClearable
            mb={'0'}
          />
        </Stack>
        <Input
          formik={formik}
          name='amax'
          label='Max Value'
          minValue={0}
          type='number'
          required
        />
        <RadioButton
          formik={formik}
          list={challengeCheckList.frequency}
          name='frequency'
          label={'Earning Frequency'}
          required
          size={'small'}
        />
        <ControlledCheckbox
          formik={formik}
          label='Track Automatically From Trackers'
          name='is_track'
          tooltip={false}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save'}
          />
          <Button
            type={BUTTON_TYPE.BUTTON}
            className='outline-primary'
            onClick={() => {
              formik.resetForm();
              router.push(`${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}`);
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

export default CreateActivities;
