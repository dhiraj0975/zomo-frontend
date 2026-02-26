import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect } from 'react';
import _map from 'lodash/map';
import ControlledCheckbox from '@/components/CheckBox';

const SelectDefaultField = ({ formik, loading }: any) => {
  const handleChange = (checked: any) => {
    const defaultFields = formik.values.report_fields;

    if (checked) {
      formik.setFieldValue(
        'report_fields',
        defaultFields.map((item: any) => ({
          ...item,
          isCheck: 1,
        }))
      );
    } else {
      formik.setFieldValue(
        'report_fields',
        defaultFields.map((item: any) => ({
          ...item,
          isCheck: 0,
        }))
      );
    }
  };

  useEffect(() => {
    const allChecked = _map(formik.values.report_fields, 'isCheck')?.every(
      (value) => value === 1
    );
    formik.setFieldValue('allow_check', allChecked ? 1 : 0);
  }, [formik.values.report_fields]);

  return (
    <Fragment>
      <Stack direction={'row'} gap={'24px'} alignItems={'center'}>
        <Typography fontWeight={500} color='var(--placeholder-text-color)'>
          Select Default Field
        </Typography>
        <ControlledCheckbox
          formik={formik}
          name='allow_check'
          label='Select All'
          tooltip={false}
          onClick={(event: any) => {
            formik.setFieldValue('allow_check', event.target.checked ? 1 : 0);
            handleChange(event.target.checked);
          }}
        />
      </Stack>
      <CheckBoxGroup
        list={formik.values.report_fields}
        onClick={(newList: any) =>
          formik.setFieldValue('report_fields', newList)
        }
        direction={'row'}
        width={'280px'}
        loading={loading}
      />
    </Fragment>
  );
};

export default SelectDefaultField;
