import { FormikProps } from 'formik';
import React, { Fragment } from 'react';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import _map from 'lodash/map';
import RadioButton from '@/components/RadioButton';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';

const ProgramStructure = ({ formik }: { formik: FormikProps<any> }) => {
  const bioProgramCheckLists = [
    {
      key: 'is_based',
      name: 'Consider results without a first year test value.',
      isCheck: formik.values.is_based,
    },
    {
      key: 'is_hire',
      name: 'Based on hire date.',
      isCheck: formik.values.is_hire,
    },
  ];

  const selectRequiredRadio = [
    {
      name: 'Users need to have X out of Y biometrics in range by Test 2.',
      value: 0,
    },
    ...(formik.values.is_based === 0
      ? [
          {
            name: 'Minimum % improvement for X out of Y biometrics by Test 2.',
            value: 1,
          },
          {
            name: 'Minimum improvement for X out of Y biometrics by Test 2.',
            value: 4,
          },
        ]
      : []),
    {
      name: 'Minimum improvement in classification categories.',
      value: 2,
    },
    ...(formik.values.is_based === 0
      ? [{ name: 'Minimum category improvement.', value: 3 }]
      : []),
  ];

  const classificationsRadio = [
    { name: 'Low risk', value: 0 },
    { name: 'Modrate risk', value: 1 },
    { name: 'High risk', value: 2 },
    { name: 'Very High risk', value: 3 },
  ];

  return (
    <Fragment>
      <CheckBoxGroup
        list={bioProgramCheckLists}
        onClick={(newList: any) => {
          _map(newList, (item) => {
            formik.setFieldValue(item.key, item?.isCheck);
          });
        }}
      />
      {formik.values.is_hire === 1 && (
        <DatePicker
          formik={formik}
          name='is_hire_date'
          label='Enter Hire Date'
        />
      )}
      <RadioButton
        formik={formik}
        list={selectRequiredRadio}
        name='qualifie_type'
        label={'Select Requirements'}
        size={'small'}
        rowDirection={true}
      />

      <Input
        formik={formik}
        name='is_required'
        label='Required Biometric(s)'
        type='number'
        minValue={0}
      />
      {(formik.values.qualifie_type === 1 ||
        formik.values.qualifie_type === 4) && (
        <Input
          formik={formik}
          name='option'
          label={
            formik.values.qualifie_type === 1
              ? 'Enter Minimum %'
              : 'Enter Minimum'
          }
          type='number'
          minValue={0}
        />
      )}
      {formik.values.qualifie_type === 2 && (
        <RadioButton
          formik={formik}
          list={classificationsRadio}
          name='option1'
          label={'Select Classification'}
          size={'small'}
          rowDirection={true}
        />
      )}
      {formik.values.qualifie_type === 3 && (
        <Input
          formik={formik}
          name='category_option'
          label='Minimum # Of Categories To Improve'
          type='number'
          minValue={0}
        />
      )}
    </Fragment>
  );
};

export default ProgramStructure;
