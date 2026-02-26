import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import RadioButton from '@/components/RadioButton';
import TextFormatter from '@/components/TextFormatter';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { organizationCheckList } from '@common/mocks/organizations';
import Stack from '@mui/material/Stack';
import { Fragment } from 'react';

const Spouse = ({ formik }: any) => {
  const { t } = useTranslation();

  return (
    <Fragment>
      <CheckBoxGroup
        list={formik?.values?.spouse_widget}
        onClick={(newList: any) =>
          formik.setFieldValue('spouse_widget', newList)
        }
      />
      <RadioButton
        formik={formik}
        name='spouse_option'
        label={t(
          'spouse option',
          'Select the term(s) used by your organization'
        )}
        list={organizationCheckList?.spouseRadio}
        size={'small'}
        value={formik?.values?.spouse_option?.value}
        isObject={true}
      />
      <Stack direction='column' gap={'12px'}>
        <Typography color='var(--placeholder-text-color)'>
          {t('Spouse email collection')}
        </Typography>
        <CheckBoxGroup
          list={formik?.values?.spouseEmailOptions}
          onClick={(newList: any) =>
            formik.setFieldValue('spouseEmailOptions', newList)
          }
          direction='row'
        />
      </Stack>
      <CheckBoxGroup
        list={formik?.values?.spouseCheckOptions}
        onClick={(newList: any) =>
          formik.setFieldValue('spouseCheckOptions', newList)
        }
      />
      <TextFormatter
        formik={formik}
        name={`agreement_text`}
        value={formik?.values?.agreement_text}
        placeholder='Agreement text'
      />
    </Fragment>
  );
};

export default Spouse;
