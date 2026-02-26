import Input from '@/components/Input';
import { useTranslation } from '@/contexts/LangContext';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { FormikProps, useFormik } from 'formik';
import { useEffect } from 'react';
import SelectBox from '@/components/SelectBox';
import { challengeCheckList } from '@common/mocks/challenges';
import Button from '@/components/Button';
import { BUTTON_TYPE, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import Grid from '@mui/material/Grid';
import * as Yup from 'yup';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { DeleteSvg } from '@/images/module';
import _size from 'lodash/size';
import styled from '@emotion/styled';
import { deleteCommitmentPoint } from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useParams } from 'next/navigation';
import { useApiQueries } from '@/api';

interface CommitmentProps {
  label: string;
  value: any[];
  name: string;
  formik: FormikProps<any>;
}

const CommitmentStack = styled(Stack)`
  width: 100%;
  border-radius: 8px;
  background: var(--body-background-color);
  border: 1px solid var(--input-border-color);
  justify-content: center;
  align-items: center;
`;

const CommitmentPoints = ({
  label,
  value: formikValue,
  formik,
  name,
}: CommitmentProps) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    commitmentpoint: Yup.array().test(
      'is-same',
      'Commitment level already exist',
      (value, context) => {
        const { level_value, level_type } = context.parent;
        const payload = {
          level_value,
          level_type: level_type?.id,
        };
        const find = _find(value, payload);
        if (find) {
          return false;
        }
        return true;
      }
    ),
    level_value: Yup.number().required('Value is required'),
    level_type: Yup.object().required('Type is required'),
  });

  const cpformik = useFormik({
    initialValues: {
      commitmentpoint: EMPTY_ARRAY,
      level_value: NULL,
      level_type: challengeCheckList.checkpointtype[0],
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const payload = {
        level_value: values.level_value && parseInt(values.level_value),
        level_type: values?.level_type?.id,
      };
      formik.setFieldValue(name, [...formikValue, payload]);
      cpformik.resetForm();
    },
  });

  useEffect(() => {
    if (formik.values[name]) {
      cpformik.setFieldValue('commitmentpoint', formik.values[name]);
    }
  }, [formik.values[name]]);

  const handleDelete = async (index: number, item: any) => {
    const newValue = formikValue.filter((_, i) => i !== index);
    formik.setFieldValue(name, newValue);
    if (item.id) {
      const res = await deleteCommitmentPoint(deleteQuery, {
        id: item.id,
        challenge_id: formik.values.challenge_id,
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
            name='level_value'
            label='Value'
            type='number'
            minValue={0}
          />
          <SelectBox
            list={challengeCheckList.checkpointtype}
            formik={cpformik}
            name={`level_type`}
            value={cpformik?.values?.level_type}
            label='Type'
            optionKey='name'
            disableClearable
            mb={'0'}
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            minwidth={'fit-content'}
            height={56}
            onClick={cpformik.handleSubmit}
            text={'Add commitment levels'}
            padding={'6px 15px'}
          />
        </Stack>
        {cpformik?.touched?.commitmentpoint &&
          cpformik?.errors?.commitmentpoint && (
            <Typography mb={5} color='var(--error-text-color)'>
              {t(cpformik?.errors?.commitmentpoint as string)}
            </Typography>
          )}
      </Stack>

      {_size(formikValue) > 0 && (
        <Grid container spacing={'24px'}>
          {_map(formikValue, (item: any, index: number) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={index}>
              <Stack
                direction={'row'}
                gap={'24px'}
                alignItems={'center'}
                justifyContent={'space-between'}
              >
                <Typography color={'var(--placeholder-text-color)'}>
                  {t('Commitment Level') + ' ' + (index + 1)}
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
                <CommitmentStack>
                  <Typography variant='caption'>{item.level_value}</Typography>
                </CommitmentStack>
                <CommitmentStack>
                  <Typography variant='caption'>{item.level_type}</Typography>
                </CommitmentStack>
              </Stack>
            </Grid>
          ))}
        </Grid>
      )}
    </Stack>
  );
};

export default CommitmentPoints;
