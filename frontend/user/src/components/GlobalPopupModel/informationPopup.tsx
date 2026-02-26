'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import { useFormik } from 'formik';
import RenderHTMLText from '../HTMLText';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import FallBackImg from '../FallBackImage/FallBackImg';
import useLangTranslation from '@/contexts/useLangTranslation';

const InformationPopup = ({ close, popupDetails, userData }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['InformationPopup'],
  });

  const formik = useFormik({
    initialValues: {
      is_nolimit: false,
    },
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery('/user/update-popup', {
          popup_name: 'information_popup',
          user_id: userData?.id,
          org_id: userData?.org_id,
        });
        if (response?.data?.success === 1) {
          setLoading(false);
          close();
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div>
      <Form onSubmit={formik.handleSubmit}>
        <Box textAlign='center'>
          <div>
            {popupDetails?.logo && (
              <FallBackImg
                src={popupDetails?.logo}
                alt='logo'
                width={499}
                height={205}
                sx={{
                  borderRadius: 10,
                  maxHeight: '13.125rem',
                  height: 'auto',
                  width: 'auto',
                }}
              />
            )}
            <Typography
              variant='h1'
              fontWeight={500}
              mt={3}
              mb={2.5}
              textAlign='center'
            >
              {popupDetails?.title}
            </Typography>
            {popupDetails?.text && (
              <RenderHTMLText
                text={popupDetails?.text}
                sx={{
                  marginBottom: 2,
                  color: 'var(--placeholder-text-color)',
                }}
              />
            )}
          </div>
          <Box>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              text='Continue'
              effect='progress'
              width={119}
              mr={10}
            />
          </Box>
        </Box>
      </Form>
    </div>
  );
};

export default InformationPopup;
