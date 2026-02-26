'use client';

// Libraries
import { useState, useEffect, useMemo, Fragment } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _compact from 'lodash/compact';
import _join from 'lodash/join';
import _find from 'lodash/find';
import _some from 'lodash/some';

// Common Components
import Button from '@/components/Button';
import TextFormatter from '@/components/TextFormatter';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import DynamicGroupButtons from '@/components/CheckBox/dynamicGroupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import AddCommonActivityModal from './addCommonActivityModal';
import AddAgeGroupModal from './addAgeGroupModal';
import AddPreventativeCareModal from './addPreventativeCareModal';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { formInstructionsPhysician } from '@/utils/breadcrumbList';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import {
  setSelectedCheckList,
  getCheckListIds,
  convertArrayToString,
  convertStringToArray,
} from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationDetails } from '@/redux/slices/commonSlice';
import { setFormInstructionsListRefetch } from '@/redux/slices/healthCheckupProgramSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const Physician = () => {
  const params = useParams<{
    organizationId: string;
    formInstructionId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const formInstructionId = params?.formInstructionId
    ? parseInt(params?.formInstructionId)
    : NULL;

  const { userRole }: any = useAuth();
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );
  const { organizationDetails } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Form Instructions', formInstructionsPhysician);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [ageGroupModal, setAgeGroupModal] = useState(false);
  const [addCommonActivityModal, setAddCommonActivityModal] = useState(false);
  const [addPreventativeCareModal, setAddPreventativeCareModal] =
    useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState({
    coverPageText: EMPTY_STRING,
    optionalSections:
      healthCheckupProgramCheckList?.formInstructions?.physician
        ?.optionalSections,
    biometricsOption:
      healthCheckupProgramCheckList?.formInstructions?.physician
        ?.biometricsOption[0],
    biometrics:
      healthCheckupProgramCheckList?.formInstructions?.physician?.biometrics,
    diseasesList: EMPTY_ARRAY,
    diseasesIds: EMPTY_ARRAY,
    preventativeCareList: EMPTY_ARRAY,
    preventativeCareIds: EMPTY_ARRAY,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-checkup/form-instructions/get-one',
        {
          id: formInstructionId,
          company_id: organizationId,
          form_type: 'Physician',
        }
      );
      if (response?.data?.success) {
        formik.setFieldValue(
          'diseasesList',
          response?.data?.data?.diseases_list
        );
        formik.setFieldValue(
          'diseasesIds',
          convertStringToArray(response?.data?.data?.disease_ids)
        );
        formik.setFieldValue(
          'preventativeCareList',
          response?.data?.data?.preventative_care_list
        );
        formik.setFieldValue(
          'preventativeCareIds',
          convertStringToArray(response?.data?.data?.aas_form_prog)
        );
        formik.setFieldValue(
          'coverPageText',
          response?.data?.data?.physician_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'optionalSections',
          setSelectedCheckList(
            healthCheckupProgramCheckList?.formInstructions?.physician
              ?.optionalSections,
            response?.data?.data?.optionalpage
          )
        );
        formik.setFieldValue(
          'biometricsOption',
          _find(
            healthCheckupProgramCheckList?.formInstructions?.physician
              ?.biometricsOption,
            { value: response?.data?.data?.bio_option }
          )
        );
        formik.setFieldValue(
          'biometrics',
          setSelectedCheckList(
            healthCheckupProgramCheckList?.formInstructions?.physician
              ?.biometrics,
            response?.data?.data?.bio_data_field
          )
        );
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
    if (!organizationId || !formInstructionId) {
      setLoading(true);
      return errorToast('Organization and form instruction id is required.');
    }
    setDefaultValue();
    dispatch(setOrganizationDetails(organizationId, getOneQuery));
  }, []);

  const checkRequiredOptionSections = (values: any) => {
    const optionalSections = _map(
      _filter(values.optionalSections, { isCheck: 1 }),
      'key'
    );
    const biometricsSelection = _map(
      _filter(values.biometrics, { isCheck: 1 }),
      'key'
    );
    const hasHeight = _includes(biometricsSelection, '1');
    const hasWeight = _includes(biometricsSelection, '2');
    const diseasesSelection = convertArrayToString(values.diseasesIds);
    const unselectedAgeGroups = _filter(
      values.preventativeCareList,
      (group) =>
        !_some(group.activity_list, (list) =>
          _includes(values.preventativeCareIds, list?.age_activity_id)
        )
    );
    if (_includes(optionalSections, '2') && _size(biometricsSelection) === 0) {
      errorToast('Please select at least one option from biometrics section.');
      return true;
    }
    if (_includes(optionalSections, '2') && hasHeight !== hasWeight) {
      const missing = hasHeight ? 'weight' : 'height';
      errorToast(`Please select ${missing} from biometrics section.`);
      return true;
    }
    if (
      _includes(optionalSections, '5') &&
      _size(values.diseasesList) !== 0 &&
      !diseasesSelection
    ) {
      errorToast('Please select at least one option from diseases section.');
      return true;
    }
    if (_includes(optionalSections, '3') && _size(unselectedAgeGroups) > 0) {
      errorToast(
        'Please select at least one option from each age group section.'
      );
      return true;
    }

    return false;
  };

  const formik: any = useFormik({
    initialValues,
    onSubmit: async (values) => {
      if (checkRequiredOptionSections(values)) return;
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-checkup/form-instructions/update',
          {
            id: formInstructionId,
            company_id: organizationId,
            physician_text: values.coverPageText,
            optionalpage: getCheckListIds(values.optionalSections),
            bio_option: values.biometricsOption?.value,
            bio_data_field: getCheckListIds(values.biometrics),
            disease_ids: convertArrayToString(values.diseasesIds),
            aas_form_prog: convertArrayToString(values.preventativeCareIds),
          },
          'put'
        );
        if (response?.data?.success) {
          successToast(
            'Physician form customization has been saved successfully.'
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

  const optionalSectionsIds = useMemo(
    () =>
      _map(_filter(formik?.values?.optionalSections, { isCheck: 1 }), 'key'),
    [formik?.values?.optionalSections]
  );

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <AddAgeGroupModal
        openModal={ageGroupModal}
        toggle={() => setAgeGroupModal(!ageGroupModal)}
      />
      <AddCommonActivityModal
        openModal={addCommonActivityModal}
        toggle={() => setAddCommonActivityModal(!addCommonActivityModal)}
      />
      {addPreventativeCareModal && (
        <AddPreventativeCareModal
          organizationId={organizationId}
          openModal={addPreventativeCareModal}
          toggle={() => setAddPreventativeCareModal(!addPreventativeCareModal)}
          gerNewPreventativeCareList={(newList: any) =>
            formik.setFieldValue('preventativeCareList', newList)
          }
        />
      )}
      <Meta title='Form Customization' description='' />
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
                text='Save'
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
          <TextFormatter
            formik={formik}
            name='coverPageText'
            label='Cover Page Text'
            marginBottom={2}
          />
          <CheckBoxGroupButtons
            label='Optional Sections'
            list={formik?.values?.optionalSections}
            onClick={(newList: any) =>
              formik.setFieldValue('optionalSections', newList)
            }
            marginBottom={2.5}
          />
          {_includes(optionalSectionsIds, '2') && (
            <Box>
              <RadioGroupButtons
                label='Biometrics Option'
                list={
                  healthCheckupProgramCheckList?.formInstructions?.physician
                    ?.biometricsOption
                }
                checked={formik?.values?.biometricsOption}
                onClick={(value: any) =>
                  formik.setFieldValue('biometricsOption', value)
                }
                marginBottom={2.5}
              />
              <CheckBoxGroupButtons
                label='Biometrics'
                list={formik?.values?.biometrics}
                onClick={(newList: any) =>
                  formik.setFieldValue('biometrics', newList)
                }
                marginBottom={2.5}
              />
            </Box>
          )}
          {_includes(optionalSectionsIds, '5') && (
            <Fragment>
              <DynamicGroupButtons
                selected={formik?.values?.diseasesIds}
                label='Diseases'
                list={formik?.values?.diseasesList}
                onClick={(newList: any) =>
                  formik.setFieldValue('diseasesIds', newList)
                }
                marginBottom={
                  _size(formik?.values?.diseasesList) === 0 ? 1.125 : 2.5
                }
              />
              {_size(formik?.values?.diseasesList) === 0 && (
                <Typography marginBottom={2.5}>
                  No Standard of Cares are selected for this Disease Type
                </Typography>
              )}
            </Fragment>
          )}
          {_includes(optionalSectionsIds, '3') && (
            <Box>
              <Grid
                container
                alignItems='center'
                spacing={2}
                marginBottom={2.5}
              >
                <Grid size={{ xs: 6, sm: 6, md: 3, lg: 3 }}>
                  <Typography fontSize={18} fontWeight={600}>
                    Preventative Care
                  </Typography>
                </Grid>
                {_includes([ROLE.SUPER_ADMIN], userRole) && (
                  <Grid
                    className='flex-justify-flex-end'
                    size={{ xs: 6, sm: 6, md: 9, lg: 9 }}
                    gap={1.3}
                    sx={StatusSectionStyled}
                  >
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Manage A/G Group'
                      onClick={() => setAgeGroupModal(!ageGroupModal)}
                      width={165}
                    />
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Manage A/G Common Activity'
                      onClick={() =>
                        setAddCommonActivityModal(!addCommonActivityModal)
                      }
                      width={240}
                    />
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Add'
                      onClick={() =>
                        setAddPreventativeCareModal(!addPreventativeCareModal)
                      }
                      width={75}
                    />
                  </Grid>
                )}
              </Grid>
              <Grid container spacing={2} rowSpacing={4}>
                {_map(
                  formik?.values?.preventativeCareList,
                  (list: any, index: number) => {
                    let listSize = _size(formik?.values?.preventativeCareList);
                    return (
                      <Grid
                        size={{
                          xs: 12,
                          sm: 12,
                          md: 6,
                          lg: listSize <= 2 ? 6 : 4,
                        }}
                        key={index}
                      >
                        <DynamicGroupButtons
                          selected={formik?.values?.preventativeCareIds}
                          label={list?.group_type_title}
                          list={list?.activity_list}
                          useKeyForSelect='age_activity_id'
                          onClick={(newList: any) =>
                            formik.setFieldValue('preventativeCareIds', newList)
                          }
                        />
                      </Grid>
                    );
                  }
                )}
              </Grid>
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  Physician,
  modulesAccess?.healthCheckupProgram?.formInstructions?.physician
);
