'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import { Form } from '@/styles/common';
import { useErrorToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import Button from '@/components/Button';
import GroupButtons from '@/components/RadioButton';
import TextFieldStyled from '@/components/DatePicker';
import StyledDropZone from '../DropZone';
import _map from 'lodash/map';
import _reduce from 'lodash/reduce';
import DeleteConfirmationModal from '../Modal/DeleteConfirmation';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLText from '../HTMLText';
import { useApiQueries } from '@/api';
import moment from 'moment';
import * as Yup from 'yup';

// Icon
import useLangTranslation from '@/contexts/useLangTranslation';

const Covid19Question = ({
  userData,
  close,
  popupDetails,
  logOutFunc,
  symptom_traker_setting,
  covidVaccinQuestion,
  sndPopupData,
  setSecondPopupOpen,
  onCovidPassportUpdate,
}: any) => {
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['CovidPopup'],
  });
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const [formStepOne, setFormStepOne] = useState(true);
  const [formOneAnsNo, setFormOneAnsNo] = useState(false);
  const [formStepTwo, setFormStepTwo] = useState(false);
  const [formStepThree, setFormStepThree] = useState(false);
  const [submitButtonShow, setSubmitButtonShow] = useState(false);
  const [fileInfo, setFileInfo] = useState<any>(null);
  const [file, setFile] = useState(null);
  const [content, setContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [approved, setApproved] = useState(0);
  const [closePopupConfirmation, setClosePopupConfirmation] = useState(false);
  const [updateData, setUpdateData] = useState<any>();
  const showButtons = symptom_traker_setting !== 1 && covidVaccinQuestion !== 0;
  const [hideCancleBtn, setHideCancleBtn] = useState(false);
  const [closeButton, setCloseButton] = useState(false);
  const [vaccinatedType, setvaccinatedType] = useState(NULL);

  const yourUploadFunction = (files: any, fileInfo: any) => {
    setUploadedFile(files);
    setErrorMessage('');
    formik.setFieldValue('file', files);
    setFile(files);
  };

  const handleFileDelete = () => {
    setUploadedFile(null);
  };

  const constructDynamicPayload = (formikValues: any) => {
    const {
      are_you_vaccinated,
      vaccination_type,
      file,
      vaccination_date,
      tested_positive_covid,
      testpositivecertificate,
      testpositivecertificate_date,
      ...questions
    } = formikValues;

    // Build question answers map
    let questionanswers = Object.keys(questions).reduce(
      (acc: any, key: string) => {
        if (key.startsWith('covidQuestion_')) {
          const questionId = key.split('_')[1];
          if (questionId) {
            acc[questionId] = questions[key];
          }
        }
        return acc;
      },
      {}
    );

    // Construct the payload object
    const payload: any = {
      org_id: userData?.org_id,
      popup_name: 'covidVaccinePopup',
      user_id: userData?.id,
      ...(symptom_traker_setting === 1 &&
      popupDetails?.covid_vaccin_question === 0
        ? {}
        : {
            are_you_vaccinated: parseInt(are_you_vaccinated, 10),
          }),
      ...(are_you_vaccinated === '1' && {
        vaccination_type,
        vecctionationrecord: formikValues?.file?.file,
        lastvaccinationdate: vaccination_date
          ? moment(vaccination_date).format('YYYY-MM-DD')
          : undefined,
      }),
      ...(are_you_vaccinated === '2' && {
        tested_positive_covid: parseInt(tested_positive_covid, 10),
        testpositivecertificate: formikValues?.file?.file,
        testpositivecertificate_date: testpositivecertificate_date
          ? moment(testpositivecertificate_date).format('YYYY-MM-DD')
          : undefined,
      }),
      ...(symptom_traker_setting === 1 && {
        question_answers: JSON.stringify(questionanswers),
      }),
    };

    // Convert payload to FormData
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]: any) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    return formData;
  };

  let validationSchema = Yup.object().shape({
    ..._reduce(
      popupDetails?.covid_questions,
      (acc: any, item: any) => {
        if (symptom_traker_setting === 1 && formStepThree) {
          acc[`covidQuestion_${item.value}`] = Yup.string().required(
            t('please select one of this option')
          );
          return acc;
        }
      },
      {}
    ),

    file: Yup.mixed().when([], {
      is: () => vaccinatedType !== NULL && file === NULL,
      then: (schema) =>
        schema
          .required(t('Attachment is required for submission'))
          .test(
            'not-null',
            t('Attachment is required for submission'),
            (value) => value !== null
          ),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const formik: any = useFormik({
    initialValues: {
      are_you_vaccinated: NULL,
      vaccination_type: NULL,
      file: NULL,
      vaccination_date: NULL,
      attachments: [],
      tested_positive_covid: NULL,
      testpositivecertificate: NULL,
      testpositivecertificate_date: NULL,
      question_answers: [],
      ..._reduce(
        popupDetails?.covid_questions,
        (acc: any, item: any) => {
          acc[`covidQuestion_${item.value}`] = NULL;
          return acc;
        },
        {}
      ),
    },

    validationSchema,

    onSubmit: async (values) => {
      setLoading(true);

      try {
        const payload =
          closePopupConfirmation === true
            ? {
                org_id: userData?.org_id,
                user_id: userData?.id,
                popup_name: 'covidVaccinePopup',
                are_you_vaccinated: '3',
              }
            : values?.are_you_vaccinated === '3'
            ? // only send are_you_vaccinated value
              {
                org_id: userData?.org_id,
                user_id: userData?.id,
                are_you_vaccinated: values?.are_you_vaccinated,
                popup_name: 'covidVaccinePopup',
              }
            : constructDynamicPayload(values);

        const response = await addUpdateQuery(
          '/covid/user-answers/create',
          payload
        );
        if (response?.data?.success === 1) {
          setLoading(false);
          const surveyDetails = response?.data?.data?.['covid-details'];
          setUpdateData(surveyDetails);
          sndPopupData(response?.data?.data);
          setSecondPopupOpen(closePopupConfirmation === true ? false : true);
        }
        if (values?.are_you_vaccinated === '3') {
          close();
          setLoading(false);
          setApproved(1);
          return;
        }

        setContent('Your Covid-19 Screen Testing has been approved');
      } catch (error) {
        // Handle error
      } finally {
        setLoading(false);
      }
    },
  });

  const handleAnsChange = (value: any) => {
    if (value === '1') {
      setFormStepTwo(true);
      setFormStepOne(false);
      setFormOneAnsNo(false);
      setSubmitButtonShow(false);
    } else if (value === '2') {
      setFormStepOne(false);
      setFormOneAnsNo(true);
      setFormStepTwo(true);
      setSubmitButtonShow(false);
    } else if (value === '3') {
      setSubmitButtonShow(true);
    } else {
      setSubmitButtonShow(false);
    }
  };

  useEffect(() => {
    setvaccinatedType(formik?.values?.are_you_vaccinated);
    if (symptom_traker_setting === 1 && covidVaccinQuestion === 0) {
      setFormStepThree(true);
      setFormStepTwo(false);
      setFormStepOne(false);
      setHideCancleBtn(true);
      setSubmitButtonShow(true);
    }

    if (formStepTwo && formOneAnsNo) {
      if (
        formik?.values?.file !== NULL &&
        formik?.values?.vaccination_date !== NULL &&
        formik?.values?.tested_positive_covid !== NULL
      ) {
        setFormStepThree(symptom_traker_setting === 1 ? true : false);
        setSubmitButtonShow(true);
        setFormStepTwo(symptom_traker_setting === 1 ? false : true);
      }
    } else if (
      formik?.values?.file !== NULL &&
      formik?.values?.vaccination_date !== NULL &&
      formik?.values?.vaccination_type !== NULL
    ) {
      setFormStepTwo(symptom_traker_setting === 1 ? false : true);
      symptom_traker_setting === 1
        ? (setFormStepThree(true), setSubmitButtonShow(true))
        : setSubmitButtonShow(true);
    } else if (
      symptom_traker_setting === 1 &&
      popupDetails?.covid_vaccin_question === 0
    ) {
      setFormStepOne(false);
      setFormStepTwo(false);
      setFormStepThree(true);
      setSubmitButtonShow(true);
    }
  }, [
    formik?.values?.vaccination_type,
    formik?.values?.file,
    formik?.values?.vaccination_date,
    symptom_traker_setting,
    formik?.values?.tested_positive_covid,
  ]);

  const handleBackClick = () => {
    if (formStepTwo) {
      setFormStepTwo(false);
      formik.resetForm();
      setFormStepOne(true);
      setSubmitButtonShow(false);
      handleFileDelete();
    } else if (formStepThree) {
      setFormStepThree(false);
      formik.resetForm();
      setFormStepTwo(true);
      handleFileDelete();
      setSubmitButtonShow(false);
    } else {
      setFormStepThree(false);
      setFormStepTwo(true);
      handleFileDelete();
    }
  };
  const handleClose = () => {
    setCloseButton(false);
    onCovidPassportUpdate();
  };

  const closeButtonStyle = {
    position: 'absolute',
    right: '10px',
    top: '10px',
    zIndex: 2,
  };

  return (
    <Box
      position='relative'
      sx={{
        '.actions-icon': closeButtonStyle,
      }}
    >
      <DeleteConfirmationModal
        openModal={closePopupConfirmation}
        loading={loading}
        toggle={() => {
          setCloseButton(false);
          setClosePopupConfirmation(false);
        }}
        title='Confirmation'
        content='Are you sure you want to Close this popup'
        deleteRecord={() => {
          if (!closeButton) {
            formik.handleSubmit();
          } else {
            close();
          }
          handleClose();
        }}
        buttonName='Close'
      />
      <Box>
        <Box display='flex' justifyContent='center'>
          <Image
            src={popupDetails?.covid_image || '/images/logo.png'}
            alt='Logo'
            width={100}
            height={100}
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '300px',
              objectFit: 'cover',
            }}
            unoptimized
          />
        </Box>
        <Typography variant='h2' fontWeight={500} mt={3} textAlign='center'>
          {popupDetails?.title}
        </Typography>
        {popupDetails?.description && (
          <Typography fontWeight={500} mt={1} mb={1.75} textAlign='center'>
            <RenderHTMLText text={popupDetails?.description} />
          </Typography>
        )}
        <Form onSubmit={formik.handleSubmit}>
          {formStepOne ? (
            <div>
              <Typography variant='h3' fontWeight={500} mb={1.75}>
                Are you vaccinated?{' '}
                <Typography component={'span'} color='var(--error-text-color)'>
                  {'*'}
                </Typography>
              </Typography>
              <div>
                <GroupButtons
                  name='are_you_vaccinated'
                  formik={formik}
                  size='medium'
                  rowDirection={true}
                  list={[
                    { name: 'Yes', value: '1' },
                    { name: 'No', value: '2' },
                    { name: 'Decline to answer', value: '3' },
                  ]}
                  onChange={(value: any) => handleAnsChange(value)}
                />
              </div>
            </div>
          ) : formStepTwo ? (
            <div>
              <Typography variant='h3' fontWeight={500} mb={1}>
                {!formOneAnsNo
                  ? 'Vaccination Type?'
                  : 'Have you tested positive for COVID?'}{' '}
                <Typography component={'span'} color='var(--error-text-color)'>
                  {'*'}
                </Typography>
              </Typography>
              <div>
                <GroupButtons
                  name={
                    !formOneAnsNo ? 'vaccination_type' : 'tested_positive_covid'
                  }
                  formik={formik}
                  size='medium'
                  rowDirection={true}
                  list={
                    !formOneAnsNo
                      ? popupDetails?.covidOtherQuestion?.answer[0]
                          ?.sub_question[0]?.option
                      : [
                          { name: 'Yes', value: '1' },
                          { name: 'No', value: '2' },
                        ]
                  }
                />
              </div>
              <Typography
                variant='h3'
                fontWeight={500}
                mt={2.25}
                mb={1.75}
                textAlign='center'
              >
                Upload Your Vaccination Records{' '}
                <Typography component={'span'} color='var(--error-text-color)'>
                  {'*'}
                </Typography>
              </Typography>

              <div>
                <StyledDropZone
                  formik={formik}
                  error={formik?.touched?.file && formik?.errors?.file}
                  height={126}
                  maxSize={10}
                  borderRadius={8}
                  width={'100%'}
                  deleteFile={handleFileDelete}
                  uploadedFile={uploadedFile}
                  fileInfo={fileInfo}
                  name='attachments'
                  uploadFile={yourUploadFunction}
                  accept={{
                    'image/*': ['.png', '.jpg', '.jpeg', '.pdf'],
                  }}
                  helperText={'JPG, JPEG, PNG or PDF format. (max. 10MB)'}
                  errorToastMsg='Please try to upload a file smaller than 10MB'
                  fileTypeError='UPLOAD_EXTENSION_ERROR'
                />
              </div>
              <Box mt={2}>
                <TextFieldStyled
                  formik={formik}
                  name='vaccination_date'
                  label='Last Vaccination Date'
                  type='date'
                  required={true}
                  width={'100%'}
                  disableFuture
                />
              </Box>
            </div>
          ) : (
            formStepThree &&
            _map(popupDetails?.covid_questions, (item: any, index: number) => {
              return (
                <Stack direction='row' spacing={2} mt={2} key={index}>
                  <Typography
                    fontSize='1.125rem'
                    fontWeight={600}
                    whiteSpace={'nowrap'}
                  >
                    {index + 1 < 10 ? `0${index + 1}` : `${index + 1}`}
                    <Typography
                      component={'span'}
                      color='var(--error-text-color)'
                    >
                      {'*'}
                    </Typography>
                  </Typography>

                  <Box>
                    <Typography fontSize='1.125rem' fontWeight={500}>
                      {item?.question}
                    </Typography>
                    <GroupButtons
                      name={`covidQuestion_${item.value}`}
                      formik={formik}
                      size='medium'
                      rowDirection={false}
                      list={item?.answers}
                      onChange={(value: any) =>
                        formik.setFieldValue(
                          `covidQuestion_${item.value}`,
                          value
                        )
                      }
                    />
                  </Box>
                </Stack>
              );
            })
          )}
          <FormControl
            sx={{
              mt: 2,
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'center',
              gap: 1.3,
            }}
          >
            {/* {formStepOne && ( */}
            <Button
              className='outline-primary'
              onClick={() => {
                setCloseButton(true);
                setClosePopupConfirmation(true);
              }}
              text='Close'
              HoverbgColor='var(--primary-button-background-color)'
              HoverColor='white'
            />
            {/* )} */}
            {!formStepOne && !hideCancleBtn && (
              <Button
                className='outline-primary'
                onClick={handleBackClick}
                text='Back'
                HoverbgColor='var(--primary-button-background-color)'
                HoverColor='white'
              />
            )}
            {submitButtonShow && (
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={loading}
                text='Submit'
                width={119}
                mr={10}
              />
            )}
          </FormControl>
        </Form>
      </Box>
    </Box>
  );
};

export default Covid19Question;
