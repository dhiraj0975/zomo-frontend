'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import _size from 'lodash/size';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { ehaCheckList } from '@common/mocks/hraAndEha';
import TextFormatter from '@/components/TextFormatter';
import RadioButton from '@/components/RadioButton';
import ControlledCheckbox from '@/components/CheckBox';
import Typography from '@mui/material/Typography';
import {
  addUpdateEhaSurveyResult,
  getOneEhaSurveyResult,
} from '@/redux/actions/oragnizationActions/eha';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddEHAResults = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Eha'],
    },
  });
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    type: Yup.number().required('Result Type is required'),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      type: ehaCheckList.resultTypeRadio[0]?.value,
      no_of_risk: ehaCheckList.resultRiskList[1],
      marker_low: EMPTY_STRING,
      marker_mod: EMPTY_STRING,
      marker_high: EMPTY_STRING,
      marker_common: EMPTY_STRING,
      marker_common_last: EMPTY_STRING,
      is_response: 0,
    },
    validationSchema,
    onSubmit: async (values) => {
      handleAddUpdateQuestion(values);
    },
  });

  const handleAddUpdateQuestion = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      organization_id: user.org_id,
      title: values.title,
      type: values.type,
      no_of_risk: values.no_of_risk ? values.no_of_risk.id : UNDEFINED,
      'marker-low': values.marker_low,
      'marker-mod': values.marker_mod,
      'marker-high': values.marker_high,
      'marker-common': values.marker_common,
      'marker-common_last': values.marker_common_last,
      is_response: values.is_response,
    };

    const res = await addUpdateEhaSurveyResult(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.EHA_RESULT);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultValues(editId);
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneEhaSurveyResult(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('title', res?.data?.title);
      formik.setFieldValue('type', res?.data?.type);
      formik.setFieldValue(
        'no_of_risk',
        _find(ehaCheckList.resultRiskList, { id: res?.data?.no_of_risk }) ||
          NULL
      );
      formik.setFieldValue(
        'marker_low',
        res?.data?.['marker-low'] || EMPTY_STRING
      );
      formik.setFieldValue(
        'marker_mod',
        res?.data?.['marker-mod'] || EMPTY_STRING
      );
      formik.setFieldValue(
        'marker_high',
        res?.data?.['marker-high'] || EMPTY_STRING
      );
      formik.setFieldValue(
        'marker_common',
        res?.data?.['marker-common'] || EMPTY_STRING
      );
      formik.setFieldValue(
        'marker_common_last',
        res?.data?.['marker-common_last'] || EMPTY_STRING
      );
      formik.setFieldValue('is_response', res?.data?.is_response);
      setLoading(false);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='EHA'
      pageTitle={editId ? 'Edit Result' : 'Add Result'}
      plugin='Hra'
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Input formik={formik} name='title' label='Title' required />
        <RadioButton
          formik={formik}
          list={ehaCheckList.resultTypeRadio}
          name='type'
          label={'Result Type'}
          size={'small'}
          required
        />
        <SelectBox
          list={ehaCheckList.resultRiskList}
          formik={formik}
          name={`no_of_risk`}
          value={formik?.values?.no_of_risk}
          label='Number Of Risk'
          optionKey='name'
          mb={'0'}
        />
        {formik.values.type === 0 && (
          <Fragment>
            <TextFormatter formik={formik} name='marker_low' label='Low Risk' />
            <TextFormatter formik={formik} name='marker_mod' label='Mod Risk' />
            <TextFormatter
              formik={formik}
              name='marker_high'
              label='High Risk'
            />
          </Fragment>
        )}
        {formik.values.type === 2 && (
          <Stack direction={'row'} flexWrap={'wrap'} alignItems={'center'}>
            <ControlledCheckbox
              formik={formik}
              name='is_response'
              label='Based on response'
              tooltip={false}
            />
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('(Note:- For result display based on response selection)')}
            </Typography>
          </Stack>
        )}
        {(formik.values.type === 1 ||
          formik.values.type === 2 ||
          formik.values.type === 3) && (
          <TextFormatter
            formik={formik}
            name='marker_common'
            label='Common Result Description'
          />
        )}
        {formik.values.type === 2 && (
          <TextFormatter
            formik={formik}
            name='marker_common_last'
            label='Based On Response Description'
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.EHA_RESULT);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddEHAResults, modulesAccess.eha, 'Hra');
