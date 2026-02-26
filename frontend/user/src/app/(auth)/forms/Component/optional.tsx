import { Fragment, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import _find from 'lodash/find';
import Input from '@/components/Input';
import { renderCard } from './common';
import ControlledCheckbox from '@/components/CheckBox';
import WithoutLoginzipVerification from '@/components/ZipPostalCodeVerification/WithoutLoginVerification';

const Optional = ({
  formik,
  orgId,
  userId,
  zipPostalCodeVerify,
  setZipPostalCodeVerify,
}: any) => {
  return (
    <Fragment>
      {renderCard(
        'Enter Information Below To Register',
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              label='Practice Name'
              type='text'
              name='pname'
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Input
              formik={formik}
              label='Office Phone'
              type='number'
              name='wphone'
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Input
              formik={formik}
              label='Fax Number'
              type='number'
              name='fax'
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              multiline
              height='auto'
              label='Office Address 1'
              type='text'
              name='address'
              required
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              multiline
              height='auto'
              label='Office Address 2'
              type='text'
              name='address2'
            />
          </Grid>
          <WithoutLoginzipVerification
            userId={userId}
            orgId={orgId}
            grid={{ xs: 12, sm: 6 }}
            required
            formik={formik}
            countryLabel='Home Country'
            stateLabel='Home State/Province'
            cityLabel='Home City'
            label='Home Zip/Postal Code'
            countryFieldName='country'
            stateFieldName='state'
            cityFieldName='city'
            zipPostalCodeFieldName='zip'
            countryId={formik?.values?.country?.id}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
          />
        </Fragment>
      )}

      {renderCard(
        'Login Information',
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              label='Username'
              type='text'
              name='username'
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Input
              formik={formik}
              label='Password'
              type='password'
              name='password'
              required
              isPassword
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Input
              formik={formik}
              label='Re-enter Password'
              type='password'
              name='confpassword'
              required
              isPassword
            />
          </Grid>
        </Fragment>
      )}

      <ControlledCheckbox
        formik={formik}
        textWrapStyle='auto'
        name='practice_contact'
        label='Please Contact My Practice To Discuss Personal Prevention Programs For My Patients.'
        tooltip={false}
        labelColor='#6B7280'
      />
    </Fragment>
  );
};

export default Optional;
