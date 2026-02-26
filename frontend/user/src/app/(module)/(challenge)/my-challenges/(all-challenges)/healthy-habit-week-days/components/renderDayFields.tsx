'use client';

// Libraries
import { useEffect, useState } from 'react';
import { Fragment } from 'react';
import { useFormik } from 'formik';
import _map from 'lodash/map';
import _trim from 'lodash/trim';

// Material-UI Components
import FormGroup from '@mui/material/FormGroup';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

// Common Components
import ButtonStyled from '@/components/Button';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import GlobalModel from '@/components/Modal/GlobalModel';
import GroupButtons from '@/components/RadioButton';
import TextFieldStyled from '@/components/Input';
import TextAreaField from '@/components/TextArea';

// Styles
import { Form } from '@/styles/common';

// Utils
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { yesNo } from '@common/mocks/defaults';
import useAuth from '@/contexts/useAuth';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CheckedSvg } from '@/images/module/challenges';
import { useTranslation } from '@/contexts/LangContext';

const RenderDayFields = ({
  section,
  mockFlipStatus,
  disableCard,
  data,
  getCardCompleteStatus,
  cardCompleteStatus,
  refreshList,
  fieldDisable,
}: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);
  const [mockCompleteStatus, setMockCompleteStatus] = useState<any>({});
  const [openModal, setOpenModal] = useState(false);
  const [alertOpenModal, setAlertOpenModal] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    getCardCompleteStatus(mockCompleteStatus[section?.id]);
  }, [mockCompleteStatus[section?.id]]);

  const formik = useFormik({
    initialValues: {
      [`m_numeric_${section?.day_id}`]: '',
      [`m_short_${section?.day_id}`]: '',
      [`m_long_${section?.day_id}`]: '',
      [`m_field_${section?.day_id}`]: '',
      [`m_yesno_${section?.day_id}`]: '',
      [`daycheckList_${section?.id}`]: 0,
    },
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response: any = await addUpdateQuery(
          '/challenge/schedule-challenge/add-manual-data',
          {
            munualdata_day: true,
            dayid: section?.id,
            schedule_id: section?.schedule_id,
            num: values[`m_numeric_${section?.day_id}`],
            shottext: values[`m_short_${section?.day_id}`],
            longtext: values[`m_long_${section?.day_id}`],
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );
        if (response?.data?.success === 1) {
          successToast('Activity marked as completed');
          setOpenModal(false);
          setMockCompleteStatus((prevStatus: any) => ({
            ...prevStatus,
            [section?.id]: prevStatus[section?.id] === 1 ? 0 : 1,
          }));
          refreshList();
          disableCard();
          setLoading(false);
        } else {
          serverErrorToast(response?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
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
      // Handle error
    }
  };

  return (
    <Fragment>
      <GlobalModel
        title={''}
        openModal={alertOpenModal}
        toggle={() => {
          setAlertOpenModal(false);
        }}
        loading={loading}
      >
        <Typography variant='h4' fontWeight={500} mb={0.8}>
          {t(`Please make sure to flip your activity card over to read more before
          marking this activity as complete.`)}
        </Typography>
        <Stack direction='row' justifyContent='center'>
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
        title={section?.days?.manual_activity || ''}
        description='Please confirm that you want to mark this activity as complete.'
        openModal={openModal}
        toggle={() => setOpenModal(false)}
        action={confirmAction}
        loading={loading}
        buttonName='OK'
        closeBtnName='Cancel'
        titleStyle='true'
      />
      {section?.status === 1 ||
      section?.complete === true ||
      cardCompleteStatus ||
      mockCompleteStatus[section?.id] === 1 ? (
        <Box
          position={'absolute'}
          right={'50%'}
          sx={{
            transform: 'translate(50%, 50%)',
            zIndex: 11,
          }}
        >
          <Box
            sx={{
              textAlign: 'center',
              mb: 1.75,
              svg: {
                width: { xs: '32px', md: '45px' },
                height: { xs: '32px', md: '45px' },
              },
            }}
          >
            <CheckedSvg fillColor='var(--icon-color)' />
          </Box>
          <Typography
            variant='h1'
            fontWeight={500}
            sx={{
              color: 'var(--white-color)',
            }}
          >
            {t(`Completed`)}
          </Typography>
        </Box>
      ) : (
        <Box
          component={Form}
          onSubmit={formik.handleSubmit}
          sx={{
            height: '100%',

            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <Stack width='100%'>
            {section?.days?.m_numeric !== '' && (
              <Grid size={{ xs: 12 }}>
                <TextFieldStyled
                  formik={formik}
                  disabled={fieldDisable}
                  label='Enter Numeric Value'
                  name={`m_numeric_${section?.day_id}`}
                  type='number'
                  fullWidth
                  margin='normal'
                  mb={14}
                />
              </Grid>
            )}
            {section?.days?.m_short !== '' && (
              <Grid size={{ xs: 12 }}>
                <TextFieldStyled
                  label='Type Short Text'
                  name={`m_short_${section?.day_id}`}
                  formik={formik}
                  disabled={fieldDisable}
                  mb={14}
                />
              </Grid>
            )}
            {_trim(section?.days?.m_long) !== '' && (
              <Grid size={{ xs: 12 }} mb={1.5}>
                <TextAreaField
                  formik={formik}
                  disabled={fieldDisable}
                  minRows={3}
                  name={`m_long_${section?.day_id}`}
                  multiline
                  placeHolder='Type Long Text Here'
                />
              </Grid>
            )}
            {section?.days?.m_yesno !== '' && (
              <Grid size={{ xs: 12 }}>
                <FormGroup>
                  <GroupButtons
                    id={`checkyes_${section?.id}`}
                    name={`m_yesno_${section?.id}`}
                    value='Yes'
                    list={yesNo}
                    formik={formik}
                    disabled={fieldDisable}
                  />
                </FormGroup>
              </Grid>
            )}
          </Stack>
          {section?.showButton && section?.showButton === 'yes' && (
            //   section?.buttonText !== '' &&
            // section?.buttonText !== UNDEFINED &&
            //   section?.buttonText !== null &&
            <Stack
              direction='row'
              justifyContent={{ xs: 'center', md: 'flex-end' }}
            >
              <ButtonStyled
                disabled={fieldDisable}
                type={BUTTON_TYPE.BUTTON}
                text={section?.buttonText}
                width={169}
                height={40}
                loading={loading}
                radius={4}
                onClick={(event: any) => {
                  event?.preventDefault();
                  event?.stopPropagation(); // Prevent parent click event
                  handleButtonClick({ section, type: 'day' });
                }}
              />
            </Stack>
          )}
        </Box>
      )}
    </Fragment>
  );
};

export default RenderDayFields;
