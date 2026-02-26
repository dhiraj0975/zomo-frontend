'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import { Form } from '@/styles/common';
import ProgramStructure from './programStructure';
import Biometrics from './biometrics';
import Recommendations from './recommendations';
import MessageInformation from './messageInformation';
import FocusError from '@/components/FocusError';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import WithRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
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

// API
import { useApiQueries } from '@/api';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';

const typeList = [
  { id: 1, title: 'AND' },
  { id: 2, title: 'OR' },
];

const BiometricProgram = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Biometrics'],
    },
  });

  const { user } = useAuth();

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const router = useRouter();

  const [buttonLoading, setButtonLoading] = useState(false);
  const [optionalList, setOptionalList] = useState<any>(EMPTY_STRING);
  const [initialValues, setInitialValues] = useState<any>({
    basedOnHireDate: 0,
    yearTest: 0,
    programStructure: {
      hireDate: NULL,
      selectRequirements: 0,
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
    try {
      const response: any = await getOneQuery(
        '/biometric-org-setting/get-one',
        {
          org_id: user?.org_id,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          basedOnHireDate: response?.data?.data?.is_hire,
          yearTest: response?.data?.data?.is_based,
          programStructure: {
            hireDate: setDatePickerFormat(response?.data?.data?.is_hire_date),
            selectRequirements: response?.data?.data?.qualifie_type,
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
        setButtonLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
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
        org_id: user?.org_id,
        is_hire: values?.basedOnHireDate,
        is_hire_date: values?.basedOnHireDate
          ? passDateFormatInRequest(values?.programStructure?.hireDate)
          : UNDEFINED,
        is_based: values?.yearTest,
        qualifie_type: values?.programStructure?.selectRequirements,
        is_required: values?.programStructure?.requiredBiometric,
        is_physician_follow: values?.recommendations?.physicianFollowVisit,
        is_talk_to_coach: values?.recommendations?.talkToCoach,
        is_join_challenge: values?.recommendations?.joinAChallenge,
        is_learn_more: values?.recommendations?.learnMore,
        is_complete_message: values?.messageInformation?.completeMessage,
        is_incomplete_message: values?.messageInformation?.incompleteMessage,
        setting: _map(values?.biometrics, (biometric: any) => ({
          company_id: user?.org_id,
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
          '/biometric-org-setting/upsert',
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

  return (
    <Box>
      <Meta title='Biometric Program' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Box>
          <ProgramStructure formik={formik} />
          <Biometrics
            organizationId={user?.org_id}
            formik={formik}
            typeList={typeList}
            optionalList={optionalList}
            setOptionalList={setOptionalList}
          />
          <Recommendations formik={formik} />
          <MessageInformation formik={formik} buttonLoading={buttonLoading} />
        </Box>
      </Form>
    </Box>
  );
};

export default WithRole(BiometricProgram, modulesAccess.biometrics);
