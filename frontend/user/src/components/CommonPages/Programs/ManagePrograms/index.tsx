'use client';

// Libraries
import Typography from '@mui/material/Typography';
import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Tabs from '@/components/Tabs';
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import ControlledCheckbox from '@/components/CheckBox';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import ProgramDateRange from './ProgramDateRange';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import { validationSchema } from './validationSchema';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { setDatePicker, getDateFormat } from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import {
  getCheckListValuesForArray,
  setCheckListValuesForArray,
} from '@common/helpers/defaults';
import { ApiCrudResponse } from '@common/types/defaults';

// Redux
import {
  addUpdateHealthInstruction,
  resetHRA,
} from '@/redux/actions/oragnizationActions/programs';
import { ManagerProgramsProps } from '../types';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteSvg } from '@/images/module';

const ManagePrograms = ({
  organizationId,
  healthInstructionLoading,
  setHealthInstructionLoading,
  healthInstructionData,
  refreshHealthInstructionData,
}: ManagerProgramsProps) => {
  const { addUpdateQuery } = useApiQueries();

  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetHRAModal, setResetHRAModal] = useState(false);

  const TabsList = [{ label: 'Date Range' }, { label: 'Reset Forms Date' }];

  const programCheckBoxes = [
    { key: '1', name: 'Physician Form', isCheck: 0 },
    { key: '2', name: 'Dental Visit Form', isCheck: 0 },
    { key: '3', name: 'Optometry Visit Form', isCheck: 0 },
    { key: '4', name: 'Tobacco Affidavit', isCheck: 0 },
    { key: '5', name: 'Biometric Screening Form', isCheck: 0 },
    { key: '6', name: 'Age/Gender Preventive Screening Form', isCheck: 0 },
  ];

  const formYearRadio = [
    { name: 'Current Year', value: 1 },
    { name: 'Next Year', value: 2 },
    { name: 'Current Year/ Next Year', value: 3 },
  ];

  const dateRangeRadio = [
    { name: 'Unique For Each Form', value: 1 },
    { name: 'Same For All', value: 2 },
  ];

  const formik = useFormik({
    initialValues: {
      activeTab: 0,
      program_selection: programCheckBoxes,
      is_logo: 0,
      fax_number: '713-714-2273',
      pf_custom_name: EMPTY_STRING,
      dvf_custom_name: EMPTY_STRING,
      ovf_custom_name: EMPTY_STRING,
      ta_custom_name: EMPTY_STRING,
      bsf_custom_name: EMPTY_STRING,
      apsf_custom_name: EMPTY_STRING,
      forms_year: formYearRadio[0]?.value,
      date_range: dateRangeRadio[0]?.value,
      start_date: NULL,
      end_date: NULL,
      fax_date: NULL,
      pf_start_date: NULL,
      pf_end_date: NULL,
      pf_fax_date: NULL,
      dvf_start_date: NULL,
      dvf_end_date: NULL,
      dvf_fax_date: NULL,
      ovf_start_date: NULL,
      ovf_end_date: NULL,
      ovf_fax_date: NULL,
      ta_start_date: NULL,
      ta_end_date: NULL,
      ta_fax_date: NULL,

      reset_date_range: dateRangeRadio[0]?.value,
      feture_pf_start_date: NULL,
      feture_pf_end_date: NULL,
      feture_pf_fax_date: NULL,
      feture_dvf_start_date: NULL,
      feture_dvf_end_date: NULL,
      feture_dvf_fax_date: NULL,
      feture_ovf_start_date: NULL,
      feture_ovf_end_date: NULL,
      feture_ovf_fax_date: NULL,
      feture_ta_start_date: NULL,
      feture_ta_end_date: NULL,
      feture_ta_fax_date: NULL,
      pf_reset_date: NULL,
      dvf_reset_date: NULL,
      ovf_reset_date: NULL,
      ta_reset_date: NULL,
      feature_hra_date: NULL,
      feature_start_date: NULL,
      feature_end_date: NULL,
      feature_fax_date: NULL,
      reset_date: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleManageProgramsSubmit(values);
    },
  });

  const convertDate = (date: any) => {
    return getDateFormat(date, DATE_FORMATE.YYYY_MM_DD) || UNDEFINED;
  };

  const handleManageProgramsSubmit = async (values: any) => {
    setHealthInstructionLoading(true);
    const payload = {
      program_fill: 1,
      id: editId || UNDEFINED,
      current_tab: values.activeTab,
      company_id: organizationId || user.org_id,
      program_selection: getCheckListValuesForArray(values.program_selection),
      is_logo: values.is_logo,
      fax_number: values?.fax_number,
      program_custom_name:
        values.pf_custom_name ||
        values.dvf_custom_name ||
        values.ovf_custom_name ||
        values.ta_custom_name ||
        values.bsf_custom_name ||
        values.apsf_custom_name
          ? JSON.stringify({
              1: values.pf_custom_name,
              2: values.dvf_custom_name,
              3: values.ovf_custom_name,
              4: values.ta_custom_name,
              5: values.bsf_custom_name,
              6: values.apsf_custom_name,
            })
          : UNDEFINED,
      forms_year: values.forms_year,
      ...(values.activeTab === 0
        ? {
            date_range: values.date_range,
            ...(values.date_range === 2
              ? {
                  start_date: convertDate(values.start_date),
                  end_date: convertDate(values.end_date),
                  fax_date: convertDate(values.fax_date),
                }
              : values.date_range === 1
              ? {
                  pf_start_date: convertDate(values.pf_start_date),
                  pf_end_date: convertDate(values.pf_end_date),
                  pf_fax_date: convertDate(values.pf_fax_date),
                  dvf_start_date: convertDate(values.dvf_start_date),
                  dvf_end_date: convertDate(values.dvf_end_date),
                  dvf_fax_date: convertDate(values.dvf_fax_date),
                  ovf_start_date: convertDate(values.ovf_start_date),
                  ovf_end_date: convertDate(values.ovf_end_date),
                  ovf_fax_date: convertDate(values.ovf_fax_date),
                  ta_start_date: convertDate(values.ta_start_date),
                  ta_end_date: convertDate(values.ta_end_date),
                  ta_fax_date: convertDate(values.ta_fax_date),
                }
              : NULL),
          }
        : NULL),
      ...(values.activeTab === 1
        ? {
            reset_date_range: values.reset_date_range,
            ...(values.reset_date_range === 2
              ? {
                  feature_start_date: convertDate(values.feature_start_date),
                  feature_end_date: convertDate(values.feature_end_date),
                  feature_fax_date: convertDate(values.feature_fax_date),
                  reset_date: convertDate(values.reset_date),
                }
              : values.reset_date_range === 1
              ? {
                  feture_pf_start_date: convertDate(
                    values.feture_pf_start_date
                  ),
                  feture_pf_end_date: convertDate(values.feture_pf_end_date),
                  feture_pf_fax_date: convertDate(values.feture_pf_fax_date),
                  feture_dvf_start_date: convertDate(
                    values.feture_dvf_start_date
                  ),
                  feture_dvf_end_date: convertDate(values.feture_dvf_end_date),
                  feture_dvf_faxt_date: convertDate(values.feture_dvf_fax_date),
                  feture_ovf_start_date: convertDate(
                    values.feture_ovf_start_date
                  ),
                  feture_ovf_end_date: convertDate(values.feture_ovf_end_date),
                  feture_ovf_fax_date: convertDate(values.feture_ovf_fax_date),
                  feture_ta_start_date: convertDate(
                    values.feture_ta_start_date
                  ),
                  feture_ta_end_date: convertDate(values.feture_ta_end_date),
                  feture_ta_fax_date: convertDate(values.feture_ta_fax_date),
                  pf_reset_date: convertDate(values.pf_reset_date),
                  dvf_reset_date: convertDate(values.dvf_reset_date),
                  ovf_reset_date: convertDate(values.ovf_reset_date),
                  ta_reset_date: convertDate(values.ta_reset_date),
                }
              : NULL),
            feature_hra_date: convertDate(values.feature_hra_date),
          }
        : NULL),
    };
    const response: ApiCrudResponse = await addUpdateHealthInstruction(
      addUpdateQuery,
      payload,
      editId
    );
    if (response?.success === 1) {
      successToast(response?.message);
      refreshHealthInstructionData();
    } else {
      serverErrorToast(response);
    }
    setHealthInstructionLoading(false);
  };

  useEffect(() => {
    if (healthInstructionData) {
      setEditId(healthInstructionData?.id);
      formik.setFieldValue(
        'program_selection',
        setCheckListValuesForArray(
          programCheckBoxes,
          healthInstructionData?.program_selection
        )
      );
      formik.setFieldValue(
        'activeTab',
        healthInstructionData?.current_tab || 0
      );
      formik.setFieldValue('is_logo', healthInstructionData?.is_logo);
      formik.setFieldValue(
        'fax_number',
        healthInstructionData?.fax_number || '713-714-2273'
      );
      const customNames = JSON.parse(
        healthInstructionData?.program_custom_name
      );
      formik.setFieldValue('pf_custom_name', customNames?.['1']);
      formik.setFieldValue('dvf_custom_name', customNames?.['2']);
      formik.setFieldValue('ovf_custom_name', customNames?.['3']);
      formik.setFieldValue('ta_custom_name', customNames?.['4']);
      formik.setFieldValue('bsf_custom_name', customNames?.['5']);
      formik.setFieldValue('apsf_custom_name', customNames?.['6']);

      formik.setFieldValue('forms_year', healthInstructionData?.forms_year);
      formik.setFieldValue(
        'date_range',
        healthInstructionData?.date_range || dateRangeRadio[0]?.value
      );
      formik.setFieldValue(
        'reset_date_range',
        healthInstructionData?.reset_date_range || dateRangeRadio[0]?.value
      );
      setDefaultDate('start_date', healthInstructionData?.start_date);
      setDefaultDate('end_date', healthInstructionData?.end_date);
      setDefaultDate('fax_date', healthInstructionData?.fax_date);
      setDefaultDate('pf_start_date', healthInstructionData?.pf_start_date);
      setDefaultDate('pf_end_date', healthInstructionData?.pf_end_date);
      setDefaultDate('pf_fax_date', healthInstructionData?.pf_fax_date);
      setDefaultDate('dvf_start_date', healthInstructionData?.dvf_start_date);
      setDefaultDate('dvf_end_date', healthInstructionData?.dvf_end_date);
      setDefaultDate('dvf_fax_date', healthInstructionData?.dvf_fax_date);
      setDefaultDate('ovf_start_date', healthInstructionData?.ovf_start_date);
      setDefaultDate('ovf_end_date', healthInstructionData?.ovf_end_date);
      setDefaultDate('ovf_fax_date', healthInstructionData?.ovf_fax_date);
      setDefaultDate('ta_start_date', healthInstructionData?.ta_start_date);
      setDefaultDate('ta_end_date', healthInstructionData?.ta_end_date);
      setDefaultDate('ta_fax_date', healthInstructionData?.ta_fax_date);

      setDefaultDate('reset_date', healthInstructionData?.reset_date);
      setDefaultDate(
        'feature_hra_date',
        healthInstructionData?.feature_hra_date
      );
      setDefaultDate(
        'feture_pf_start_date',
        healthInstructionData?.feture_pf_start_date
      );
      setDefaultDate(
        'feture_pf_end_date',
        healthInstructionData?.feture_pf_end_date
      );
      setDefaultDate(
        'feture_pf_fax_date',
        healthInstructionData?.feture_pf_fax_date
      );
      setDefaultDate(
        'feture_dvf_start_date',
        healthInstructionData?.feture_dvf_start_date
      );
      setDefaultDate(
        'feture_dvf_end_date',
        healthInstructionData?.feture_dvf_end_date
      );
      setDefaultDate(
        'feture_dvf_fax_date',
        healthInstructionData?.feture_dvf_faxt_date
      );
      setDefaultDate(
        'feture_ovf_start_date',
        healthInstructionData?.feture_ovf_start_date
      );
      setDefaultDate(
        'feture_ovf_end_date',
        healthInstructionData?.feture_ovf_end_date
      );
      setDefaultDate(
        'feture_ovf_fax_date',
        healthInstructionData?.feture_ovf_fax_date
      );
      setDefaultDate(
        'feture_ta_start_date',
        healthInstructionData?.feture_ta_start_date
      );
      setDefaultDate(
        'feture_ta_end_date',
        healthInstructionData?.feture_ta_end_date
      );
      setDefaultDate(
        'feture_ta_fax_date',
        healthInstructionData?.feture_ta_fax_date
      );
      setDefaultDate('pf_reset_date', healthInstructionData?.pf_reset_date);
      setDefaultDate('dvf_reset_date', healthInstructionData?.dvf_reset_date);
      setDefaultDate('ovf_reset_date', healthInstructionData?.ovf_reset_date);
      setDefaultDate('ta_reset_date', healthInstructionData?.ta_reset_date);
      setDefaultDate(
        'feature_start_date',
        healthInstructionData?.feature_start_date
      );
      setDefaultDate(
        'feature_end_date',
        healthInstructionData?.feature_end_date
      );
      setDefaultDate(
        'feature_fax_date',
        healthInstructionData?.feature_fax_date
      );
    }
  }, [healthInstructionData]);

  const setDefaultDate = (name: string, date: any) => {
    return formik.setFieldValue(name, setDatePicker(date));
  };

  const handleHRAReset = async () => {
    setResetLoading(true);
    const response: ApiCrudResponse = await resetHRA(addUpdateQuery, {
      org_id: JSON.stringify(user.org_id),
      reset: 1,
      flag: 'hra_reset',
    });
    if (response?.success === 1) {
      successToast(response?.message);
      setResetHRAModal(false);
    } else {
      serverErrorToast(response);
    }
    setResetLoading(false);
  };

  return (
    <Fragment>
      {resetHRAModal && (
        <ConfirmationModal
          openModal={resetHRAModal}
          title='Confirmation '
          loading={resetLoading}
          toggle={() => setResetHRAModal(false)}
          description='Do you want to reset HRA?'
          action={() => handleHRAReset()}
        />
      )}
      <Box>
        <Stack
          component={'form'}
          onSubmit={formik.handleSubmit}
          direction={'column'}
          gap={'24px'}
        >
          <CheckBoxGroup
            list={formik.values.program_selection}
            onClick={(newList: any) => {
              formik.setFieldValue('program_selection', newList);
            }}
            label='Program Selection'
            labelDirection='column'
            gap={'2px'}
            error={
              formik.touched?.program_selection &&
              formik.errors?.program_selection
            }
          />
          <ControlledCheckbox
            formik={formik}
            name='is_logo'
            label={`Please check to enable the PDF forms to display the organization's logo.`}
            tooltip={false}
          />
          <Input
            formik={formik}
            name='fax_number'
            label='Forms Fax Number'
            disabled
          />
          <Typography variant='body2' fontWeight={500} mb={'0'}>
            {t('Custom Label')}
          </Typography>
          <Stack direction={'column'} gap={'16px'}>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <Input
                formik={formik}
                name='pf_custom_name'
                label='Physician Form'
              />
              <Input
                formik={formik}
                name='dvf_custom_name'
                label='Dental Visit Form'
              />
            </Stack>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <Input
                formik={formik}
                name='ovf_custom_name'
                label='Optometry Visit Form'
              />
              <Input
                formik={formik}
                name='ta_custom_name'
                label='Tobacco Affidavit'
              />
            </Stack>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <Input
                formik={formik}
                name='bsf_custom_name'
                label='Biometric Screening Form'
              />
              <Input
                formik={formik}
                name='apsf_custom_name'
                label='Age/Gender Preventive Screening Form'
              />
            </Stack>
          </Stack>
          <RadioButton
            formik={formik}
            list={formYearRadio}
            name='forms_year'
            label={'Please Select What Year Goes On Top Of The Forms'}
            size={'small'}
          />
          <Stack flexDirection={'row-reverse'}>
            <Button
              loading={resetLoading}
              text={'Reset HRA'}
              minwidth={'fit-content'}
              onClick={() => {
                setResetHRAModal(true);
              }}
            />
          </Stack>

          <Tabs
            list={TabsList}
            activeTab={formik.values.activeTab}
            handleTabChange={(newValue) =>
              formik.setFieldValue('activeTab', newValue)
            }
            Justifycontent='center'
            indicator={true}
            fullBorderBottom={'1px solid #959CA9'}
            mb={'0'}
            mt={'0'}
          />
          {formik.values.activeTab === 0 && (
            <Fragment>
              <RadioButton
                formik={formik}
                list={dateRangeRadio}
                name='date_range'
                label={'Date Range'}
                size={'small'}
                required
              />
              {formik.values.date_range == 2 && (
                <ProgramDateRange
                  formik={formik}
                  label='Same For All'
                  s_name='start_date'
                  e_name='end_date'
                  f_name='fax_date'
                />
              )}
              {formik.values.date_range == 1 && (
                <Fragment>
                  <ProgramDateRange
                    formik={formik}
                    label='Physician Form'
                    s_name='pf_start_date'
                    e_name='pf_end_date'
                    f_name='pf_fax_date'
                    f_label='Physician Fax Date'
                  />
                  <ProgramDateRange
                    formik={formik}
                    label='Dental Visit Form'
                    s_name='dvf_start_date'
                    e_name='dvf_end_date'
                    f_name='dvf_fax_date'
                    f_label='Dental Fax Date'
                  />
                  <ProgramDateRange
                    formik={formik}
                    label='Optometry Visit Form'
                    s_name='ovf_start_date'
                    e_name='ovf_end_date'
                    f_name='ovf_fax_date'
                    f_label='Optometrist Fax Date'
                  />
                  <ProgramDateRange
                    formik={formik}
                    label='Tobacco Affidavit Form'
                    s_name='ta_start_date'
                    e_name='ta_end_date'
                    f_name='ta_fax_date'
                    f_label='Tobacco Fax Date'
                  />
                </Fragment>
              )}
            </Fragment>
          )}
          {formik.values.activeTab === 1 && (
            <Fragment>
              <RadioButton
                formik={formik}
                list={dateRangeRadio}
                name='reset_date_range'
                label={'Reset form date'}
                size={'small'}
                required
              />
              {formik.values.reset_date_range == 2 && (
                <ProgramDateRange
                  formik={formik}
                  label='Same For All'
                  s_name='feature_start_date'
                  e_name='feature_end_date'
                  f_name='feature_fax_date'
                  r_name='reset_date'
                />
              )}
              {formik.values.reset_date_range == 1 && (
                <Fragment>
                  <ProgramDateRange
                    formik={formik}
                    label='Physician Form'
                    s_name='feture_pf_start_date'
                    e_name='feture_pf_end_date'
                    f_name='feture_pf_fax_date'
                    r_name='pf_reset_date'
                    f_label='Physician Fax Date'
                  />
                  <ProgramDateRange
                    formik={formik}
                    label='Dental Visit Form'
                    s_name='feture_dvf_start_date'
                    e_name='feture_dvf_end_date'
                    f_name='feture_dvf_fax_date'
                    r_name='dvf_reset_date'
                    f_label='Dental Fax Date'
                  />
                  <ProgramDateRange
                    formik={formik}
                    label='Optometry Visit Form'
                    s_name='feture_ovf_start_date'
                    e_name='feture_ovf_end_date'
                    f_name='feture_ovf_fax_date'
                    r_name='ovf_reset_date'
                    f_label='Optometrist Fax Date'
                  />
                  <ProgramDateRange
                    formik={formik}
                    label='Tobacco Affidavit Form'
                    s_name='feture_ta_start_date'
                    e_name='feture_ta_end_date'
                    f_name='feture_ta_fax_date'
                    r_name='ta_reset_date'
                    f_label='Tobacco Fax Date'
                  />
                </Fragment>
              )}
              <Stack
                direction={'column'}
                gap={'14px'}
                sx={{
                  padding: '14px',
                  border: '1px solid var(--input-border-color)',
                  borderRadius: '8px',
                }}
              >
                <Stack direction={'row'} justifyContent={'space-between'}>
                  <Typography color={'var(--placeholder-text-color)'}>
                    {t('Reset H R A')}
                  </Typography>
                  <IconButton
                    onClick={() => {
                      formik.setFieldValue('feature_hra_date', NULL);
                    }}
                    sx={{
                      width: '32px',
                      height: '32px',
                    }}
                  >
                    <DeleteSvg fillColor='#F1416C' />
                  </IconButton>
                </Stack>
                <DatePicker
                  formik={formik}
                  name={'feature_hra_date'}
                  label='Reset H R A'
                />
              </Stack>
            </Fragment>
          )}
          <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={healthInstructionLoading}
              text={'Save Changes'}
              formik={formik}
              effect='progress'
              width={119}
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(BROKER_ADMIN_ROUTE.DASHBOARD);
              }}
            />
          </Stack>
        </Stack>
      </Box>
    </Fragment>
  );
};

export default ManagePrograms;
