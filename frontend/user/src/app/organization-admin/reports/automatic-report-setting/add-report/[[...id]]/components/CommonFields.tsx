import { Fragment } from 'react';
import TextFormatter from '@/components/TextFormatter';
import Typography from '@mui/material/Typography';
import {
  FREQUENCY_TYPE,
  DATE_TYPE,
  DAYS_TYPE,
  MONTH_SLOT_TYPE,
  MONTH_TYPE,
  NULL,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { FormikProps } from 'formik';
import { reportModuleCheckList } from '@common/mocks/reports';
import { organizationCheckList } from '@common/mocks/organizations';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import TimePicker from '@/components/TimePicker';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import _range from 'lodash/range';
import { useTranslation } from '@/contexts/LangContext';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTimeZonesList } from '@/redux/slices/commonSlice';
import { useApiQueries } from '@/api';

interface Props {
  formik: FormikProps<any>;
  loading: boolean;
}

const CommonFields = ({ formik, loading }: Props) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { isLoading, timeZonesList } = useSelector(
    (state: RootState) => state.commonSlice
  );

  return (
    <Fragment>
      <Stack
        direction={{ sm: 'column', md: 'row' }}
        gap={{ xs: '16px', md: '24px' }}
      >
        <Input
          formik={formik}
          name='send_emails'
          label='Notify Emails (to)'
          required
          helperText={
            <Typography
              component='span'
              fontSize={'12px'}
              mt={'3px'}
              color='var(--error-text-color)'
            >
              {t(
                'Enter a Multiple Emails with Comma(,) Separating. Ex - abc@gmail.com,xyz@gmail.com'
              )}
            </Typography>
          }
        />
        <Input
          formik={formik}
          name='send_cc_emails'
          label='Cc Emails (cc)'
          helperText={
            <Typography
              component='span'
              mt={'3px'}
              fontSize={'12px'}
              color='var(--error-text-color)'
            >
              {t(
                'Enter a Multiple Emails with Comma(,) Separating. Ex - abc@gmail.com,xyz@gmail.com'
              )}
            </Typography>
          }
        />
      </Stack>
      <RadioButton
        formik={formik}
        list={reportModuleCheckList.frequencyRadio}
        name='frequency_type'
        label='Frequency'
        size={'small'}
        onChange={() => {
          formik.setFieldValue(
            'weekly_days',
            organizationCheckList?.weeklyOptions
          );
          formik.setFieldValue('monthly_date_basis', NULL);
          formik.setFieldValue('monthly_basis_type', NULL);
          formik.setFieldValue('monthly_basis_day', NULL);
          formik.setFieldValue('year_basis_day', NULL);
          formik.setFieldValue('year_basis_month', NULL);
        }}
        required
      />
      {(formik.values.frequency_type === FREQUENCY_TYPE.WEEKLY ||
        formik.values.frequency_type === FREQUENCY_TYPE.BI_WEEKLY) && (
        <CheckBoxGroup
          list={formik?.values?.weekly_days}
          onClick={(newList: any) =>
            formik.setFieldValue('weekly_days', newList)
          }
          direction='row'
        />
      )}
      {formik.values.frequency_type === FREQUENCY_TYPE.MONTHLY && (
        <Fragment>
          <RadioButton
            formik={formik}
            list={reportModuleCheckList.monthlyBasisRadio}
            name='monthly_basis'
            size={'small'}
          />
          {formik.values.monthly_basis == 1 && (
            <SelectBox
              list={DATE_TYPE}
              formik={formik}
              name={`monthly_date_basis`}
              value={formik?.values?.monthly_date_basis}
              label='Select Date'
              optionKey='title'
              mb={'0'}
              maxWidth={{ lg: 'calc(50% - 12px)' }}
              required
            />
          )}
          {formik.values.monthly_basis == 2 && (
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <SelectBox
                list={MONTH_SLOT_TYPE}
                formik={formik}
                name={`monthly_basis_type`}
                value={formik?.values?.monthly_basis_type}
                label='Select Type'
                optionKey='title'
                mb={'0'}
                required
              />
              <SelectBox
                list={DAYS_TYPE}
                formik={formik}
                name={`monthly_basis_day`}
                value={formik?.values?.monthly_basis_day}
                label='Select Day'
                optionKey='title'
                mb={'0'}
                required
              />
            </Stack>
          )}
        </Fragment>
      )}
      {formik.values.frequency_type === FREQUENCY_TYPE.YEARLY && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={DATE_TYPE}
            formik={formik}
            name={`year_basis_day`}
            value={formik?.values?.year_basis_day}
            label='Select Date'
            optionKey='title'
            mb={'0'}
            required
          />
          <SelectBox
            list={MONTH_TYPE}
            formik={formik}
            name={`year_basis_month`}
            value={formik?.values?.year_basis_month}
            label='Select Month'
            optionKey='title'
            mb={'0'}
            required
          />
        </Stack>
      )}
      <Stack
        direction={{ sm: 'column', md: 'row' }}
        gap={{ xs: '16px', md: '24px' }}
      >
        <SelectBox
          list={timeZonesList}
          loading={isLoading}
          formik={formik}
          name={`org_timezone`}
          value={formik?.values?.org_timezone}
          onDropdownOpen={() => dispatch(setTimeZonesList(getListQuery))}
          label='Select Timezone'
          optionKey='timezone_value'
          mb={'0'}
          required
        />
        <TimePicker
          formik={formik}
          name='timezone_time'
          label='Time'
          disableClearable
        />
      </Stack>
      <Input formik={formik} name='email_subject' label='Subject' required />
      <Stack gap={'8px'}>
        <Stack direction='row'>
          <Typography
            fontSize='1rem'
            fontWeight={400}
            color='var(--placeholder-text-color)'
          >
            {t('Template')}
          </Typography>
          <Typography
            ml={'2px'}
            color='var(--error-text-color)'
            component={'span'}
          >
            *
          </Typography>
        </Stack>
        <Typography variant='caption1' color='var(--placeholder-text-color)'>
          Dynamic Text: [Full Name] [User Name] [First Name] [Last Name] [Report
          Type] [Report Items Name] [Company Name] [Company Logo]
        </Typography>
        <TextFormatter
          formik={formik}
          name={`email_content`}
          value={formik?.values?.email_content}
          height={'400px'}
          required
        />
      </Stack>
    </Fragment>
  );
};

export default CommonFields;
