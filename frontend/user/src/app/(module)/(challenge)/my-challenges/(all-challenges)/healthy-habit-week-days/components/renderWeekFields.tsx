'use client';
// Libraries
import React, { useEffect, useState } from 'react';
import { Fragment } from 'react';
import { useFormik, FormikProps, FormikValues } from 'formik';
import _map from 'lodash/map';
import _trim from 'lodash/trim';

// Material-UI Components
import FormGroup from '@mui/material/FormGroup';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

// Common Components
import ButtonStyled from '@/components/Button';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import GlobalModel from '@/components/Modal/GlobalModel';
import GroupButtons from '@/components/RadioButton';
import TextFieldStyled from '@/components/Input';
import TextAreaField from '@/components/TextArea';

// Styles
import { Form } from '@/styles/common';

// Utils
import { BUTTON_TYPE, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { yesNo } from '@common/mocks/defaults';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

const RenderWeekFields = ({
  section,
  data,
  setMockCompleteStatus,
  mockFlipStatus,
  refreshList,
  fieldDisable,
}: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [alertOpenModal, setAlertOpenModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const { user } = useAuth();
  const [staticCompetedStatus, setStaticCompetedStatus] = useState<any>({});

  const initialValues: any = {
    [`week_m_numeric`]: '',
    [`week_m_short`]: '',
    [`week_m_long_${section?.week_id}`]: '',
    [`week_m_field_${section?.week_id}`]: '',
    [`week_m_yesno_${section?.week_id}`]: '',
    [`weekCheckList`]: 0,
  };

  const formik: FormikProps<FormikValues> = useFormik({
    initialValues,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response: any = await addUpdateQuery(
          '/challenge/schedule-challenge/add-manual-data',
          {
            munualdata_week: true,
            weekid: section?.id,
            schedule_id: section?.schedule_id,
            num: values[`week_m_numeric`],
            shottext: values[`week_m_short`],
            longtext: values[`week_m_long_${section?.week_id}`],
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );
        if (response?.data?.success === 1) {
          successToast('Activity Marked as Completed');
          setMockCompleteStatus((prevStatus: any) => ({
            ...prevStatus,
            [section?.id]: prevStatus[section?.id] === 1 ? 0 : 1,
          }));
          setStaticCompetedStatus((prevStatus: any) => ({
            ...prevStatus,
            [section?.id]: prevStatus[section?.id] === 1 ? 0 : 1,
          }));
          refreshList();
          setAlertOpenModal(false);
          setOpenModal(false);
          setLoading(false);
        } else {
          setLoading(false);
          setOpenModal(false);
          setAlertOpenModal(false);
          serverErrorToast(response?.data?.message);
          return;
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  const handleButtonClick = (section: any) => {
    const showPopupsOrAlert =
      data?.sc?.is_set_weekend === 1 && section?.section?.linkstatus === 0
        ? 1
        : 0;

    if (showPopupsOrAlert === 0 || mockFlipStatus[section?.section?.id] === 1) {
      setOpenModal(true);
    } else {
      setAlertOpenModal(true);
    }
  };

  const confirmAction = async () => {
    try {
      await formik.submitForm();
    } catch (error) {
      // Handle error if needed
    }
  };

  return (
    <Fragment>
      <GlobalModel
        title={''}
        openModal={alertOpenModal}
        toggle={() => setAlertOpenModal(false)}
        width={500}
        loading={loading}
      >
        <Typography variant='body2' fontWeight={500} mb={2}>
          {t(
            'Please make sure to flip your activity card over to read more before marking this activity as complete'
          )}
        </Typography>
        <Stack direction='row' justifyContent='flex-end'>
          <ButtonStyled
            type={BUTTON_TYPE.BUTTON}
            text='OK'
            width={169}
            height={40}
            radius={4}
            mt={24}
            loading={loading}
            backgroundColor='var(--error-text-color)'
            borderColor='var(--error-text-color)'
            onClick={() => setAlertOpenModal(false)}
          />
        </Stack>
      </GlobalModel>
      <ConfirmationModal
        title={section?.manual_activity || ''}
        description='Please confirm that you want to mark this activity as complete.'
        openModal={openModal}
        toggle={() => setOpenModal(false)}
        action={confirmAction} // Pass confirmAction as the action
        loading={loading}
        buttonName='OK'
        closeBtnName='Cancel'
        titleStyle='true'
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        {section?.m_numeric !== '' && (
          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              formik={formik}
              label='Enter Numeric Value'
              name={`week_m_numeric`}
              type='number'
              fullWidth
              margin='normal'
              mb={14}
              disabled={fieldDisable}
            />
          </Grid>
        )}
        {section?.m_short !== '' && (
          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              label='Type Short Text'
              name={`week_m_short`}
              formik={formik}
              disabled={fieldDisable}
              mb={14}
            />
          </Grid>
        )}
        {_trim(section?.m_long) !== '' && (
          <Grid size={{ xs: 12 }} mb={1.5}>
            <TextAreaField
              formik={formik}
              minRows={3}
              name={`week_m_long_${section?.week_id}`}
              multiline
              placeHolder='Type Long Text Here'
              disabled={fieldDisable}
            />
          </Grid>
        )}

        {section?.m_yesno !== '' && (
          <Grid size={{ xs: 12 }}>
            <FormGroup>
              <GroupButtons
                id={`weekcheckyes_${section?.week_id}`}
                name={`week_m_yesno_${section?.week_id}`}
                value='Yes'
                list={yesNo}
                formik={formik}
                disabled={fieldDisable}
              />
            </FormGroup>
          </Grid>
        )}
        {
          // data?.sc?.is_hide_weeklabel !== 0 &&
          section?.weekButtonText !== '' &&
            section?.weekButtonText !== UNDEFINED &&
            section?.weekButtonText !== null && (
              <Stack
                direction='row'
                justifyContent={{ xs: 'center', md: 'flex-end' }}
              >
                <ButtonStyled
                  type={BUTTON_TYPE.BUTTON}
                  disabled={fieldDisable}
                  text={section?.weekButtonText}
                  width={169}
                  height={40}
                  loading={loading}
                  radius={4}
                  onClick={() => {
                    section?.weekButtonText === 'Mark Week As Complete'
                      ? handleButtonClick({
                          section,
                          type: 'week',
                        })
                      : successToast(t('Week Alredy Completed'));
                  }}
                />
              </Stack>
            )
        }
      </Form>
    </Fragment>
  );
};

export default RenderWeekFields;
