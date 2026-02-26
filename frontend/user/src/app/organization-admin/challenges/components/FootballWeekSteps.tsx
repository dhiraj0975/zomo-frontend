import Input from '@/components/Input';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { FormikProps } from 'formik';
import React from 'react';
import Grid from '@mui/material/Grid';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import { getOrdinalSuffix } from '@common/helpers/defaults';

interface FootballWeekStepsProps {
  label: string;
  value: any[];
  name: string;
  formik: FormikProps<any>;
  addButton?: boolean;
}

const FootballWeekSteps = ({
  label,
  value,
  formik,
  name,
  addButton = true,
}: FootballWeekStepsProps) => {
  const { t } = useTranslation();

  const addMoreWeeks = () => {
    const newValue = [
      ...value,
      { week_steps: 0, days_week: 0, week_no: _size(value) + 1 },
    ];
    formik.setFieldValue(name, newValue);
  };

  return (
    <Stack gap={'16px'}>
      <Grid container columnSpacing={'24px'} rowSpacing={'16px'}>
        {_map(value, (item, index) => {
          return (
            <Grid size={{ xs: 12, md: 6, lg: 6 }} key={index}>
              <Typography color={'var(--placeholder-text-color)'} mb={'14px'}>
                {`${getOrdinalSuffix(index + 1)} ${t(label)}`}
              </Typography>
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
                height={'auto'}
                alignItems={'center'}
              >
                <Input
                  formik={formik}
                  name={`${name}[${index}].week_steps`}
                  value={item.week_steps}
                  onChange={(newValue: any) => {
                    formik.setFieldValue(
                      `${name}[${index}].week_steps`,
                      newValue
                    );
                  }}
                  label='Steps Per Day'
                  type='number'
                  minValue={0}
                />
                <Input
                  formik={formik}
                  name={`${name}[${index}].days_week`}
                  value={item.days_week}
                  onChange={(newValue: any) => {
                    formik.setFieldValue(
                      `${name}[${index}].days_week`,
                      newValue
                    );
                  }}
                  label='Days Per Week'
                  type='number'
                  minValue={0}
                  maxValue={7}
                />
              </Stack>
            </Grid>
          );
        })}
      </Grid>
      {addButton && (
        <Button
          type={BUTTON_TYPE.BUTTON}
          minwidth={'fit-content'}
          height={56}
          onClick={addMoreWeeks}
          text={'Add More Weeks'}
          padding={'6px 15px'}
        />
      )}
    </Stack>
  );
};

export default FootballWeekSteps;
