import Input from '@/components/Input';
import { useTranslation } from '@/contexts/LangContext';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { FormikProps, useFormik } from 'formik';
import { useEffect } from 'react';
import SelectBox from '@/components/SelectBox';
import { challengeCheckList } from '@common/mocks/challenges';
import Button from '@/components/Button';
import { BUTTON_TYPE, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import * as Yup from 'yup';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { DeleteSvg } from '@/images/module';
import _size from 'lodash/size';
import styled from '@emotion/styled';
import { deleteCheckPoint } from '@/redux/actions/oragnizationActions/Challenges';
import { useParams } from 'next/navigation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';

interface CheckPointProps {
  label: string;
  value: any[];
  name: string;
  formik: FormikProps<any>;
}

const CheckpointStack = styled(Stack)`
  width: 100%;
  border-radius: 8px;
  background: var(--body-background-color);
  border: 1px solid var(--input-border-color);
  justify-content: center;
  align-items: center;
`;

const CheckPointValue = ({
  label,
  value: formikValue,
  formik,
  name,
}: CheckPointProps) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const validationSchema = Yup.object().shape({
    weekStep: Yup.array().test(
      'is-same',
      'Checkpoint already exists',
      (value, context) => {
        const { checkpointvalue, checkpointtype, checkpointdays } =
          context.parent;
        const payload = {
          checkpointvalue,
          checkpointtype: checkpointtype?.id,
          checkpointdays,
        };
        const find = _find(value, payload);
        if (find) {
          return false;
        }
        return true;
      }
    ),
    checkpointvalue: Yup.number().required('Value is required'),
    checkpointtype: Yup.object().required('Type is required'),
    checkpointdays: Yup.number().required('Days is required'),
  });

  const cpformik = useFormik({
    initialValues: {
      weekStep: EMPTY_ARRAY,
      checkpointvalue: NULL,
      checkpointtype: challengeCheckList.checkpointtype[0],
      checkpointdays: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const payload = {
        checkpointvalue:
          values.checkpointvalue && parseInt(values.checkpointvalue),
        checkpointdays:
          values.checkpointdays && parseInt(values.checkpointdays),
        checkpointtype: values?.checkpointtype?.id,
      };
      formik.setFieldValue(name, [...formikValue, payload]);
      cpformik.resetForm();
    },
  });

  useEffect(() => {
    if (formik.values[name]) {
      cpformik.setFieldValue('weekStep', formik.values[name]);
    }
  }, [formik.values[name]]);

  const handleDelete = async (index: number, item: any) => {
    const newValue = formikValue.filter((_, i) => i !== index);
    formik.setFieldValue(name, newValue);
    if (item.id) {
      const res = await deleteCheckPoint(deleteQuery, {
        id: item.id,
        schedule_id: editId,
      });
      if (res?.success) {
        successToast(res?.message);
      } else {
        serverErrorToast(res);
      }
    }
  };

  return (
    <Stack gap={'8px'}>
      <Stack gap={'8px'} width={{ md: '50%' }}>
        <Typography color={'var(--placeholder-text-color)'}>
          {t(label)}
        </Typography>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
          height={'auto'}
        >
          <Input
            formik={cpformik}
            name='checkpointvalue'
            label='Value'
            type='number'
            minValue={0}
          />
          <SelectBox
            list={challengeCheckList.checkpointtype}
            formik={cpformik}
            name={`checkpointtype`}
            value={cpformik?.values?.checkpointtype}
            label='Type'
            optionKey='name'
            disableClearable
            mb={'0'}
          />
          <Input
            formik={cpformik}
            name='checkpointdays'
            label='Days'
            type='number'
            minValue={0}
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            onClick={cpformik.handleSubmit}
            minwidth={'fit-content'}
            padding={'6px 15px'}
            height={56}
            text={'Add Check Point'}
          />
        </Stack>
        {cpformik?.touched?.weekStep && cpformik?.errors?.weekStep && (
          <Typography mb={5} color='var(--error-text-color)'>
            {t(cpformik?.errors?.weekStep as string)}
          </Typography>
        )}
      </Stack>

      {_size(formikValue) > 0 && (
        <Grid container spacing={'24px'}>
          {_map(formikValue, (item: any, index: number) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
              <Stack
                direction={'row'}
                gap={'24px'}
                alignItems={'center'}
                justifyContent={'space-between'}
              >
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('Checkpoint') + ' ' + (index + 1)}
                </Typography>
                <IconButton
                  onClick={() => handleDelete(index, item)}
                  sx={{
                    width: '40px',
                    height: '40px',
                  }}
                >
                  <DeleteSvg fillColor='#F1416C' />
                </IconButton>
              </Stack>
              <Stack direction='row' gap={'24px'} key={index} height={56}>
                <CheckpointStack>
                  <Typography variant='caption'>
                    {item.checkpointvalue}
                  </Typography>
                </CheckpointStack>
                <CheckpointStack>
                  <Typography variant='caption'>
                    {t(
                      _find(challengeCheckList.checkpointtype, {
                        id: item.checkpointtype,
                      })?.name || ''
                    )}
                  </Typography>
                </CheckpointStack>
                <CheckpointStack>
                  <Typography variant='caption'>
                    {item.checkpointdays}
                  </Typography>
                </CheckpointStack>
              </Stack>
            </Grid>
          ))}
        </Grid>
      )}
    </Stack>
  );
};

export default CheckPointValue;
