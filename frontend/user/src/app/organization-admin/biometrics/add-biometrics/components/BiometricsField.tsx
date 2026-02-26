import { useTranslation } from '@/contexts/LangContext';
import { FormikProps, useFormik } from 'formik';
import React, { Fragment } from 'react';
import SelectBox from '@/components/SelectBox';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import Button from '@/components/Button';
import * as Yup from 'yup';
import _map from 'lodash/map';
import styled from '@emotion/styled';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import { DeleteSvg } from '@/images/module';
import Grid from '@mui/material/Grid';

const StyledAccordion = styled(Accordion)`
  padding: 12px 20px;
  background-color: var(--module-card-back-color) !important;
  color: var(--card-text-color) !important;
  box-shadow: none !important;
  border-radius: 8px !important;

  &:before {
    display: none;
  }

  &.Mui-expanded {
    margin: 0 !important;
  }
`;

const biometricsSettingsMockData = {
  biometric_list: NULL,
  test1_start_date: NULL,
  test1_end_date: NULL,
  start_range_male: NULL,
  end_range_male: NULL,
  test2_start_date: NULL,
  test2_end_date: NULL,
  start_range_female: NULL,
  end_range_female: NULL,
  is_optional: NULL,
  is_optional_type: NULL,
  graph_low_start: NULL,
  graph_low_end: NULL,
  graph_mod_start: NULL,
  graph_mod_end: NULL,
  graph_high_start: NULL,
  graph_high_end: NULL,
  graph_vhigh_start: NULL,
  graph_vhigh_end: NULL,
};

const biometricsOptionsList = [
  { id: 3, name: 'Total Cholesterol' },
  { id: 4, name: 'HDL Cholesterol' },
  { id: 5, name: 'Blood Glucose' },
  { id: 6, name: 'LDL Cholesterol' },
  { id: 7, name: 'Triglycerides' },
  { id: 8, name: 'Body Mass Index' },
  { id: 9, name: 'Blood Pressure - Systolic' },
  { id: 10, name: 'Blood Pressure - Diastolic' },
  { id: 11, name: 'A1C' },
  { id: 13, name: 'Waist Circumference' },
];

const BiometricsField = ({ formik }: { formik: FormikProps<any> }) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [expanded, setExpanded] = React.useState<string | number | null>();

  const optionalTypeList = [
    {
      id: 1,
      name: 'AND',
    },
    {
      id: 2,
      name: 'OR',
    },
  ];

  const handleAddBiometric = (values: any) => {
    const payload = {
      ...biometricsSettingsMockData,
      biometric_list: values.biometric_list?.['id'],
    };
    formik.setFieldValue('org_biomatrics', [
      ...formik.values.org_biomatrics,
      payload,
    ]);
    bformik.resetForm();
  };

  const bformik = useFormik({
    initialValues: {
      biometric_list: NULL,
    },
    validationSchema: Yup.object().shape({
      biometric_list: Yup.object().required('Biometric is required'),
    }),
    onSubmit: handleAddBiometric,
  });

  const handleAccordionChange = (
    event: React.SyntheticEvent,
    isExpanded: boolean,
    panel: string | number
  ) => {
    const target = event.target as HTMLInputElement;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'SPAN' ||
        target.tagName === 'LABEL')
    ) {
      return;
    }
    setExpanded(isExpanded ? panel : null);
  };

  const handleDeleteBiometric = (index: string) => {
    const filteredBiometrics = _filter(
      formik.values.org_biomatrics,
      (row, i: string) => {
        return i !== index;
      }
    );

    formik.setFieldValue('org_biomatrics', filteredBiometrics);
  };

  return (
    <Fragment>
      <Typography variant='body2' fontWeight={500}>
        {t('Biometrics')}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} gap={'24px'}>
        <SelectBox
          list={biometricsOptionsList}
          formik={bformik}
          name={`biometric_list`}
          label='Select Biometrics'
          optionKey='name'
          required
          mb={'0'}
          maxWidth={isMobile ? '100%' : '300px'}
        />
        <Button
          type={BUTTON_TYPE.SUBMIT}
          text='Add Biometric'
          onClick={bformik.handleSubmit}
          formik={formik}
          effect='progress'
          minwidth={isMobile ? '100%' : 'fit-content'}
          height={56}
        />
      </Stack>

      {_map(formik.values.org_biomatrics, (row, index) => (
        <StyledAccordion
          expanded={expanded === index}
          onChange={(event, expanded) =>
            handleAccordionChange(event, expanded, index)
          }
        >
          <AccordionSummary
            sx={{ padding: '0px' }}
            expandIcon={
              <Stack gap={'14px'} direction={'row'}>
                {expanded && expanded === row.index ? (
                  <RemoveIcon />
                ) : (
                  <AddIcon />
                )}
              </Stack>
            }
          >
            <Stack
              gap={'16px'}
              direction={'row'}
              alignItems={'center'}
              width={'100%'}
              justifyContent={'space-between'}
            >
              <Typography fontWeight={500}>
                {t(
                  _find(biometricsOptionsList, { id: row.biometric_list })
                    ?.name || ''
                )}
              </Typography>
              <IconButton
                onClick={() => handleDeleteBiometric(index)}
                sx={{
                  width: '32px',
                  height: '32px',
                  marginRight: '8px',
                }}
              >
                <DeleteSvg fillColor='#F1416C' />
              </IconButton>
            </Stack>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              padding: '0px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <Stack gap={'16px'} direction={'row'} justifyContent={'end'}>
              <SelectBox
                list={biometricsOptionsList}
                formik={formik}
                name={`org_biomatrics[${index}].is_optional`}
                value={row.is_optional}
                label='Select Alternative'
                optionKey='name'
                required
                mb={'0'}
                maxWidth={isMobile ? '100%' : '300px'}
              />
              <SelectBox
                list={optionalTypeList}
                formik={formik}
                name={`org_biomatrics[${index}].is_optional_type`}
                value={row.is_optional_type}
                label='Type'
                optionKey='name'
                required
                mb={'0'}
                maxWidth={isMobile ? '100%' : '300px'}
              />
            </Stack>
            <Grid container spacing={'24px'}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Grid container spacing={'24px'}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack gap={'16px'}>
                      <Typography
                        variant='body2'
                        fontWeight={500}
                        color={'var(--placeholder-text-color)'}
                      >
                        {t('Test 1')}
                      </Typography>
                      <Stack
                        direction={{ sm: 'column', md: 'row' }}
                        gap={{ xs: '16px', md: '24px' }}
                      >
                        <DatePicker
                          formik={formik}
                          name={`org_biomatrics[${index}].test1_start_date`}
                          value={row.test1_start_date}
                          label='Start Date'
                          maxDate={formik.values.end_date}
                          required
                        />
                        <DatePicker
                          formik={formik}
                          name={`org_biomatrics[${index}].test1_end_date`}
                          value={row.test1_end_date}
                          minDate={formik.values.start_date}
                          label='End Date'
                          required
                        />
                      </Stack>
                      <Typography
                        variant='body2'
                        fontWeight={500}
                        color={'var(--placeholder-text-color)'}
                      >
                        {t('Acceptable Range For Men')}
                      </Typography>
                      <Stack
                        direction={{ sm: 'column', md: 'row' }}
                        gap={{ xs: '16px', md: '24px' }}
                      >
                        <Input
                          formik={formik}
                          name={`org_biomatrics[${index}].start_range_male`}
                          value={row.start_range_male}
                          type='number'
                          label='Start Range'
                          minValue={0}
                          maxValue={999}
                        />
                        <Input
                          formik={formik}
                          name={`org_biomatrics[${index}].end_range_male`}
                          value={row.end_range_male}
                          type='number'
                          label='End Range'
                          minValue={0}
                          maxValue={999}
                        />
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack gap={'16px'}>
                      <Typography
                        variant='body2'
                        fontWeight={500}
                        color={'var(--placeholder-text-color)'}
                      >
                        {t('Test 2')}
                      </Typography>
                      <Stack
                        direction={{ sm: 'column', md: 'row' }}
                        gap={{ xs: '16px', md: '24px' }}
                      >
                        <DatePicker
                          formik={formik}
                          name={`org_biomatrics[${index}].test2_start_date`}
                          value={row.test2_start_date}
                          label='Start Date'
                          maxDate={formik.values.end_date}
                          required
                        />
                        <DatePicker
                          formik={formik}
                          name={`org_biomatrics[${index}].test2_end_date`}
                          value={row.test2_end_date}
                          minDate={formik.values.start_date}
                          label='End Date'
                          required
                        />
                      </Stack>
                      <Typography
                        variant='body2'
                        fontWeight={500}
                        color={'var(--placeholder-text-color)'}
                      >
                        {t('Acceptable Range For Women')}
                      </Typography>
                      <Stack
                        direction={{ sm: 'column', md: 'row' }}
                        gap={{ xs: '16px', md: '24px' }}
                      >
                        <Input
                          formik={formik}
                          name={`org_biomatrics[${index}].start_range_female`}
                          value={row.start_range_female}
                          type='number'
                          label='Start Range'
                          minValue={0}
                          maxValue={999}
                        />
                        <Input
                          formik={formik}
                          name={`org_biomatrics[${index}].end_range_female`}
                          value={row.end_range_female}
                          type='number'
                          label='End Range'
                          minValue={0}
                          maxValue={999}
                        />
                      </Stack>
                    </Stack>
                  </Grid>
                </Grid>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Stack gap={'16px'}>
                  <Typography
                    variant='body2'
                    fontWeight={500}
                    color={'var(--placeholder-text-color)'}
                  >
                    {t('Range For Graph')}
                  </Typography>
                  <Grid container spacing={'14px'}>
                    <Grid size={{ xs: 12, sm: 4 }} alignContent={'center'}>
                      <Typography fontWeight={500}>{t('Low Range')}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_low_start`}
                        value={row.graph_low_start}
                        label='Start Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_low_end`}
                        value={row.graph_low_end}
                        label='End Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                  </Grid>
                  <Grid container spacing={'14px'}>
                    <Grid size={{ xs: 12, sm: 4 }} alignContent={'center'}>
                      <Typography fontWeight={500}>{t('Mod Range')}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_mod_start`}
                        value={row.graph_mod_start}
                        label='Start Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_mod_end`}
                        value={row.graph_mod_end}
                        label='End Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                  </Grid>
                  <Grid container spacing={'14px'}>
                    <Grid size={{ xs: 12, sm: 4 }} alignContent={'center'}>
                      <Typography fontWeight={500}>
                        {t('High range')}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_high_start`}
                        value={row.graph_high_start}
                        label='Start Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_high_end`}
                        value={row.graph_high_end}
                        label='End Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                  </Grid>
                  <Grid container spacing={'14px'}>
                    <Grid size={{ xs: 12, sm: 4 }} alignContent={'center'}>
                      <Typography fontWeight={500}>
                        {t('Very high range')}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_vhigh_start`}
                        value={row.graph_vhigh_start}
                        label='Start Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Input
                        formik={formik}
                        name={`org_biomatrics[${index}].graph_vhigh_end`}
                        value={row.graph_vhigh_end}
                        label='End Range'
                        type='number'
                        minValue={0}
                        maxValue={999}
                        required
                      />
                    </Grid>
                  </Grid>
                </Stack>
              </Grid>
            </Grid>
          </AccordionDetails>
        </StyledAccordion>
      ))}
    </Fragment>
  );
};

export default BiometricsField;
