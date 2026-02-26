import { Fragment } from 'react';
import { bioData, LabelValueItem, renderCard } from './common';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _some from 'lodash/some';
import { Checksvg } from '@/images/login';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import ModalStyled from '@/components/Modal';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import MedicalPrescription_bro from '@/images/WithoutLogin/MedicalPrescription_bro';
import { useRouter } from 'next/navigation';
import RenderHTMLText from '@/components/HTMLText';
import moment from 'moment';
import { DATE_FORMATE } from '@common/constants/defaults';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Divider from '@mui/material/Divider';

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  h4 {
    margin: 0;
  }

  span p {
    display: contents;
    margin: 0 !important;
  }
`;
const Done = ({ formik, nextStepsDatas, bioMetricData }: any) => {
  const [openModal, setOpenModal] = useState(false);
  const router = useRouter();
  const selectedDiseases = _filter(nextStepsDatas?.diseaseList, (disease) =>
    _includes(formik?.values?.selected_disease, disease.id)
  );
  const selectedAgeActivities = _filter(
    nextStepsDatas?.ageActivitys,
    (activity) =>
      _map(formik?.values?.selected_age_options, 'id').includes(activity.id)
  );

  const selectedTobaccoOption = _find(nextStepsDatas?.tobaccoOption, {
    id: formik?.values?.tobacco_option,
  });

  const bio_data_field = [
    {
      name: 'Signature',
      FormikKey: formik?.values?.signature,
    },
    {
      id: '1',
      name: 'Height',
      FormikKey: `${formik?.values?.height_ft?.title || '-'} ${
        formik?.values?.height_in?.title || '-'
      }`,
    },
    {
      id: '2',
      name: 'Weight',
      FormikKey: formik?.values?.weight,
    },
    {
      id: '3',
      name: 'Blood Pressure',
      FormikKey: `Systolic : ${
        formik?.values?.systolic || '-'
      }${'  '}Diastolic : ${formik?.values?.diastolic || '-'}`, // Assuming you store systolic & diastolic separately
    },
    {
      id: '6',
      name: 'Blood Glucose',
      FormikKey: formik?.values?.blood_glucose,
      otherField: [
        {
          id: 1,
          value: 'A1C',
          FormikKey: formik?.values?.alc,
        },
        {
          // Test Type
          id: 2,
          value: 'Test Type',
          FormikKey: formik?.values?.test_type?.title,
        },
      ],
    },
    {
      id: '5',
      name: 'H D L Cholesterol',
      FormikKey: formik?.values?.hdl,
    },
    {
      id: '7',
      name: 'LDL Cholesterol',
      FormikKey: formik?.values?.ldl,
    },
    {
      id: '4',
      name: 'Total Cholesterol',
      FormikKey: formik?.values?.total_cholesterol,
    },
    {
      id: '8',
      name: 'Triglycerides',
      FormikKey: formik?.values?.triglycerides,
    },
    {
      id: '10',
      name: 'Waist Circumference',
      FormikKey: formik?.values?.waist,
    },
  ];
  const filteredBioData = _filter(
    bio_data_field,
    (item) =>
      item.name === 'Signature' ||
      _some(
        bioMetricData?.bio_data_field,
        (listItem) => listItem?.value === item?.name
      )
  );
  return (
    <Fragment>
      {renderCard(
        'Confirm Results',
        <Fragment>
          {_map(filteredBioData, (item: any, index: any) => {
            return (
              <Fragment key={index}>
                <Grid size={{ xs: 12, sm: 6 }} key={index}>
                  <LabelValueItem
                    label={item?.name}
                    value={item?.FormikKey || '-'}
                  />
                </Grid>
                {item?.name === 'Blood Glucose' &&
                  item?.otherField &&
                  _map(item?.otherField, (field, subindex) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={subindex}>
                      <LabelValueItem
                        label={field?.value}
                        value={field?.FormikKey || '-'}
                      />
                    </Grid>
                  ))}
              </Fragment>
            );
          })}
        </Fragment>
      )}
      {/* Diagnosed Disease */}
      {!_isEmpty(selectedDiseases) &&
        renderCard(
          'Diagnosed Disease',
          <Fragment>
            {_map(selectedDiseases, (disease, index) => (
              <Grid size={{ xs: 12 }} key={index}>
                <Stack
                  direction='row'
                  spacing={1}
                  alignItems='center'
                  justifyContent='flex-start'
                >
                  <Checksvg />
                  <Typography
                    color='var(--color-sidebar-border)'
                    fontSize='1rem'
                    fontWeight={400}
                  >
                    {disease?.title}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Fragment>
        )}

      {!_isEmpty(selectedAgeActivities) &&
        renderCard(
          'Age/Gender Appropriate Preventative Care',
          <Fragment>
            {_map(selectedAgeActivities, (activity, index) => {
              const selectedData = _find(formik?.values?.selected_age_options, {
                id: activity?.id,
              });

              return (
                <Grid size={{ xs: 12 }} key={index} mt={1}>
                  <Stack direction='row' spacing={1.5}>
                    <Checksvg />
                    <Grid
                      container
                      spacing={{
                        xs: 1,
                        sm: 1,
                        md: 1.5,
                      }}
                      width='100%'
                    >
                      {/* Title */}
                      <Grid size={{ xs: 12 }}>
                        <Typography
                          color='var(--color-sidebar-border)'
                          fontSize='1rem'
                          fontWeight={500}
                          lineHeight='24px'
                        >
                          {activity?.title}
                        </Typography>
                      </Grid>

                      {/* Divider */}
                      <Grid size={{ xs: 12 }}>
                        <Divider
                          sx={{
                            backgroundColor: 'var(--color-sidebar-border)',
                            width: '100%',
                            height: '1px',
                          }}
                        />
                      </Grid>

                      {/* Date */}
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <LabelValueItem
                          label='Date'
                          value={selectedData?.date || '-'}
                        />
                      </Grid>

                      {/* Physician Name */}
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <LabelValueItem
                          label='Physician Name'
                          value={selectedData?.physician_name || '-'}
                        />
                      </Grid>

                      {/* Physician Signature */}
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <LabelValueItem
                          label='Physician Signature'
                          value={selectedData?.physician_signature || '-'}
                        />
                      </Grid>
                    </Grid>
                  </Stack>
                </Grid>
              );
            })}
          </Fragment>
        )}

      {selectedTobaccoOption &&
        renderCard(
          'Physician Tobacco Use Verification',
          <Fragment>
            <Stack direction='column' gap={1}>
              <Typography
                color='var(--color-icon-button-svg)'
                fontSize='0.875rem'
                fontWeight={400}
              >
                I Hereby Certify That
              </Typography>
              <Typography
                color='var(--color-sidebar-border)'
                fontSize='1rem'
                fontWeight={400}
              >
                {selectedTobaccoOption?.value}
              </Typography>
            </Stack>
          </Fragment>
        )}

      <Text
        alignItems='center'
        display='flex'
        justifyContent='center'
        mt={{ xs: 1.5, sm: 2, md: 3 }}
      >
        <RenderHTMLText
          text={nextStepsDatas?.formText}
          sx={{
            textAlign: 'center',
          }}
        />
      </Text>
    </Fragment>
  );
};

export default Done;
