// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _find from 'lodash/find';
import _get from 'lodash/get';
import _size from 'lodash/size';

// Common Components
import {
  BUTTON_VARIANT_TYPE,
  PAGINATION_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { Form, StatusSectionStyled } from '@/styles/common';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { setDateFormat } from '@common/helpers/date';

// Utils
import { hraQuestionsList } from '@common/mocks/hraAndEha';

// Redux
import { useSelector, RootState } from '@/redux/store';

const Filters = ({
  userDetails,
  activeQuestion,
  handleAssessmentChange,
  buttonLoading,
  reportDatesListLoading,
  reportDatesList,
  setSelectedDate,
  refresh,
}: any) => {
  const router = useRouter();

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [initialValues] = useState<any>({
    reportDate: NULL,
    selection: NULL,
  });

  useEffect(() => {
    formik.setFieldValue(
      'selection',
      _find(hraQuestionsList, { id: activeQuestion }) || NULL
    );
  }, [activeQuestion]);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      //
    },
  });

  const handleChange = (value: any, field: string) => {
    if (field === 'Selection')
      return handleAssessmentChange(PAGINATION_TYPE.PREVIOUS, value?.id);
  };

  return (
    <Box>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>User Assessment</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          {activeQuestion > 1 && (
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Previous'
                backgroundColor='var(--color-button-background-primary-opacity)'
                borderColor='var(--color-button-background-primary-opacity)'
                textColor='var(--color-icon-file-check)'
                onClick={() => handleAssessmentChange(PAGINATION_TYPE.PREVIOUS)}
                width={100}
              />
            </Box>
          )}
          {activeQuestion < 6 && (
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Next'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={() => handleAssessmentChange(PAGINATION_TYPE.NEXT)}
                loading={buttonLoading}
                width={75}
              />
            </Box>
          )}
          <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/hra/assessment${
                    tableFilter?.hraAssessments || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Box>
        </Grid>
      </Grid>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Stack
          direction='row'
          alignItems='center'
          flexWrap='wrap'
          gap={1.3}
          marginBottom={3.7}
        >
          {_size(reportDatesList) > 0 && (
            <Box>
              <SelectBox
                list={reportDatesList}
                formik={formik}
                name='reportDate'
                placeHolder='-Select Report Date-'
                label='Report Date:'
                onChange={(newValue: any) => {
                  refresh(newValue?.title);
                  setSelectedDate(newValue);
                }}
                optionKey='title'
                loading={reportDatesListLoading}
                width={220}
              />
            </Box>
          )}
          <Box>
            <SelectBox
              list={hraQuestionsList}
              formik={formik}
              name='selection'
              label='Selection:'
              onChange={(newValue: string | null) =>
                handleChange(newValue, 'Selection')
              }
              optionKey='title'
              width={220}
              disableClearable
            />
          </Box>
        </Stack>
      </Form>
      <Box marginBottom={3.7}>
        <Typography marginBottom={1.25}>
          Name: 
          <Typography variant='caption'>{userDetails?.first_name}</Typography>
        </Typography>
        <Typography marginBottom={1.25}>
          Report Date: 
          <Typography variant='caption'>
            {formik?.values?.reportDate?.title ||
              _get(reportDatesList, '[0].title', setDateFormat(moment()))}
          </Typography>
        </Typography>
      </Box>
    </Box>
  );
};

export default Filters;
