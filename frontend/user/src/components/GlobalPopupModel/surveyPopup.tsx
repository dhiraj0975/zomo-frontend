'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import { Form } from '@/styles/common';
import GroupButtons from '@/components/RadioButton';
import { useFormik } from 'formik';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import Button from '@/components/Button';
import _map from 'lodash/map';
import _reduce from 'lodash/reduce';
import ComentPop from '@/components/Dialog';
import CheckBoxGroupButton from '@/components/CheckBox/CheckBoxGroupButton';
import RenderHTMLText from '../HTMLText';
import DeleteConfirmationModal from '../Modal/DeleteConfirmation';
import styled from '@emotion/styled';
import { useApiQueries } from '@/api';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import Stack from '@mui/material/Stack';
import FallBackImg from '../FallBackImage/FallBackImg';
import useLangTranslation from '@/contexts/useLangTranslation';

const StyledImage = styled(FallBackImg)({
  borderRadius: '10px',
  maxHeight: '210px',
  height: '100%',
  width: '100%',
  objectFit: 'cover',
});
const SurveyPopup = ({
  close,
  userData,
  userOrgId,
  logOutFunc,
  popupDetails,
  sndPopupData,
  setSecondPopupOpen,
}: any) => {
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['SurveyPopup'],
  });
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const errorToast = useErrorToast('error');
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [Closeopen, setCloseopen] = useState(false);
  const [updateData, setUpdateData] = useState<any>();

  const SurvayPopupFormOne: any = [
    {
      id: 1,
      quest: 'Do you have a fever?',
      type: 'checkbox',
      options: [
        { name: 'Yes', value: '11' },
        { name: 'No', value: '12' },
      ],
    },
    {
      id: 2,
      quest: 'Do you have shortness of breath?',
      type: 'radio',
      options: [
        { name: 'Yes', value: '21' },
        { name: 'No', value: '22' },
      ],
    },
    {
      id: 3,
      quest: 'Do you have a cough?',
      type: 'checkbox',
      options: [
        { name: 'Yes', value: '31' },
        { name: 'No', value: '32' },
      ],
    },
  ];

  const filteredQuestions = popupDetails?.survey_questions.filter(
    (item: any) => Array.isArray(item.answers) && item.answers.length > 0
  );

  const validationSchema = Yup.object().shape(
    filteredQuestions.reduce((acc: any, item: any) => {
      if (Array.isArray(item.answers) && item.answers.length > 0) {
        acc[item.value] =
          item.ans_option_type === 1
            ? Yup.array()
                .min(1, `Please select at least one option`) // Ensure at least one option is selected
                .required(`Please select at least one option`)
            : Yup.mixed().required(`Please select an answer`); // For radio buttons or text input
      }
      return acc;
    }, {})
  );

  const formik: any = useFormik({
    initialValues: filteredQuestions.reduce((acc: any, item: any) => {
      acc[item.value] = item.ans_option_type === 1 ? [] : ''; // Default empty array for checkboxes, empty string for radio buttons
      return acc;
    }, {}),
    validationSchema,
    onSubmit: async (values: any) => {
      interface QuestionAnswers {
        [key: string]: string | number;
      }

      // Use reduce to accumulate question answers
      const questionanswers: QuestionAnswers = _reduce(
        formik.values,
        (acc: QuestionAnswers, item, key: string) => {
          if (Array.isArray(item)) {
            acc[key] = item.join(',');
          } else {
            acc[key] = item;
          }
          return acc;
        },
        {} as QuestionAnswers
      );

      const payload = {
        status: 1,
        survey_popup_id: popupDetails?.survey_popup_id,
        question_answers: JSON.stringify(questionanswers),
      };
      setLoading(true);

      try {
        const response: any = await addUpdateQuery('/user/update-popup', {
          popup_name: 'UserServeyPopupShow',
          user_id: user?.id,
          org_id: user?.org_id,
          ...payload,
        });
        if (response?.data?.success === 1) {
          setOpen(true);
          const surveyDetails = response?.data?.data?.['survey-details'];
          setUpdateData(surveyDetails);
          sndPopupData(surveyDetails);
          setSecondPopupOpen(true);
        }
      } catch (error) {
        // Handle error
      } finally {
        setLoading(false);
      }
    },
  });

  const handlePopupClose = () => {
    setCloseopen(true);
  };

  return (
    <div>
      <DeleteConfirmationModal
        openModal={Closeopen}
        toggle={() => setCloseopen(!Closeopen)}
        title='Close Survey Popup'
        content='Are you sure you want to close this survey popup?'
        buttonName='OK'
        deleteRecord={() => {
          logOutFunc();
        }}
      />
      <Box maxWidth='100%'>
        <StyledImage
          src={popupDetails?.survey_image || '/images/logo.png'}
          alt='logo'
          width={499}
          height={205}
        />

        <Typography
          variant='h2'
          fontWeight={500}
          mt={'25px'}
          textAlign='center'
        >
          {popupDetails?.title}
        </Typography>
        {popupDetails?.description && (
          <Typography mt={1} sx={{ overflowWrap: 'break-word' }}>
            <RenderHTMLText text={popupDetails?.description} />
          </Typography>
        )}
        {popupDetails?.additional_note && (
          <Typography mb={'14px'}>
            <RenderHTMLText text={popupDetails?.additional_note} />
          </Typography>
        )}
        <Form onSubmit={formik.handleSubmit}>
          {_map(popupDetails?.survey_questions, (item: any, index: number) => {
            if (!Array.isArray(item.answers) || item.answers.length === 0) {
              return null;
            }

            return (
              <Stack direction='row' spacing={2} mt={2} key={index}>
                <Typography
                  fontSize='1.125rem'
                  mb={1.5}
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
                  <Typography fontSize='1.125rem' mb={1.5} fontWeight={500}>
                    {item?.question}
                  </Typography>
                  {item?.ans_option_type === 1 ? (
                    <CheckBoxGroupButton
                      list={item.answers?.map(
                        (option: { value: any; name: any }) => {
                          const isCheckedFromFormik =
                            Array.isArray(
                              formik.values[item.value.toString()]
                            ) &&
                            formik.values[item.value.toString()].includes(
                              option.value
                            );

                          return {
                            value: option.value,
                            name: option.name,
                            key: option.value,
                            isCheck: isCheckedFromFormik,
                          };
                        }
                      )}
                      onClick={(newList) => {
                        const selectedOptionIds = newList
                          .filter((item) => item.isCheck)
                          .map((item) => item.key);

                        formik.setFieldValue(
                          item.value.toString(),
                          selectedOptionIds
                        );
                      }}
                      mb={2}
                      formik={formik}
                      name={item.value.toString()}
                    />
                  ) : (
                    <GroupButtons
                      name={`${item?.value}`}
                      formik={formik}
                      size='medium'
                      rowDirection={false}
                      list={item?.answers}
                    />
                  )}
                </Box>
              </Stack>
            );
          })}
          <Box mt={2} textAlign='center'>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              text='Submit'
              width={119}
              mr={10}
            />
            <Button
              type={BUTTON_TYPE.BUTTON}
              text='Close'
              width={119}
              onClick={() => {
                popupDetails?.SurveyRequired == '1'
                  ? handlePopupClose()
                  : close();
              }}
            />
          </Box>
        </Form>
      </Box>
    </div>
  );
};

export default SurveyPopup;
