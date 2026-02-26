import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import React, { Fragment } from 'react';
import _every from 'lodash/every';
import { addHttpURL } from '@common/helpers/defaults';

const SSOPopup = ({ formik }: any) => {
  const checkSSO = () => {
    let allChecked = _every(
      formik?.values?.ssoOptions,
      (item: any) => item.isCheck === 1
    );
    return !allChecked;
  };
  return (
    <Fragment>
      <CheckBoxGroup
        list={formik?.values?.ssoOptions}
        onClick={(newList: any) => formik.setFieldValue('ssoOptions', newList)}
      />
      {checkSSO() && (
        <Fragment>
          <TextFormatter
            formik={formik}
            name={`sso_dtext`}
            value={formik?.values?.sso_dtext}
            placeholder='Dynamic Text'
          />
          <Input
            formik={formik}
            name='sso_dlink'
            label='Dynamic Link'
            required
            onBlur={() => {
              formik.setFieldValue(
                'sso_dlink',
                addHttpURL(formik.values?.sso_dlink)
              );
            }}
          />
        </Fragment>
      )}
    </Fragment>
  );
};

export default SSOPopup;
