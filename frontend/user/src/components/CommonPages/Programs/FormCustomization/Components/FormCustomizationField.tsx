// Libraries
import React, { Fragment } from 'react';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';

// Common Components
import Button from '@/components/Button';
import ControlledCheckbox from '@/components/CheckBox';
import RadioButton from '@/components/RadioButton';
import TextFormatter from '@/components/TextFormatter';
import { Section } from '../Components/Section';
import PhysicianAccordion from './PhysicianAccordion';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Utils
import { BUTTON_TYPE, EMPTY_STRING } from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';

// Redux
import { RootState, useSelector } from '@/redux/store';

const FormCustomizationFields = ({
  formik,
  loading,
  submitLoading,
  type,
  goToDashboard,
}: {
  formik: any;
  loading: boolean;
  submitLoading: boolean;
  type: 'Dentist' | 'Physician' | 'Optometrist' | 'Disease' | 'Tobacco';
  goToDashboard?: () => void;
}) => {
  const errorToast = useErrorToast('error');
  const { companySettings } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const editable_pdf = companySettings?.editable_pdf === 1;

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formik.isValid) errorToast('Please fill all required fields');
    formik.handleSubmit(e);
  };
  return (
    <Stack
      component={'form'}
      onSubmit={handleSubmit}
      direction={'column'}
      gap={'24px'}
    >
      {/*  header */}
      <Section title='Header' condition={editable_pdf} loading={loading}>
        <TextFormatter
          formik={formik}
          name='header_text'
          height={300}
          placeholder='Header Text'
          loading={loading}
        />
      </Section>

      {/*  Cover Page Text */}
      <Section title='Cover Page Text' loading={loading}>
        {type === 'Disease' ? (
          <Fragment>
            <RadioButton
              formik={formik}
              list={healthCheckupProgramCheckList.diseaseCoverOptionsRadio}
              label={'Cover Page'}
              name='disease_coverpage_options'
              size='small'
              loading={loading}
            />
            {formik?.values?.disease_coverpage_options == 1 ? (
              <Fragment>
                <SelectBox
                  formik={formik}
                  list={formik.values.formList}
                  name={'form_id'}
                  value={formik?.values?.form_id}
                  onChange={(newValue: any) => {
                    formik.setFieldValue(
                      'disease_text_org',
                      newValue?.coverpage_text || EMPTY_STRING
                    );
                  }}
                  label='Select Form'
                  optionKey='title'
                  mb={'0'}
                  required
                  loading={loading}
                />
                <TextFormatter
                  formik={formik}
                  name={'disease_text_org'}
                  label='Cover Page Text'
                  loading={loading}
                />
              </Fragment>
            ) : (
              <TextFormatter
                formik={formik}
                name={'disease_text'}
                label='Cover Page Text'
                loading={loading}
              />
            )}
          </Fragment>
        ) : (
          <TextFormatter
            formik={formik}
            name={
              type === 'Dentist'
                ? 'dentists_text'
                : type === 'Physician'
                ? 'physician_text'
                : type === 'Optometrist'
                ? 'optometrists_text'
                : type === 'Tobacco'
                ? 'tobacco_text'
                : ''
            }
            height={300}
            placeholder='Cover Page Text'
            loading={loading}
          />
        )}
      </Section>

      {/*  Patient Information */}
      <Section
        title='Patient Information'
        condition={type !== 'Tobacco' && type !== 'Disease' && editable_pdf}
        loading={loading}
      >
        <TextFormatter
          formik={formik}
          name='patient_information'
          height={300}
          placeholder='Patient Information'
          loading={loading}
        />
      </Section>

      {type === 'Tobacco' && (
        <Fragment>
          <RadioButton
            formik={formik}
            list={healthCheckupProgramCheckList.tobaccoFormOptionsRadio}
            label={'Tobacco Affidavit Form Option'}
            name='tobacco_form_option'
            size='small'
            loading={loading}
          />
          <TextFormatter
            formik={formik}
            name='tobacco_cessation_text'
            value={formik?.values?.tobacco_cessation_text}
            label='Tobacco Cessation Program Instructions'
            placeholder='Tobacco Cessation Program Instructions'
            height='250px'
            loading={loading}
          />
          <TextFormatter
            formik={formik}
            name='tobacco_para1'
            value={formik?.values?.tobacco_para1}
            label='Tobacco Affidavit Online Form Paragraph'
            placeholder='Tobacco Affidavit Online Form Paragraph'
            height='250px'
            loading={loading}
          />
        </Fragment>
      )}

      {type === 'Dentist' && (
        <Fragment>
          <ControlledCheckbox
            formik={formik}
            label='Please check to enable the PDF forms to display the checkbox for dentures.'
            name='dentures'
            tooltip={false}
          />
          <RadioButton
            formik={formik}
            list={healthCheckupProgramCheckList.yearlyOpts}
            label={
              'Please select the number of yearly visits you would like to verify from the dentist'
            }
            name='yearly_opts'
            size='small'
            loading={loading}
          />
          {formik.values.yearly_opts === 2 && (
            <Section
              title='One Yearly Visit Text'
              condition={editable_pdf}
              loading={loading}
            >
              <TextFormatter
                formik={formik}
                name='dentist_one_text'
                height={300}
                placeholder='One Yearly Visit Text'
                loading={loading}
              />
            </Section>
          )}
          {formik.values.yearly_opts === 1 && (
            <Section
              title='Two Yearly Visit Text'
              condition={editable_pdf}
              loading={loading}
            >
              <TextFormatter
                formik={formik}
                name='dentist_two_text'
                height={300}
                placeholder='Two Yearly Visit Text'
                loading={loading}
              />
            </Section>
          )}
        </Fragment>
      )}

      {type === 'Physician' && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Input
            formik={formik}
            name='before_title'
            label='Title Before Biometrics Form'
            loading={loading}
          />
          <Input
            formik={formik}
            name='before_age_title'
            label='Title Before Age/gender Form'
            loading={loading}
          />
        </Stack>
      )}

      {/* data Transmission */}
      <Section
        title='Data Transmission'
        condition={
          type === 'Physician' ||
          (type !== 'Disease' && type !== 'Tobacco' && editable_pdf)
        }
        loading={loading}
      >
        <PhysicianAccordion
          list={formik.values?.submition_option}
          formik={formik}
          name={'submition_option'}
          loading={loading}
        />
      </Section>

      {/* Attention Billing / Coding Professionals */}
      <Section
        title='Attention Billing / Coding Professionals'
        condition={type !== 'Tobacco' && editable_pdf}
        loading={loading}
      >
        <TextFormatter
          formik={formik}
          name='billing_coding'
          height={300}
          placeholder='Billing / Coding Text'
          loading={loading}
        />
      </Section>

      {/* Privacy Information */}
      <Section
        title='Privacy Information'
        condition={type !== 'Tobacco' && editable_pdf}
        loading={loading}
      >
        <TextFormatter
          formik={formik}
          name='privacy_information'
          height={300}
          placeholder='Privacy Information Text'
          loading={loading}
        />
      </Section>

      <Section
        title='Optional Sections'
        condition={type === 'Physician'}
        loading={loading}
      >
        <PhysicianAccordion
          list={formik.values?.optionalpage}
          formik={formik}
          name={'optionalpage'}
          loading={loading}
        />
      </Section>

      {/* Patient Data Form */}
      <Section
        title='Patient Data Form'
        condition={type !== 'Physician' && type !== 'Disease' && editable_pdf}
        loading={loading}
      >
        <TextFormatter
          formik={formik}
          name='patient_data_form'
          height={300}
          placeholder='Patient Data Form'
          loading={loading}
        />
      </Section>

      {/* Patient (Participant) Release of Health Information */}
      <Section
        title='Patient (Participant) Release of Health Information'
        condition={type !== 'Disease' && editable_pdf}
        loading={loading}
      >
        <TextFormatter
          formik={formik}
          name='patient_health_information'
          height={300}
          placeholder='Patient (Participant) Release Text'
          loading={loading}
        />
      </Section>

      <Section
        title='Fax Date Text'
        condition={type === 'Tobacco' && editable_pdf}
        loading={loading}
      >
        <TextFormatter
          formik={formik}
          name='fax_text_date'
          height={300}
          placeholder='Fax Date Text'
          loading={loading}
        />
      </Section>

      {/* Footer */}
      <Section title='Footer' condition={editable_pdf} loading={loading}>
        <TextFormatter
          formik={formik}
          name='footer_text'
          height={300}
          placeholder='Footer Text'
          loading={loading}
        />
      </Section>
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading || submitLoading}
          text={'Save Changes'}
          formik={formik}
          effect='progress'
          width={'fit-content'}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={goToDashboard}
        />
      </Stack>
    </Stack>
  );
};

export default FormCustomizationFields;
