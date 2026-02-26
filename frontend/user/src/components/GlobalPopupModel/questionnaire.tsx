'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import _map from 'lodash/map';
import _reduce from 'lodash/reduce';
import _clone from 'lodash/clone';
import _indexOf from 'lodash/indexOf';
import _isEmpty from 'lodash/isEmpty';
import _isArray from 'lodash/isArray';
import _join from 'lodash/join';
import _forEach from 'lodash/forEach';
import _assign from 'lodash/assign';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _concat from 'lodash/concat';
import RenderHTMLText from '../HTMLText';
import DeleteConfirmationModal from '../Modal/DeleteConfirmation';
import useAuth from '@/contexts/useAuth';
import CheckBoxButton from '../CheckBox/CheckBoxButton';
import RadioButton from '../RadioButton/RadioButton';
import { useApiQueries } from '@/api';
import { RootState, useSelector } from '@/redux/store';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import CompanyLogo from '@/components/CompanyLogo';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';

const QuestData = [
  {
    id: 1,
    ansType: 'radio',
    required: true,
    key: 'medical_status_two',
    question: 'I am enrolled in a San Mateo County medical plan',
    answer: [
      { name: 'Yes', value: '1' },
      { name: 'No', value: '2' },
    ],
  },
  {
    id: 2,
    ansType: 'radio',
    required: true,
    key: 'participation_wp',
    question:
      'I am a dependent covered under another San Mateo County or Courts employees medical plan',
    answer: [
      { name: 'Yes', value: '3' },
      { name: 'No', value: '4' },
    ],
  },
  {
    id: 3,
    ansType: 'checkbox',
    key: 'participation_wp_data',
    question:
      'Reason for Appeal: What Does Your Wellness Data Record Show In WorkDay',
    questionInfo: 'Participation in Wellness Program',
    answer: [
      {
        name: 'No Did not complete 3 Different Wellness Elective Activities',
        value: '1',
      },
    ],
  },
  {
    id: 4,
    ansType: 'checkbox',
    key: 'wellness_score',
    question: 'Wellness Score',
    answer: [
      {
        name: '1 Waived San Mateo County medical insurance and/or not enrolled in San Mateo County medical plan',
        value: '1',
      },
      {
        name: '0 Did not complete Online Health Assessment',
        value: '2',
      },
    ],
  },
];

const Questionnaire = ({ close, logOutFunc, popupDetails }: any) => {
  const [formData, setFormData] = useState<any>({
    medical_status_one: '',
    medical_status_two: '',
    participation_wp: '',
    participation_wp_data: [],
    wellness_score: [],
  });
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['QuestionnairePopup'],
  });
  const { addUpdateQuery } = useApiQueries();
  const errorToast = useErrorToast('error');
  const sucessToast = useErrorToast('success');
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const { theme, championSettings } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const { user } = useAuth();
  const [errors, setErrors] = useState<any>({});
  const [formStepThree, setFormStepThree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleRadioChange = (key: string, value: string) => {
    const updatedData = { ...formData, [key]: value };
    if (key === 'medical_status_one') {
      if (value === '1') {
        setFormStepThree(true);
      } else {
        setFormStepThree(false);
        _assign(updatedData, {
          medical_status_two: '',
          participation_wp: '',
          participation_wp_data: [],
          wellness_score: [],
        });
      }
    }
    setFormData(updatedData);
    setErrors((prev: any) => ({ ...prev, [key]: '' }));
  };

  const handleCheckboxChange = (key: string, value: string) => {
    const updatedList = _clone(formData[key]) || [];
    const exists = _includes(updatedList, value);
    const newList = exists
      ? _filter(updatedList, (v) => v !== value)
      : _concat(updatedList, value);
    setFormData({ ...formData, [key]: newList });
  };

  const validate = () => {
    const newErrors: any = {};
    if (!formData?.medical_status_one) {
      newErrors.medical_status_one = 'please select one of this option';
    }
    if (formStepThree) {
      if (!formData?.medical_status_two) {
        newErrors.medical_status_two = 'please select one of this option';
      }
      if (!formData?.participation_wp) {
        newErrors.participation_wp = 'please select one of this option';
      }
    }
    setErrors(newErrors);
    return _isEmpty(newErrors);
  };
  const handleSubmit = async () => {
    if (!validate()) return;

    const submissionData: any = {
      popup_name: 'Questionnaireuser',
      medical_status_one: formData?.medical_status_one,
      user_id: user?.id,
      org_id: user?.org_id,
    };

    if (formStepThree) {
      submissionData.medical_status_two = formData?.medical_status_two;
      submissionData.participation_wp = formData?.participation_wp;

      submissionData.participation_wp_data =
        _isArray(formData?.participation_wp_data) &&
        _size(formData?.participation_wp_data) > 0
          ? _join(formData.participation_wp_data, ',')
          : '';

      _forEach(formData?.wellness_score, (val: string) => {
        if (val === '1') submissionData.wellness_score_one = 1;
        if (val === '2') submissionData.wellness_score_two = 1;
      });
    }
    try {
      const response: any = await addUpdateQuery(
        '/user/update-popup',
        submissionData
      );

      if (response?.data?.success === 1) {
        setErrors({});
        setFormData({
          medical_status_one: '',
          medical_status_two: '',
          participation_wp: '',
          participation_wp_data: [],
          wellness_score: [],
        });
        close();
        sucessToast('Submitted Successfully');
      } else {
        errorToast(response?.data?.message || 'Something went wrong');
      }
    } catch (error: any) {
      serverErrorToast(error);
    }
  };

  const renderRadioGroup = (name: string, options: any[]) => (
    <Box display='flex' gap={2}>
      {options.map((opt) => (
        <Box
          key={opt.value}
          display='flex'
          alignItems='center'
          gap={1}
          onClick={() => handleRadioChange(name, opt.value)}
          sx={{ cursor: 'pointer' }}
        >
          <RadioButton checked={formData[name] === opt.value} />
          <Typography fontSize='1rem' color='var(--light-color)'>
            {t(opt?.name)}
          </Typography>
        </Box>
      ))}
    </Box>
  );

  const renderCheckboxGroup = (name: string, options: any[]) => (
    <Box display='flex' flexDirection='column' gap={1}>
      {_map(options, (opt) => (
        <Box
          key={opt.value}
          display='flex'
          alignItems='center'
          gap={1.5}
          onClick={() => handleCheckboxChange(name, opt.value)}
          sx={{ cursor: 'pointer' }}
        >
          <CheckBoxButton checked={formData[name]?.includes(opt.value)} />
          <Typography fontSize='1rem' color='var(--light-color)'>
            {t(opt?.name)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
  let seriesNumber = 1;

  return (
    <Box>
      <DeleteConfirmationModal
        openModal={open}
        toggle={() => setOpen(!open)}
        title='Quit Questionnaire'
        content='Are you sure you want to cancel, you will be logged out?'
        deleteRecord={() => {
          logOutFunc();
          setOpen(false);
        }}
        buttonName={t('Confirm')}
      />
      <Box>
        {popupDetails?.company_logo && (
          <Box display='flex' justifyContent='center'>
            <CompanyLogo />
          </Box>
        )}
        <Typography variant='h2' fontWeight={500} mt={3} textAlign='center'>
          {popupDetails?.Questionnaire_title}
        </Typography>
        {popupDetails?.Questionnaire_text && (
          <Box
            sx={{
              padding: '16px',
              backgroundColor: 'var(--body-background-color)',
              borderRadius: '10px',
              mt: 2,
              mb: 2,
            }}
          >
            <Typography>
              <RenderHTMLText text={popupDetails?.Questionnaire_text} />
            </Typography>
          </Box>
        )}
        <Stack direction='row' spacing={2}>
          {formStepThree && (
            <Typography
              fontSize='1.125rem'
              mb={2}
              fontWeight={600}
              whiteSpace={'nowrap'}
            >
              {seriesNumber < 10 ? `0${seriesNumber}` : `${seriesNumber}`}
              <Typography component={'span'} color='var(--error-text-color)'>
                {'*'}
              </Typography>
            </Typography>
          )}
          <Box>
            <Typography fontSize='1.125rem' mb={2} fontWeight={500}>
              {t('I am a current San Mateo County or Courts employee')}?
            </Typography>
            {renderRadioGroup('medical_status_one', [
              { name: 'Yes', value: '1' },
              { name: 'No', value: '2' },
            ])}
            {errors.medical_status_one && (
              <Typography color='red'>
                {t(errors.medical_status_one)}
              </Typography>
            )}
          </Box>
        </Stack>

        {formStepThree &&
          _map(QuestData, (que, i) => {
            seriesNumber++;
            return (
              <Box key={i} mt={2}>
                <Stack direction='row' spacing={2}>
                  <Typography
                    fontSize='1.125rem'
                    mb={2}
                    fontWeight={600}
                    whiteSpace={'nowrap'}
                  >
                    {seriesNumber < 10 ? `0${seriesNumber}` : `${seriesNumber}`}
                    <Typography
                      component={'span'}
                      color='var(--error-text-color)'
                    >
                      {que?.required && '*'}
                    </Typography>
                  </Typography>
                  <Box>
                    <Typography fontSize='1.125rem' mb={2} fontWeight={500}>
                      {t(que?.question)}
                      {que?.ansType === 'radio' ||
                        (que?.questionInfo && '?')}{' '}
                      {t(que?.questionInfo || '')}
                    </Typography>

                    {que?.ansType === 'radio'
                      ? renderRadioGroup(que?.key, que?.answer)
                      : renderCheckboxGroup(que?.key, que?.answer)}
                    {errors[que?.key] && (
                      <Typography color='red'>{t(errors[que?.key])}</Typography>
                    )}
                  </Box>
                </Stack>
              </Box>
            );
          })}

        <Box
          mt={3}
          gap={3}
          display='flex'
          alignItems='center'
          justifyContent='center'
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Submit'
            width={119}
            onClick={handleSubmit}
          />
          <Button
            type={BUTTON_TYPE.BUTTON}
            text='Close'
            width={119}
            // onClick={() => hendleClose()}
            onClick={() => {
              setOpen(true);
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Questionnaire;
