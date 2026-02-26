'use client';

import PageContainer from '@/components/Container/pageContainer';
import { addUpdateScheduleChallenge } from '@/redux/actions/oragnizationActions/Challenges';
import { getOrdinalSuffix } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import Input from '@/components/Input';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _isEmpty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { isInvalidNumber } from '@common/helpers/defaults';
import { RootState, useSelector } from '@/redux/store';
import { useTranslation } from '@/contexts/LangContext';

interface FormValues {
  [key: string]: any;
}

interface FormErrors {
  [key: string]: string | undefined;
}

const AddWeekSteps = ({ challengeData }: { challengeData: any }) => {
  const { t } = useTranslation();
  const { addUpdateQuery } = useApiQueries();
  const { id } = useParams<any>();
  const [loading, setLoading] = useState(false);
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const type = _size(id) > 1 ? id[1] : null;
  const [challengeId, setChallengeId] = useState(NULL);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const [weeks, setWeeks] = useState(0);
  const successToast = useErrorToast('success');
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const validateValues = (values: FormValues): FormErrors => {
    const errors: FormErrors = {};
    const maxNumber = 26;
    // Validate each field in f_suggestion
    _forEach(values, (value, key) => {
      const f_suggestion = value?.f_suggestion;
      if (f_suggestion) {
        const numberValue = Number(f_suggestion);
        if (isInvalidNumber(numberValue)) {
          errors[key] = 'Must be a number';
        } else if (numberValue > maxNumber) {
          errors[key] = `Maximum value is ${maxNumber}`;
        }
      }
    });

    return errors;
  };

  const formik = useFormik<any>({
    initialValues: {},
    validate: validateValues,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const weekstep: any[] = [];
    _map(values, (value, key) => {
      weekstep.push({
        id: value.id,
        week_no: value.week_no,
        f_suggestion: value.f_suggestion,
        challenge_id: value.challenge_id,
        schedule_id: value.schedule_id,
      });
    });

    const payload = {
      id: editId,
      challenge_id: challengeId,
      weeksteps: JSON.stringify(weekstep),
      updateType: '1',
      actionOn: type === 'activate' ? 'add' : 'edit',
    };
    const res = await addUpdateScheduleChallenge(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (challengeData) {
      setDefaultData(challengeData);
    }
  }, [challengeData]);

  const setDefaultData = async (challengeData: any) => {
    setChallengeId(challengeData.challenge_id);
    const weekSteps = challengeData.weekstep || [];
    let newData = [...weekSteps];
    _map(newData, (value, index) => {
      formik.setFieldValue(`f_suggestion_${index}`, value);
    });
    setWeeks(_size(newData));
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Week Details'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(
              `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                tableFilter.scheduleChallenge || EMPTY_STRING
              }`
            );
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        {_map(new Array(weeks), (_, index) => {
          return (
            <Fragment>
              <Input
                formik={formik}
                name={`f_suggestion_${index}.f_suggestion`}
                value={formik.values[`f_suggestion_${index}`]?.f_suggestion}
                label={`${getOrdinalSuffix(index + 1)} ${t('Week Suggestion')}`}
                type='number'
                minValue={0}
                maxValue={26}
                onChange={(value: string) => {
                  formik.setFieldValue(
                    `f_suggestion_${index}.f_suggestion`,
                    Number(value)
                  );
                }}
                fieldTouched={
                  !_isEmpty(formik?.touched) &&
                  formik?.touched?.[`f_suggestion_${index}`]
                }
                fieldError={
                  !_isEmpty(formik?.errors) &&
                  formik?.errors?.[`f_suggestion_${index}`]
                }
              />
            </Fragment>
          );
        })}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            width={'fit-content'}
            text={'Save Setting'}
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

export default AddWeekSteps;
