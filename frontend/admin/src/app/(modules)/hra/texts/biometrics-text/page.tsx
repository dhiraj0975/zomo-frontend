'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _slice from 'lodash/slice';

// Common Components
import Tabs from '@/components/Tabs';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { BIOMETRICS_TEXT_TYPE } from '@common/constants/form';
import Meta from '@/utils/meta';
import { biometricsTextSection } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

const biometricsText = [
  {
    assSecId: 6,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 7,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 8,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 9,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 10,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 11,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 12,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 13,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 14,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 15,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
];

const BiometricsText = () => {
  const { getPaginationQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Texts', biometricsTextSection);
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [initialValues] = useState({
    texts: biometricsText,
  });

  const setDefaultTextValue = async () => {
    setLoading(true);
    const paginateData = {
      page: 1,
      limit: 20,
      order_by: 'healthassessment.ass_sec_id',
      order: 'ASC',
      sec_ids: '6,7,8,9,10,11,12,13,14,15',
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-assessment/texts/paginate',
        paginateData
      );
      if (response?.data?.success) {
        const {
          data: {
            data: { list },
          },
        } = response;
        const setList = _map(list, (text: any) => {
          return {
            assSecId: text.ass_sec_id || EMPTY_STRING,
            lowRisk: text.low_risk || EMPTY_STRING,
            moderateRisk: text.mod_risk || EMPTY_STRING,
            highRisk: text.high_risk || EMPTY_STRING,
            veryHighRisk: text.very_high_risk || EMPTY_STRING,
            learnMore: text.learn_more || EMPTY_STRING,
          };
        });
        formik.setFieldValue('texts', setList);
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
    setDefaultTextValue();
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.push(`/hra/texts/biometrics-text?tab=${value}`);
  };

  const validationSchema = Yup.object().shape({
    texts: Yup.array().of(
      Yup.lazy((value) => {
        return Yup.object().shape({
          lowRisk:
            value?.assSecId === activeTab + 6
              ? Yup.string().required('Low risk is required.')
              : Yup.string(),
          moderateRisk:
            value?.assSecId === activeTab + 6
              ? Yup.string().required('Moderate risk is required.')
              : Yup.string(),
          highRisk:
            value?.assSecId === activeTab + 6
              ? Yup.string().required('High risk is required.')
              : Yup.string(),
          veryHighRisk:
            value?.assSecId === activeTab + 6
              ? Yup.string().required('Very high risk is required.')
              : Yup.string(),
          learnMore:
            value?.assSecId === activeTab + 6
              ? Yup.string().required('Learn more is required.')
              : Yup.string(),
        });
      })
    ),
  });

  const createInitialValues = (values: any) => {
    return _map(values.texts, (text) => {
      return {
        language_id: 1,
        ass_sec_id: text.assSecId,
        low_risk: text.lowRisk,
        mod_risk: text.moderateRisk,
        high_risk: text.highRisk,
        very_high_risk: text.veryHighRisk,
        learn_more: text.learnMore,
      };
    });
  };

  const formik: any = useFormik({
    initialValues,
    // validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-assessment/texts/create',
          {
            text: createInitialValues(values),
          }
        );
        if (response?.data?.success) {
          successToast('Biometrics has been updated successfully.');
          setButtonLoading(false);
          return;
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
      <Meta title='Biometrics Text' description='' />
      <Tabs
        list={BIOMETRICS_TEXT_TYPE}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        marginBottom={30}
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Biometrics Text</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Save'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() => router.push('/hra/questions/exercise')}
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {_map(
            formik?.values?.texts,
            (list: any, index: number) =>
              index === activeTab && (
                <Box key={index}>
                  <Typography fontSize={18} fontWeight={600} marginBottom={2.5}>
                    {list.title}
                  </Typography>
                  <TextFormatter
                    formik={formik}
                    name={`texts[${index}].lowRisk`}
                    value={formik?.values?.texts[index]?.lowRisk}
                    label='Low Risk'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      formik?.touched?.texts &&
                      formik?.touched?.texts[index]?.lowRisk
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      formik?.errors?.texts &&
                      formik?.errors?.texts[index]?.lowRisk
                    }
                    marginBottom={2}
                  />
                  <TextFormatter
                    formik={formik}
                    name={`texts[${index}].moderateRisk`}
                    value={formik?.values?.texts[index]?.moderateRisk}
                    label='Mod Risk'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      formik?.touched?.texts &&
                      formik?.touched?.texts[index]?.moderateRisk
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      formik?.errors?.texts &&
                      formik?.errors?.texts[index]?.moderateRisk
                    }
                    marginBottom={2}
                  />
                  <TextFormatter
                    formik={formik}
                    name={`texts[${index}].highRisk`}
                    value={formik?.values?.texts[index]?.highRisk}
                    label='High Risk'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      formik?.touched?.texts &&
                      formik?.touched?.texts[index]?.highRisk
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      formik?.errors?.texts &&
                      formik?.errors?.texts[index]?.highRisk
                    }
                    marginBottom={2}
                  />
                  <TextFormatter
                    formik={formik}
                    name={`texts[${index}].veryHighRisk`}
                    value={formik?.values?.texts[index]?.veryHighRisk}
                    label='Very High Risk'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      formik?.touched?.texts &&
                      formik?.touched?.texts[index]?.veryHighRisk
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      formik?.errors?.texts &&
                      formik?.errors?.texts[index]?.veryHighRisk
                    }
                    marginBottom={2}
                  />
                  <TextFormatter
                    formik={formik}
                    name={`texts[${index}].learnMore`}
                    value={formik?.values?.texts[index]?.learnMore}
                    label='Learn More'
                    fieldTouched={
                      !_isEmpty(formik?.touched) &&
                      formik?.touched?.texts &&
                      formik?.touched?.texts[index]?.learnMore
                    }
                    fieldError={
                      !_isEmpty(formik?.errors) &&
                      formik?.errors?.texts &&
                      formik?.errors?.texts[index]?.learnMore
                    }
                  />
                </Box>
              )
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  BiometricsText,
  modulesAccess?.hra?.texts?.biometricsText
);
