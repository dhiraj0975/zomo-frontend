'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import Button from '@/components/Button';
import LoadingScreen from '@/components/Loader';
import { Form, StatusSectionStyled } from '@/styles/common';
import FocusError from '@/components/FocusError';
import ProgramStructure from './programStructure';
import Biometrics from './biometrics';
import Recommendations from './recommendations';
import MessageInformation from './messageInformation';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { biometricProgramTable } from '@/utils/breadcrumbList';
import { organizationCheckList } from '@common/mocks/organizations';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const typeList = [
  { id: 1, title: 'AND' },
  { id: 2, title: 'OR' },
];

const BiometricProgram = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : 0;

  useBreadcrumb('Biometric Program', biometricProgramTable);

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const router = useRouter();
  const errorToast = useErrorToast('error');

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [optionalList, setOptionalList] = useState<any>(EMPTY_STRING);
  const [initialValues, setInitialValues] = useState<any>({
    programStructure: {
      basedOnHireDate: false,
      hireDate: NULL,
      yearTest: false,
      selectRequirements: organizationCheckList?.selectRequirements[0],
      requiredBiometric: EMPTY_STRING,
    },
    biometrics: EMPTY_ARRAY,
    recommendations: {
      physicianFollowVisit: EMPTY_STRING,
      talkToCoach: EMPTY_STRING,
      joinAChallenge: EMPTY_STRING,
      learnMore: EMPTY_STRING,
    },
    messageInformation: {
      completeMessage: EMPTY_STRING,
      incompleteMessage: EMPTY_STRING,
    },
  });

  const refresh = async (loading?: boolean) => {
    if (loading) setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.organizations?.biometric?.settingGetOne,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          programStructure: {
            basedOnHireDate: response?.data?.data?.is_hire === 1 ? true : false,
            hireDate: setDatePickerFormat(response?.data?.data?.is_hire_date),
            yearTest: response?.data?.data?.is_based === 1 ? true : false,
            selectRequirements: _find(
              organizationCheckList?.selectRequirements,
              { value: response?.data?.data?.qualifie_type }
            ),
            requiredBiometric:
              response?.data?.data?.is_required === 0
                ? '0'
                : response?.data?.data?.is_required || EMPTY_STRING,
          },
          recommendations: {
            physicianFollowVisit:
              response?.data?.data?.is_physician_follow || EMPTY_STRING,
            talkToCoach: response?.data?.data?.is_talk_to_coach || EMPTY_STRING,
            joinAChallenge:
              response?.data?.data?.is_join_challenge || EMPTY_STRING,
            learnMore: response?.data?.data?.is_learn_more || EMPTY_STRING,
          },
          messageInformation: {
            completeMessage:
              response?.data?.data?.is_complete_message || EMPTY_STRING,
            incompleteMessage:
              response?.data?.data?.is_incomplete_message || EMPTY_STRING,
          },
          biometrics: _map(
            response?.data?.data?.biometricOrg,
            (item: any, index: number) => ({
              uniqueId: index + 1,
              id: item?.id,
              biometric: item?.biometric,
              title: item?.biometrics
                ? `Biometrics - ${item?.biometrics?.biometric}`
                : EMPTY_STRING,
              selectAlternative: item?.biometricOption,
              type: _find(typeList, { id: item?.is_optional_type }),
              test1: {
                startDate: setDatePickerFormat(item?.test1_start_date),
                endDate: setDatePickerFormat(item?.test1_end_date),
              },
              test2: {
                startDate: setDatePickerFormat(item?.test2_start_date),
                endDate: setDatePickerFormat(item?.test2_end_date),
              },
              acceptableRangesForMan: {
                startRange:
                  item?.start_range_male === 0
                    ? '0'
                    : item?.start_range_male || EMPTY_STRING,
                endRange:
                  item?.end_range_male === 0
                    ? '0'
                    : item?.end_range_male || EMPTY_STRING,
              },
              acceptableRangesForWoman: {
                startRange:
                  item?.start_range_female === 0
                    ? '0'
                    : item?.start_range_female || EMPTY_STRING,
                endRange:
                  item?.end_range_female === 0
                    ? '0'
                    : item?.end_range_female || EMPTY_STRING,
              },
              rangesForGraph: {
                low: {
                  minValue:
                    item?.graph_low_start === 0
                      ? '0'
                      : item?.graph_low_start || EMPTY_STRING,
                  maxValue:
                    item?.graph_low_end === 0
                      ? '0'
                      : item?.graph_low_end || EMPTY_STRING,
                },
                medium: {
                  minValue:
                    item?.graph_mod_start === 0
                      ? '0'
                      : item?.graph_mod_start || EMPTY_STRING,
                  maxValue:
                    item?.graph_mod_end === 0
                      ? '0'
                      : item?.graph_mod_end || EMPTY_STRING,
                },
                high: {
                  minValue:
                    item?.graph_high_start === 0
                      ? '0'
                      : item?.graph_high_start || EMPTY_STRING,
                  maxValue:
                    item?.graph_high_end === 0
                      ? '0'
                      : item?.graph_high_end || EMPTY_STRING,
                },
                veryHigh: {
                  minValue:
                    item?.graph_vhigh_start === 0
                      ? '0'
                      : item?.graph_vhigh_start || EMPTY_STRING,
                  maxValue:
                    item?.graph_vhigh_end === 0
                      ? '0'
                      : item?.graph_vhigh_end || EMPTY_STRING,
                },
              },
            })
          ),
        };
        setOptionalList(
          _map(response?.data?.data?.biometricOrg, (list: any) => ({
            id: list?.biometrics?.id,
            biometric: list?.biometrics?.biometric,
          }))
        );
        setInitialValues(newInitialValues);
        setLoading(false);
        setButtonLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    refresh(true);
  }, []);

  const validationSchema = Yup.object().shape({
    programStructure: Yup.object().shape({
      hireDate: Yup.date().when('basedOnHireDate', (condition, schema) => {
        return condition[0]
          ? schema.required('Hire date is required.')
          : schema.notRequired();
      }),
    }),
    biometrics: Yup.array().of(
      Yup.object().shape({
        test1: Yup.object().shape({
          startDate: Yup.date().required('Start date is required.'),
          endDate: Yup.date().required('End date is required.'),
        }),
        test2: Yup.object().shape({
          startDate: Yup.date().required('Start date is required.'),
          endDate: Yup.date().required('End date is required.'),
        }),
        acceptableRangesForMan: Yup.object().shape({
          startRange: Yup.number()
            .required('Start range is required.')
            .test(
              'min-less-than-max',
              'Start range must be less than end range.',
              function (minValue) {
                const { endRange } = this.parent;
                if (!minValue || !endRange) {
                  return true;
                }
                return minValue < endRange;
              }
            ),
          endRange: Yup.number()
            .required('End range is required.')
            .test(
              'max-greater-than-min',
              'End range must be greater than start range.',
              function (maxValue) {
                const { startRange } = this.parent;
                if (!startRange || !maxValue) {
                  return true;
                }
                return maxValue > startRange;
              }
            ),
        }),
        acceptableRangesForWoman: Yup.object().shape({
          startRange: Yup.number()
            .required('Start range is required.')
            .test(
              'min-less-than-max',
              'Start range must be less than end range.',
              function (minValue) {
                const { endRange } = this.parent;
                if (!minValue || !endRange) {
                  return true;
                }
                return minValue < endRange;
              }
            ),
          endRange: Yup.number()
            .required('End range is required.')
            .test(
              'max-greater-than-min',
              'End range must be greater than start range.',
              function (maxValue) {
                const { startRange } = this.parent;
                if (!startRange || !maxValue) {
                  return true;
                }
                return maxValue > startRange;
              }
            ),
        }),
        rangesForGraph: Yup.object().shape({
          low: Yup.object().shape({
            minValue: Yup.number()
              .required('Min value is required.')
              .test(
                'min-less-than-max',
                'Min value must be less than max value.',
                function (minValue) {
                  const { maxValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return minValue < maxValue;
                }
              ),
            maxValue: Yup.number()
              .required('Max value is required.')
              .test(
                'max-greater-than-min',
                'Max value must be greater than min value.',
                function (maxValue) {
                  const { minValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return maxValue > minValue;
                }
              ),
          }),
          medium: Yup.object().shape({
            minValue: Yup.number()
              .required('Min value is required.')
              .test(
                'min-less-than-max',
                'Min value must be less than max value.',
                function (minValue) {
                  const { maxValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return minValue < maxValue;
                }
              ),
            maxValue: Yup.number()
              .required('Max value is required.')
              .test(
                'max-greater-than-min',
                'Max value must be greater than min value.',
                function (maxValue) {
                  const { minValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return maxValue > minValue;
                }
              ),
          }),
          high: Yup.object().shape({
            minValue: Yup.number()
              .required('Min value is required.')
              .test(
                'min-less-than-max',
                'Min value must be less than max value.',
                function (minValue) {
                  const { maxValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return minValue < maxValue;
                }
              ),
            maxValue: Yup.number()
              .required('Max value is required.')
              .test(
                'max-greater-than-min',
                'Max value must be greater than min value.',
                function (maxValue) {
                  const { minValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return maxValue > minValue;
                }
              ),
          }),
          veryHigh: Yup.object().shape({
            minValue: Yup.number()
              .required('Min value is required.')
              .test(
                'min-less-than-max',
                'Min value must be less than max value.',
                function (minValue) {
                  const { maxValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return minValue < maxValue;
                }
              ),
            maxValue: Yup.number()
              .required('Max value is required.')
              .test(
                'max-greater-than-min',
                'Max value must be greater than min value.',
                function (maxValue) {
                  const { minValue } = this.parent;
                  if (!minValue || !maxValue) {
                    return true;
                  }
                  return maxValue > minValue;
                }
              ),
          }),
        }),
      })
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      let requestBody = {
        org_id: organizationId,
        is_hire: values?.programStructure?.basedOnHireDate ? 1 : 0,
        is_hire_date: values?.programStructure?.basedOnHireDate
          ? passDateFormatInRequest(values?.programStructure?.hireDate)
          : UNDEFINED,
        is_based: values?.programStructure?.yearTest ? 1 : 0,
        qualifie_type: values?.programStructure?.selectRequirements?.value,
        is_required: values?.programStructure?.requiredBiometric,
        is_physician_follow: values?.recommendations?.physicianFollowVisit,
        is_talk_to_coach: values?.recommendations?.talkToCoach,
        is_join_challenge: values?.recommendations?.joinAChallenge,
        is_learn_more: values?.recommendations?.learnMore,
        is_complete_message: values?.messageInformation?.completeMessage,
        is_incomplete_message: values?.messageInformation?.incompleteMessage,
        setting: _map(values?.biometrics, (biometric: any) => ({
          company_id: organizationId,
          id: biometric?.id,
          biometric: biometric?.biometric,
          test1_start_date: passDateFormatInRequest(
            biometric?.test1?.startDate
          ),
          test1_end_date: passDateFormatInRequest(biometric?.test1?.endDate),
          test2_start_date: passDateFormatInRequest(
            biometric?.test2?.startDate
          ),
          test2_end_date: passDateFormatInRequest(biometric?.test2?.endDate),
          start_range_male: biometric?.acceptableRangesForMan?.startRange,
          end_range_male: biometric?.acceptableRangesForMan?.endRange,
          start_range_female: biometric?.acceptableRangesForWoman?.startRange,
          end_range_female: biometric?.acceptableRangesForWoman?.endRange,
          is_optional: biometric?.selectAlternative?.id,
          is_optional_type: biometric?.type?.id,
          graph_low_start: biometric?.rangesForGraph?.low?.minValue,
          graph_low_end: biometric?.rangesForGraph?.low?.maxValue,
          graph_mod_start: biometric?.rangesForGraph?.medium?.minValue,
          graph_mod_end: biometric?.rangesForGraph?.medium?.maxValue,
          graph_high_start: biometric?.rangesForGraph?.high?.minValue,
          graph_high_end: biometric?.rangesForGraph?.high?.maxValue,
          graph_vhigh_start: biometric?.rangesForGraph?.veryHigh?.minValue,
          graph_vhigh_end: biometric?.rangesForGraph?.veryHigh?.maxValue,
          is_required: 0,
          status: 1,
        })),
      };
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.organizations?.biometric?.setting,
          requestBody
        );
        if (response?.data?.success) {
          successToast(response?.data?.message);
          return refresh();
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
      <Meta title='Biometric Program' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Biometric Program</Typography>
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
                text='Add Biometric Program'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={200}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/organizations${
                      tableFilter?.organizations || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box>
          <ProgramStructure formik={formik} />
          <Biometrics
            organizationId={organizationId}
            formik={formik}
            typeList={typeList}
            optionalList={optionalList}
            setOptionalList={setOptionalList}
          />
          <Recommendations formik={formik} />
          <MessageInformation formik={formik} />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  BiometricProgram,
  modulesAccess?.organizations?.biometricProgram
);
