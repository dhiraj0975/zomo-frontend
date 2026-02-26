import RadioButton from '@/components/RadioButton';
import { organizationCheckList } from '@common/mocks/organizations';
import { Fragment } from 'react';
import DatePicker from '@/components/DatePicker';
import Stack from '@mui/material/Stack';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import Dropzone from '@/components/DropZone';
import { useTranslation } from '@/contexts/LangContext';

const InformationPopup = ({ formik }: any) => {
  const { t } = useTranslation();
  return (
    <Fragment>
      <RadioButton
        formik={formik}
        name='enable_popup'
        label='Enable Popup'
        list={organizationCheckList?.enablePopupRadio}
        size={'small'}
        value={formik?.values?.enable_popup?.value}
        isObject={true}
      />
      <RadioButton
        formik={formik}
        name='enable_logo'
        label='Enable Logo'
        list={organizationCheckList?.enablePopupRadio}
        size={'small'}
        value={formik?.values?.enable_logo?.value}
        isObject={true}
      />
      {formik?.values?.enable_logo?.value === 1 && (
        <Dropzone
          minWidth={'100%'}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          maxSize={10}
          helperText={'.jpeg, .jpg, .png file Only (max. 10MB)'}
          uploadedFile={formik?.values?.logo_image}
          uploadFile={(file: any) => {
            formik.setFieldValue('logo_image', file);
          }}
          errorToastMsg={
            'Please try to upload a file smaller than 10 MB and in the following formats: .jpg, .jpeg, .png The selected file is rejected'
          }
          errorMsg={
            'Your selected Logo file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
        />
      )}
      {formik?.values?.enable_popup?.value === 1 && (
        <Fragment>
          <Input formik={formik} name='title' label='Title' />
          <TextFormatter
            formik={formik}
            name={`setting_dic`}
            value={formik?.values?.setting_dic}
            placeholder='Popup information text'
          />
        </Fragment>
      )}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        gap={{ xs: '16px', sm: '24px' }}
      >
        <DatePicker
          formik={formik}
          name={`start_date`}
          value={formik?.values?.start_date}
          maxDate={formik?.values?.end_date}
          label='Start Date'
        />
        <DatePicker
          formik={formik}
          name={`end_date`}
          minDate={formik?.values?.start_date}
          value={formik?.values?.end_date}
          label='End Date'
        />
      </Stack>
      <RadioButton
        formik={formik}
        name='frequency_type'
        label='Select Frequency'
        list={organizationCheckList?.frequencyTypeRadio}
        size={'small'}
        value={formik?.values?.frequency_type?.value}
        isObject={true}
      />
      {(formik?.values?.frequency_type?.value === 0 ||
        formik?.values?.frequency_type?.value === 1) && (
        <CheckBoxGroup
          list={formik?.values?.selectedweeks}
          onClick={(newList: any) =>
            formik.setFieldValue('selectedweeks', newList)
          }
          label={t('Select Week', 'Select A Weeks Days')}
          direction='row'
        />
      )}
      {formik?.values?.frequency_type?.value === 2 && (
        <CheckBoxGroup
          list={formik?.values?.selectedmonths}
          onClick={(newList: any) =>
            formik.setFieldValue('selectedmonths', newList)
          }
          label='Select Months'
          direction='row'
        />
      )}
    </Fragment>
  );
};

export default InformationPopup;
