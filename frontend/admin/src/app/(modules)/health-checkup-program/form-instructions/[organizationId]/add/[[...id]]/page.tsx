'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';

// Common Components
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import Input from '@/components/Input';
import SingleButton from '@/components/CheckBox/singleButton';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { formInstructionsAdd } from '@/utils/breadcrumbList';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import {
  setSelectedCheckList,
  getCheckListIds,
} from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationDetails } from '@/redux/slices/commonSlice';
import { setFormInstructionsListRefetch } from '@/redux/slices/healthCheckupProgramSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import DeleteIcon from '@mui/icons-material/Delete';

const EditFormInstructions = () => {
  const params = useParams<{ organizationId: string; id: string[] }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const formInstructionId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );
  const { organizationDetails } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Form Instructions',
    formInstructionsAdd(
      formInstructionId ? 'Edit Form Instruction' : 'Add Form Instruction'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    programSelection: healthCheckupProgramCheckList?.formInstructions?.add,
    isLogo: false,
    formsFaxNumber: EMPTY_STRING,
    dateRange:
      healthCheckupProgramCheckList?.formInstructions
        ?.dateRangeForCompletion[1],
    uniqueForEachForm: [
      {
        id: 1,
        label: 'Physician Form',
        key: 'pf',
        startDate: NULL,
        endDate: NULL,
        faxDate: NULL,
        faxDateLabel: 'Physician',
      },
      {
        id: 2,
        label: 'Dental Visit Form',
        key: 'dvf',
        startDate: NULL,
        endDate: NULL,
        faxDate: NULL,
        faxDateLabel: 'Dental',
      },
      {
        id: 3,
        label: 'Optometrist Visit Form',
        key: 'ovf',
        startDate: NULL,
        endDate: NULL,
        faxDate: NULL,
        faxDateLabel: 'Optometrist',
      },
      {
        id: 4,
        label: 'Tobacco Affidavit Form',
        key: 'ta',
        startDate: NULL,
        endDate: NULL,
        faxDate: NULL,
        faxDateLabel: 'Tobacco',
      },
    ],
    startDate: NULL,
    endDate: NULL,
    faxDate: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-checkup/form-instructions/get-one',
        {
          id: formInstructionId,
          company_id: organizationId,
        }
      );
      if (response?.data?.success) {
        formik.setFieldValue(
          'programSelection',
          setSelectedCheckList(
            healthCheckupProgramCheckList?.formInstructions?.add,
            response?.data?.data?.program_selection
          )
        );
        formik.setFieldValue(
          'isLogo',
          response?.data?.data?.is_logo === 1 ? true : false
        );
        formik.setFieldValue(
          'formsFaxNumber',
          response?.data?.data?.fax_number || EMPTY_STRING
        );
        formik.setFieldValue(
          'dateRange',
          _find(
            healthCheckupProgramCheckList?.formInstructions
              ?.dateRangeForCompletion,
            { value: response?.data?.data?.date_range }
          )
        );
        if (response?.data?.data?.date_range === 1) {
          formik.setFieldValue(
            'uniqueForEachForm',
            _map(formik?.values?.uniqueForEachForm, (item: any) => {
              return {
                ...item,
                startDate: setDatePickerFormat(
                  response?.data?.data[`${item?.key}_start_date`]
                ),
                endDate: setDatePickerFormat(
                  response?.data?.data[`${item?.key}_end_date`]
                ),
                faxDate: setDatePickerFormat(
                  response?.data?.data[`${item?.key}_fax_date`]
                ),
              };
            })
          );
        } else {
          formik.setFieldValue(
            'startDate',
            setDatePickerFormat(response?.data?.data?.start_date)
          );
          formik.setFieldValue(
            'endDate',
            setDatePickerFormat(response?.data?.data?.end_date)
          );
          formik.setFieldValue(
            'faxDate',
            setDatePickerFormat(response?.data?.data?.fax_date)
          );
        }
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    if (formInstructionId) setDefaultValue();
    dispatch(setOrganizationDetails(organizationId, getOneQuery));
  }, []);

  const validationSchema = Yup.object().shape({
    uniqueForEachForm: Yup.array().when('dateRange', (condition, schema) =>
      condition[0]?.value === 1
        ? Yup.array().of(
            Yup.object().shape({
              startDate: Yup.date()
                .required('Please select beginning date.')
                .test(
                  'is-before-endDate',
                  'Start date must be before end date',
                  (value, context) => {
                    const { endDate } = context.parent;
                    if (endDate && value) {
                      return moment(value).isSameOrBefore(moment(endDate));
                    }
                    return true;
                  }
                ),
              endDate: Yup.date()
                .required('Please select end date.')
                .test(
                  'is-after-startDate',
                  'End date must be after start date',
                  (value, context) => {
                    const { startDate } = context.parent;
                    if (startDate && value) {
                      return moment(value).isSameOrAfter(moment(startDate));
                    }
                    return true;
                  }
                ),
              faxDate: Yup.date()
                .required('Please select fax date.')
                .test(
                  'is-after-endDate',
                  'Fax date must be after end date',
                  (value, context) => {
                    const { endDate } = context.parent;
                    if (endDate && value) {
                      return moment(value).isSameOrAfter(moment(endDate));
                    }
                    return true;
                  }
                ),
            })
          )
        : schema.notRequired()
    ),
    startDate: Yup.date().when('dateRange', (condition, schema) =>
      condition[0]?.value === 2
        ? schema
            .required('Please select beginning date.')
            .test(
              'is-before-endDate',
              'Start date must be before end date',
              (value, context) => {
                const { endDate } = context.parent;
                if (endDate && value) {
                  return moment(value).isSameOrBefore(moment(endDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
    endDate: Yup.date().when('dateRange', (condition, schema) =>
      condition[0]?.value === 2
        ? schema
            .required('Please select end date.')
            .test(
              'is-after-startDate',
              'End date must be after start date',
              (value, context) => {
                const { startDate } = context.parent;
                if (startDate && value) {
                  return moment(value).isSameOrAfter(moment(startDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
    faxDate: Yup.date().when('dateRange', (condition, schema) =>
      condition[0]?.value === 2
        ? schema
            .required('Please select fax date.')
            .test(
              'is-after-endDate',
              'Fax date must be after end date',
              (value, context) => {
                const { endDate } = context.parent;
                if (endDate && value) {
                  return moment(value).isSameOrAfter(moment(endDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
  });

  const formik: any = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const programSelection = getCheckListIds(values?.programSelection);
      if (!programSelection)
        return errorToast(
          'Please select at least one option from program selection.'
        );
      setButtonLoading(true);
      const setUniqueForEachForm: any = {};
      if (values?.dateRange?.value === 1) {
        _map(values?.uniqueForEachForm, (item: any) => {
          setUniqueForEachForm[`${item?.key}_start_date`] = item?.startDate
            ? passDateFormatInRequest(item?.startDate)
            : NULL;
          setUniqueForEachForm[`${item?.key}_end_date`] = item?.endDate
            ? passDateFormatInRequest(item?.endDate)
            : NULL;
          setUniqueForEachForm[`${item?.key}_fax_date`] = item?.faxDate
            ? passDateFormatInRequest(item?.faxDate)
            : NULL;
        });
      }
      try {
        const response: any = await addUpdateQuery(
          formInstructionId
            ? '/health-checkup/form-instructions/update'
            : '/health-checkup/form-instructions/create',
          {
            id: formInstructionId ? formInstructionId : UNDEFINED,
            company_id: organizationId,
            program_selection: programSelection,
            is_logo: values?.isLogo ? 1 : 0,
            fax_number: values?.formsFaxNumber,
            date_range: values?.dateRange?.value,
            start_date:
              values?.dateRange?.value === 2 && values?.startDate
                ? passDateFormatInRequest(values.startDate)
                : NULL,
            end_date:
              values?.dateRange?.value === 2 && values?.endDate
                ? passDateFormatInRequest(values.endDate)
                : NULL,
            fax_date:
              values?.dateRange?.value === 2 && values?.faxDate
                ? passDateFormatInRequest(values.faxDate)
                : NULL,
            ...setUniqueForEachForm,
          },
          formInstructionId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            formInstructionId
              ? 'Form instruction has been updated successfully.'
              : 'Form instruction has been created successfully.'
          );
          dispatch(setFormInstructionsListRefetch(true));
          return router.push(
            `/health-checkup-program/form-instructions${
              tableFilter?.formInstructions || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Form Instructions' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Form Customization</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={formInstructionId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/health-checkup-program/form-instructions${
                      tableFilter?.formInstructions || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Stack direction='row' spacing={2} marginBottom={2.5}>
          <Box minWidth={115}>
            <Typography
              fontSize={18}
              color='var(--color-button-background-alt)'
            >
              Organization :
            </Typography>
          </Box>
          <Box width='100%'>
            <Typography fontSize={18}>
              {organizationDetails?.company_name}
            </Typography>
          </Box>
        </Stack>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <CheckBoxGroupButtons
            label='Program Selection'
            list={formik?.values?.programSelection}
            onClick={(newList: any) =>
              formik.setFieldValue('programSelection', newList)
            }
            marginBottom={2.5}
          />
          <SingleButton
            title={`Please check to enable the PDF forms to display the organization's logo.`}
            checked={formik?.values?.isLogo}
            onClick={() =>
              formik.setFieldValue('isLogo', !formik?.values?.isLogo)
            }
            marginBottom={1.2}
          />
          <Input
            formik={formik}
            type='text'
            name='formsFaxNumber'
            label='Forms Fax Number'
            marginBottom={30}
          />
          <Typography variant='h2' fontSize={18} marginBottom={2.5}>
            Date Range for Completion :
          </Typography>
          <RadioGroupButtons
            label='Date Range'
            list={
              healthCheckupProgramCheckList?.formInstructions
                ?.dateRangeForCompletion
            }
            checked={formik?.values?.dateRange}
            onClick={(value: any) => formik.setFieldValue('dateRange', value)}
            marginBottom={2.5}
          />
          {formik?.values?.dateRange?.value === 1 ? (
            <Box>
              <Typography
                color='var(--color-button-background-alt)'
                marginBottom={1}
              >
                Note: Enter dates only for selected program(s).
              </Typography>
              {_map(
                formik?.values?.uniqueForEachForm,
                (item: any, index: number) => (
                  <Box
                    key={index}
                    marginBottom={
                      index !== _size(formik?.values?.uniqueForEachForm) - 1
                        ? 1
                        : 0
                    }
                  >
                    <Typography fontSize={18} fontWeight={600} marginBottom={1}>
                      {item?.label}
                    </Typography>
                    <Box
                      display='flex'
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      gap={2}
                    >
                      <Grid container columnSpacing={2.5} width='100%'>
                        <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                          <DatePicker
                            formik={formik}
                            label='Beginning Date'
                            name={`uniqueForEachForm[${index}].startDate`}
                            value={
                              formik?.values?.uniqueForEachForm[index]
                                ?.startDate
                            }
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              formik?.touched?.uniqueForEachForm &&
                              formik?.touched?.uniqueForEachForm[index]
                                ?.startDate
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              formik?.errors?.uniqueForEachForm &&
                              formik?.errors?.uniqueForEachForm[index]
                                ?.startDate
                            }
                            maxDate={setDatePickerFormat(
                              formik?.values?.uniqueForEachForm[index]?.endDate
                            )}
                            marginBottom={15}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                          <DatePicker
                            formik={formik}
                            label='End Date'
                            name={`uniqueForEachForm[${index}].endDate`}
                            value={
                              formik?.values?.uniqueForEachForm[index]?.endDate
                            }
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              formik?.touched?.uniqueForEachForm &&
                              formik?.touched?.uniqueForEachForm[index]?.endDate
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              formik?.errors?.uniqueForEachForm &&
                              formik?.errors?.uniqueForEachForm[index]?.endDate
                            }
                            minDate={setDatePickerFormat(
                              formik?.values?.uniqueForEachForm[index]
                                ?.startDate
                            )}
                            marginBottom={15}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                          <DatePicker
                            formik={formik}
                            label={`${formik?.values?.uniqueForEachForm[index]?.faxDateLabel} Fax Date`}
                            name={`uniqueForEachForm[${index}].faxDate`}
                            value={
                              formik?.values?.uniqueForEachForm[index]?.faxDate
                            }
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              formik?.touched?.uniqueForEachForm &&
                              formik?.touched?.uniqueForEachForm[index]?.faxDate
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              formik?.errors?.uniqueForEachForm &&
                              formik?.errors?.uniqueForEachForm[index]?.faxDate
                            }
                            minDate={setDatePickerFormat(
                              formik?.values?.uniqueForEachForm[index]?.endDate
                            )}
                            marginBottom={15}
                          />
                        </Grid>
                      </Grid>
                      <Button
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='Clear'
                        backgroundColor='var(--color-button-background-alt)'
                        borderColor='var(--color-button-background-alt)'
                        onClick={() => {
                          formik.setFieldValue(
                            `uniqueForEachForm[${index}].startDate`,
                            NULL
                          );
                          formik.setFieldValue(
                            `uniqueForEachForm[${index}].endDate`,
                            NULL
                          );
                          formik.setFieldValue(
                            `uniqueForEachForm[${index}].faxDate`,
                            NULL
                          );
                        }}
                        width={75}
                        marginTop={12}
                      />
                    </Box>
                  </Box>
                )
              )}
            </Box>
          ) : (
            <Box>
              <Typography marginBottom={1.25}>Date Picker</Typography>
              <Box
                display='flex'
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                gap={2}
              >
                <Grid container columnSpacing={2.5} width='100%'>
                  <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                    <DatePicker
                      formik={formik}
                      name='startDate'
                      label='Beginning Date'
                      maxDate={setDatePickerFormat(formik?.values?.endDate)}
                      marginBottom={15}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                    <DatePicker
                      formik={formik}
                      name='endDate'
                      label='End Date'
                      minDate={setDatePickerFormat(formik?.values?.startDate)}
                      marginBottom={15}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                    <DatePicker
                      formik={formik}
                      name='faxDate'
                      label='Fax Date'
                      minDate={setDatePickerFormat(formik?.values?.endDate)}
                      marginBottom={15}
                    />
                  </Grid>
                </Grid>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Clear'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  onClick={() => {
                    formik.setFieldValue('startDate', NULL);
                    formik.setFieldValue('endDate', NULL);
                    formik.setFieldValue('faxDate', NULL);
                  }}
                  width={75}
                  marginTop={12}
                />
              </Box>
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  EditFormInstructions,
  modulesAccess?.healthCheckupProgram?.formInstructions?.edit
);
