'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { questionOptionAdd } from '@/utils/breadcrumbList';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  hraQuestionsList,
  hraQuestionTypeList,
  hraQuestionShowToList,
} from '@common/mocks/hraAndEha';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';
import { checkKeyExitOrNot } from '@common/helpers/date';

// Redux
import { useSelector, RootState, dispatch } from '@/redux/store';
import {
  setQuestionOptionsListRefetch,
  setChangeQuestionOptionsOrderListRefetch,
} from '@/redux/slices/hraSlice';

// API
import { useApiQueries } from '@/api';

const algorithmValueList = [
  { id: 1, title: '-1' },
  { id: 2, title: '-2' },
  { id: 3, title: '0' },
  { id: 4, title: '1' },
];

const answerRiskRatingList = [
  { id: 0, name: 'Low Risk' },
  { id: 1, name: 'Medium Risk' },
  { id: 2, name: 'High Risk' },
];

const multiDropDownList = [
  { id: 0, name: 'Dropdown No. 1' },
  { id: 1, name: 'Dropdown No. 2' },
];

const AddOption = () => {
  const params = useParams<{ questionId: string; id: string[] }>();
  const questionId = params?.questionId ? parseInt(params?.questionId) : NULL;
  const optionId = params?.id?.[0] ? parseInt(params?.id[0]) || 0 : NULL;

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Options',
    questionOptionAdd(questionId, optionId ? 'Edit Option' : 'Add Option')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [questionDetails, setQuestionDetails] = useState<object | any>(NULL);
  const [parentOptionsListLoading, setParentOptionsListLoading] =
    useState(false);
  const [parentOptionsList, setParentOptionsList] = useState<any>(EMPTY_ARRAY);
  const [initialValues, setInitialValues] = useState<any>({
    multiDropDownOption: multiDropDownList[0],
    optionTitle: EMPTY_STRING,
    algorithmValue: NULL,
    parentOption: NULL,
    answerRiskRating: NULL,
  });

  const getParentOptionsList = async () => {
    setParentOptionsListLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-assessment/options/list',
        {
          question_id: questionId,
          parent: 1,
          parent_option: optionId || UNDEFINED,
        }
      );
      if (response?.data?.success) {
        setParentOptionsList(response?.data?.data);
        return setParentOptionsListLoading(false);
      }
      setParentOptionsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setParentOptionsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getQuestionDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-assessment/questions/get-one',
        {
          id: questionId,
        }
      );
      if (response?.data?.success) {
        setQuestionDetails(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-assessment/options/get-one',
        {
          id: optionId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          multiDropDownOption:
            _find(multiDropDownList, {
              id: response?.data?.data?.type,
            }) || multiDropDownList[0],
          optionTitle: response?.data?.data?.option_title || EMPTY_STRING,
          algorithmValue:
            _find(
              algorithmValueList,
              (list) =>
                parseInt(list?.title) === response?.data?.data?.algo_value
            ) || NULL,
          parentOption: response?.data?.data?.parent || NULL,
          answerRiskRating:
            _find(answerRiskRatingList, {
              id: response?.data?.data?.risk_rating,
            }) || NULL,
        };
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!questionId) {
      setLoading(true);
      return errorToast('Question id is required.');
    }
    getQuestionDetails();
    getParentOptionsList();
    if (optionId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    optionTitle: Yup.string().required('Option title is required.'),
    algorithmValue: Yup.object().required('Algorithm value is required.'),
    answerRiskRating: Yup.object().required('Answer risk rating is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: optionId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          optionId
            ? '/health-assessment/options/update'
            : '/health-assessment/options/create',
          {
            id: optionId ? optionId : UNDEFINED,
            questioncat_id: 1,
            question_id: questionId,
            parent_id: checkKeyExitOrNot(
              'parentOption',
              updatedFields,
              'select'
            ),
            option_title: updatedFields?.optionTitle,
            algo_value: updatedFields?.algorithmValue?.title,
            risk_rating: updatedFields?.answerRiskRating?.id,
            type:
              questionDetails?.type === 3
                ? checkKeyExitOrNot(
                    'multiDropDownOption',
                    updatedFields,
                    'select'
                  )
                : UNDEFINED,
          },
          optionId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            optionId
              ? 'Option has been updated successfully.'
              : 'Option has been created successfully.'
          );
          dispatch(setQuestionOptionsListRefetch(true));
          dispatch(setChangeQuestionOptionsOrderListRefetch(true));
          return router.push(
            `/hra/questions/options/${questionId}${
              tableFilter?.questionOptions || EMPTY_STRING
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

  const getQuestionName = (questionId: number) => {
    return _find(hraQuestionsList, { id: questionId })?.title;
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={optionId ? 'Edit Option' : 'Add Option'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              Question Option-{optionId ? 'Edit' : 'Add'} Option
            </Typography>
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
                text={optionId ? 'Update' : 'Create'}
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
                    `/hra/questions/options/${questionId}${
                      tableFilter?.questionOptions || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box marginBottom={3.7}>
          <Typography marginBottom={1.25}>
            Section: 
            <Typography
              variant='caption'
              marginLeft={3}
              color='var(--color-button-background-alt)'
            >
              {getQuestionName(questionDetails?.questioncat_id)}
            </Typography>
          </Typography>
          <Typography marginBottom={1.25}>
            Question:
            <Typography
              variant='caption'
              marginLeft={2.5}
              color='var(--color-button-background-alt)'
            >
              {questionDetails?.question_title}
            </Typography>
          </Typography>
          <Typography marginBottom={1.25}>
            Type :
            <Typography
              variant='caption'
              marginLeft={5.5}
              color='var(--color-button-background-alt)'
            >
              {questionDetails &&
                hraQuestionTypeList[questionDetails.type]?.name}
            </Typography>
          </Typography>
          <Typography>
            Show :
            <Typography
              variant='caption'
              marginLeft={5}
              color='var(--color-button-background-alt)'
            >
              {questionDetails &&
                hraQuestionShowToList[questionDetails.show]?.name}
            </Typography>
          </Typography>
        </Box>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {questionDetails?.type === 3 && (
            <SelectBox
              list={multiDropDownList}
              formik={formik}
              name='multiDropDownOption'
              label='Dropdown'
              placeHolder='Select Dropdown'
              optionKey='name'
              marginBottom={15}
              disableClearable
            />
          )}
          <Input
            formik={formik}
            type='text'
            name='optionTitle'
            label='Option Title'
            marginBottom={15}
            required
          />
          <SelectBox
            list={algorithmValueList}
            formik={formik}
            name='algorithmValue'
            label='Algorithm Value'
            placeHolder='-Select Algorithm Value-'
            optionKey='title'
            note={`Ex: '1' to add one point OR '-1' to deduct one point at users health
            score.`}
            marginBottom={15}
            required
          />
          {questionDetails?.type === 1 && _size(parentOptionsList) > 0 && (
            <SelectBox
              list={parentOptionsList}
              formik={formik}
              name='parentOption'
              label='Parent Option'
              placeHolder='-Select Parent Option-'
              optionKey='option_title'
              loading={parentOptionsListLoading}
              marginBottom={15}
            />
          )}
          <SelectBox
            list={answerRiskRatingList}
            formik={formik}
            name='answerRiskRating'
            label='Answer Risk Rating'
            placeHolder='Select Answer Risk Rating'
            optionKey='name'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddOption, modulesAccess?.hra?.questions?.options?.add);
