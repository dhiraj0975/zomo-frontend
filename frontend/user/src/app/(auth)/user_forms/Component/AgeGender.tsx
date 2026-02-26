import React from 'react';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _findIndex from 'lodash/findIndex';
import _cloneDeep from 'lodash/cloneDeep';
import _some from 'lodash/some';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import Typography from '@mui/material/Typography';
import CardStyled from '@/components/Card';
import Input from '@/components/Input';
import TextFieldStyled from '@/components/DatePicker';
import { getDateFormat } from '@common/helpers/date';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const AgeGender = ({ ageData, formik }: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const updateSelectedOption = (id: any, field: any, value: any) => {
    let selectedOptions =
      _cloneDeep(formik?.values?.selected_age_options) || [];

    const existingOptionIndex = _findIndex(selectedOptions, { id });

    if (existingOptionIndex > -1) {
      if (field === 'date') {
        value = getDateFormat(value);
      }

      selectedOptions[existingOptionIndex][field] = value;
    } else {
      selectedOptions.push({
        id,
        date:
          field === 'date'
            ? getDateFormat(value)
            : getDateFormat(formik.values[`date_${id}`]) || '',
        physician_name:
          field === 'physician_name'
            ? value
            : formik.values[`physician_name_${id}`] || '',
        physician_signature:
          field === 'physician_signature'
            ? value
            : formik.values[`physician_signature_${id}`] || '',
      });
    }

    formik.setFieldValue('selected_age_options', selectedOptions);
  };

  return (
    <>
      <Typography
        color='var(--primary-button-background-color)'
        fontSize='1.125rem'
        fontWeight={600}
        mb={1.75}
      >
        {ageData?.title}
      </Typography>
      <Typography variant='body2' color='#6B7280' fontWeight={400} mt={0}>
        {ageData?.formText}
      </Typography>

      <Grid container spacing={2} mt={1}>
        <Grid size={{ xs: 12 }}>
          {_map(ageData?.ageActivitys, (item: any) => (
            <CardStyled
              backgroundColor={'var(--body-background-color)'}
              mb={16}
              p={isMobile ? '0.8rem' : '1.5rem'}
              radius={isMobile ? 4 : 12}
              key={item?.id}
            >
              <CheckBoxGroup
                padding='0 7px 0 0.8rem'
                mb={1}
                list={[
                  {
                    key: item?.id,
                    name: item?.title,
                    isCheck: _some(
                      formik.values?.selected_age_options,
                      (option: any) => option.id === item?.id
                    )
                      ? 1
                      : 0,
                  },
                ]}
                onClick={(updatedList) => {
                  const selectedId = updatedList[0].key;
                  let selectedOptions =
                    _cloneDeep(formik.values?.selected_age_options) || [];

                  const existingOptionIndex = _findIndex(selectedOptions, {
                    id: selectedId,
                  });

                  if (existingOptionIndex > -1) {
                    selectedOptions.splice(existingOptionIndex, 1);
                  } else {
                    const newOption = {
                      id: selectedId,
                      date: formik.values[`date_${item?.id}`]
                        ? getDateFormat(formik.values[`date_${item?.id}`])
                        : '',
                      physician_name:
                        formik.values[`physician_name_${item?.id}`] || '',
                      physician_signature:
                        formik.values[`physician_signature_${item?.id}`] || '',
                    };
                    selectedOptions.push(newOption);
                  }

                  formik.setFieldValue('selected_age_options', selectedOptions);
                }}
              />
              <Grid
                container
                spacing={{
                  xs: 1,
                  sm: 1.5,
                  md: 1.8,
                }}
              >
                <Grid
                  size={{
                    xs: 12,
                    sm: 12,
                    md: 6,
                  }}
                >
                  <TextFieldStyled
                    formik={formik}
                    name={`date_${item?.id}`}
                    label='Select Date'
                    disableFuture={true}
                    onChange={(e: any) => {
                      if (e && e.target) {
                        formik.handleChange(e);
                        updateSelectedOption(item?.id, 'date', e.target.value);
                      } else {
                        formik.setFieldValue(`date_${item?.id}`, e);
                        updateSelectedOption(item?.id, 'date', e);
                      }
                    }}
                  />
                </Grid>
                <Grid
                  size={{
                    xs: 12,
                    sm: 12,
                    md: 6,
                  }}
                >
                  <Input
                    formik={formik}
                    label='Physician Name'
                    type='text'
                    name={`physician_name_${item?.id}`}
                    onChange={(e: any) => {
                      if (e && e.target) {
                        formik.handleChange(e);
                        updateSelectedOption(
                          item?.id,
                          'physician_name',
                          e.target.value
                        );
                      } else {
                        formik.setFieldValue(`physician_name_${item?.id}`, e);
                        updateSelectedOption(item?.id, 'physician_name', e);
                      }
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Input
                    formik={formik}
                    label='Physician Signature'
                    type='text'
                    name={`physician_signature_${item?.id}`}
                    onChange={(e: any) => {
                      if (e && e.target) {
                        formik.handleChange(e);
                        updateSelectedOption(
                          item?.id,
                          'physician_signature',
                          e.target.value
                        );
                      } else {
                        formik.setFieldValue(
                          `physician_signature_${item?.id}`,
                          e
                        );
                        updateSelectedOption(
                          item?.id,
                          'physician_signature',
                          e
                        );
                      }
                    }}
                  />
                </Grid>
              </Grid>
            </CardStyled>
          ))}
        </Grid>
      </Grid>
    </>
  );
};

export default AgeGender;
