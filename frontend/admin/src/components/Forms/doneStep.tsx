// Libraries
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _noop from 'lodash/noop';
import _find from 'lodash/find';
import _sortBy from 'lodash/sortBy';
import _some from 'lodash/some';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';

// Utils
import { EMPTY_FIELD, EMPTY_STRING } from '@common/constants/defaults';
import {
  DATA_MANAGER_FORM_ID,
  DATA_MANAGER_FORM_STEP_TYPE,
} from '@common/constants/form';
import { setDateFormat } from '@common/helpers/date';

const DoneStep = ({
  formik,
  physicianFormShowFields,
  setStepType,
  currentFormType,
  tobaccoList,
  physicianUser,
}: any) => {
  useEffect(() => {
    if (currentFormType) {
      if (currentFormType === DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM)
        return setStepType(DATA_MANAGER_FORM_STEP_TYPE[8]);
      if (
        currentFormType ===
        DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM
      )
        return setStepType(DATA_MANAGER_FORM_STEP_TYPE[9]);
      setStepType(DATA_MANAGER_FORM_STEP_TYPE[7]);
    }
  }, []);

  const hasField = (id: number) => _includes(physicianFormShowFields, id);

  const commonFormList = [
    {
      title: 'Healthcare Provider Name',
      value: `${formik?.values?.firstName} ${formik?.values?.lastName}`,
    },
    {
      title: 'Office Phone',
      value: formik?.values?.officePhone || EMPTY_FIELD,
    },
    {
      title: 'Email',
      value: formik?.values?.email || EMPTY_FIELD,
    },
    ...(physicianUser
      ? [
          {
            title: 'Signature',
            value: formik?.values?.signature || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(1)
      ? [
          {
            title: 'Height',
            foot: formik?.values?.heightFoot?.id || EMPTY_FIELD,
            inch: formik?.values?.heightInch?.id || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(2)
      ? [{ title: 'Weight', value: formik?.values?.weight || EMPTY_FIELD }]
      : []),
    ...(hasField(3)
      ? [
          {
            title: 'Blood Pressure',
            systolic: formik?.values?.systolic || EMPTY_FIELD,
            diastolic: formik?.values?.diastolic || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(6)
      ? [
          {
            title: 'Blood Glucose',
            value: formik?.values?.bloodGlucose || EMPTY_FIELD,
          },
          {
            title: 'Test Type',
            value: formik?.values?.testType?.title || EMPTY_FIELD,
          },
          { title: 'A1C', value: formik?.values?.a1c || EMPTY_FIELD },
        ]
      : []),
    ...(hasField(5)
      ? [
          {
            title: 'HDL Cholesterol',
            value: formik?.values?.hdl || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(7)
      ? [
          {
            title: 'LDL Cholesterol',
            value: formik?.values?.ldl || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(4)
      ? [
          {
            title: 'Total Cholesterol',
            value: formik?.values?.totalCholesterol || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(8)
      ? [
          {
            title: 'Triglycerides',
            value: formik?.values?.triglycerides || EMPTY_FIELD,
          },
        ]
      : []),
    ...(hasField(10)
      ? [
          {
            title: 'Waist Circumference',
            value: formik?.values?.waistCircumference || EMPTY_FIELD,
          },
        ]
      : []),
  ];

  const dentistFormList = [
    {
      title: 'Patient First Visit Date',
      value: formik?.values?.confirmDateOfVisitFirstTime
        ? setDateFormat(formik?.values?.confirmDateOfVisitFirstTime)
        : EMPTY_FIELD,
    },
    {
      title: 'Patient Second Visit Date',
      value: formik?.values?.confirmDateOfVisitSecondTime
        ? setDateFormat(formik?.values?.confirmDateOfVisitSecondTime)
        : EMPTY_FIELD,
    },
    {
      title: 'Office Phone',
      value: formik?.values?.officePhone || EMPTY_FIELD,
    },
    {
      title: 'Healthcare Provider Name',
      value: `${formik?.values?.firstName} ${formik?.values?.lastName}`,
    },
    {
      title: 'Email',
      value: formik?.values?.email,
    },
  ];

  const optometristFormList = [
    {
      title: 'Patient Was Seen On',
      value: setDateFormat(formik?.values?.confirmDateOfVisit),
    },
    {
      title: 'Office Phone',
      value: formik?.values?.officePhone || EMPTY_FIELD,
    },
    {
      title: 'Healthcare Provider Name',
      value: `${formik?.values?.firstName} ${formik?.values?.lastName}`,
    },
    {
      title: 'Email',
      value: formik?.values?.email,
    },
  ];

  const ageGenderFormList = [
    {
      title: 'Healthcare Provider Name',
      value: `${formik?.values?.firstName} ${formik?.values?.lastName}`,
    },
    {
      title: 'Office Phone',
      value: formik?.values?.officePhone || EMPTY_FIELD,
    },
    {
      title: 'Email',
      value: formik?.values?.email,
    },
  ];

  const ageGenderListing = _filter(formik?.values?.ageGenderList, {
    isCheck: 1,
  });

  const setConfirmResults: any = () => {
    if (
      _includes(
        [
          DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM,
          DATA_MANAGER_FORM_ID.BIOMETRIC_SCREENING_FORM,
        ],
        currentFormType
      )
    ) {
      return commonFormList;
    } else if (currentFormType === DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM) {
      return dentistFormList;
    } else if (
      currentFormType ===
      DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM
    ) {
      return optometristFormList;
    } else {
      return ageGenderFormList;
    }
  };

  const getMultipleValue = (item: any) => {
    const isBloodPressure = item?.title === 'Blood Pressure';
    const values = isBloodPressure
      ? [
          { label: 'Systolic', value: item?.systolic },
          { label: 'Diastolic', value: item?.diastolic },
        ]
      : [
          { label: 'ft', value: item?.foot },
          { label: 'in', value: item?.inch },
        ];

    return (
      <Box
        display='flex'
        flexDirection={{ md: 'row', sm: 'column', xs: 'column' }}
        alignItems='center'
        gap={2}
      >
        {_map(values, ({ label, value }, index) => (
          <Box minWidth={100} key={index}>
            <Typography
              key={label}
              fontSize={16}
              fontWeight={400}
              color='var(--color-common-text)'
            >
              {label}: {value}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  };

  const setThanksSectionContent = () => {
    const defaultContent1 =
      'Your Patient Will Be Notified That This Form Has Been Completed With A Notification That They Can Login To View Their Information.';
    const defaultContent2 = 'Press Submit To Complete this Form.';

    const alternativeContent1 =
      'Your patient will be notified of their results.';
    const alternativeContent2 =
      'Press Submit to just enter Biometric details without registration.';

    if (
      _includes(
        [
          DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM,
          DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM,
        ],
        currentFormType
      )
    ) {
      return { content1: alternativeContent1, content2: alternativeContent2 };
    }

    return { content1: defaultContent1, content2: defaultContent2 };
  };

  const sortedFormList = _sortBy(setConfirmResults(), (item) => {
    const possibleValues = [
      item.value,
      item.foot,
      item.inch,
      item.systolic,
      item.diastolic,
    ];

    // Check if at least one value is NOT EMPTY_FIELD
    const hasValue = _some(possibleValues, (val) => val && val !== EMPTY_FIELD);

    return hasValue ? 0 : 1; // Move empty fields to the end
  });

  const confirmResults =
    _size(ageGenderListing) > 0 ||
    formik?.values?.physicianVerification ||
    !physicianUser;
  const ageGenderPreventativeCare =
    formik?.values?.physicianVerification || !physicianUser;
  const physicianVerification = !physicianUser;

  return (
    <Box>
      <Box
        marginBottom={confirmResults ? 3.8 : 0}
        paddingBottom={confirmResults ? 3.8 : 0}
        borderBottom={
          confirmResults ? '1px solid var(--color-input-text-border)' : 'none'
        }
      >
        <Typography fontSize={22} fontWeight={600} marginBottom={2.5}>
          {physicianUser ? 'Confirm Biometric' : 'Confirm Results'}
        </Typography>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {_map(sortedFormList, (item: any, index: number) => (
            <Stack
              className='last-child-margin-bottom'
              direction='row'
              spacing={2}
              key={index}
              marginBottom={2}
            >
              <Box minWidth={{ md: 300, sm: 200, xs: 150 }}>
                <Typography fontSize={16} fontWeight={600}>
                  {item?.title}
                </Typography>
              </Box>
              {_includes(['Blood Pressure', 'Height'], item?.title) ? (
                getMultipleValue(item)
              ) : (
                <Box className='word-break-content'>
                  <Typography
                    fontSize={16}
                    fontWeight={400}
                    color='var(--color-common-text)'
                  >
                    {item?.value}
                  </Typography>
                </Box>
              )}
            </Stack>
          ))}
        </Box>
      </Box>
      {_size(ageGenderListing) > 0 && (
        <Box
          marginBottom={ageGenderPreventativeCare ? 3.8 : 0}
          paddingBottom={ageGenderPreventativeCare ? 3.8 : 0}
          borderBottom={
            ageGenderPreventativeCare
              ? '1px solid var(--color-input-text-border)'
              : 'none'
          }
        >
          <Typography
            fontSize={22}
            fontWeight={600}
            lineHeight={'30px'}
            marginBottom={2.5}
          >
            Age/Gender Appropriate Preventative Care
          </Typography>
          {_map(ageGenderListing, (item, index) => (
            <Box
              className='.last-child-margin-bottom'
              key={index}
              marginBottom={2}
            >
              <Stack direction='row' alignItems='center'>
                <Box>
                  <Typography fontSize={16} fontWeight={600}>
                    <SingleButton checked={true} onClick={_noop} />
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    fontSize={16}
                    fontWeight={400}
                    color='var(--color-common-text)'
                  >
                    {item?.title}
                  </Typography>
                </Box>
              </Stack>
              <Grid container spacing={2} marginLeft={4.5} marginTop={1.25}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Typography color='var(--color-common-text)' marginBottom={1}>
                    Date
                  </Typography>
                  <Typography
                    fontSize={16}
                    fontWeight={400}
                    color='var(--color-common-text)'
                  >
                    {setDateFormat(item?.date) || EMPTY_FIELD}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Typography color='var(--color-common-text)' marginBottom={1}>
                    Physician Name
                  </Typography>
                  <Typography
                    fontSize={16}
                    fontWeight={400}
                    color='var(--color-common-text)'
                  >
                    {item?.physicianName || EMPTY_FIELD}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Typography color='var(--color-common-text)' marginBottom={1}>
                    Physician Signature
                  </Typography>
                  <Typography
                    fontSize={16}
                    fontWeight={400}
                    color='var(--color-common-text)'
                  >
                    {item?.physicianSignature || EMPTY_FIELD}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          ))}
        </Box>
      )}
      {formik?.values?.physicianVerification && (
        <Box
          marginBottom={physicianVerification ? 3.8 : 0}
          paddingBottom={physicianVerification ? 3.8 : 0}
          borderBottom={
            physicianVerification
              ? '1px solid var(--color-input-text-border)'
              : 'none'
          }
        >
          <Typography
            fontSize={22}
            fontWeight={600}
            lineHeight={'30px'}
            marginBottom={2.5}
          >
            Physician Tobacco Use Verification
          </Typography>
          <Box maxWidth={{ lg: '90%', xl: '80%' }}>
            <Stack
              className='.last-child-margin-bottom'
              direction='row'
              spacing={2}
              marginBottom={2}
            >
              <Box minWidth={{ md: 300, sm: 200, xs: 150 }}>
                <Typography fontSize={16} fontWeight={600}>
                  I Hereby Certify That
                </Typography>
              </Box>
              <Box>
                <Typography
                  fontSize={16}
                  fontWeight={400}
                  color='var(--color-common-text)'
                >
                  {_find(tobaccoList, {
                    id: formik?.values?.physicianVerification,
                  })?.value || EMPTY_STRING}
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Box>
      )}
      {!physicianUser && (
        <Box>
          <Typography
            fontSize={22}
            fontWeight={600}
            lineHeight={'30px'}
            marginBottom={2.5}
          >
            Thank You For Your Submission
          </Typography>
          <Typography marginBottom={1.5}>
            {setThanksSectionContent().content1}
          </Typography>
          <Typography>{setThanksSectionContent().content2}</Typography>
        </Box>
      )}
    </Box>
  );
};

export default DoneStep;
