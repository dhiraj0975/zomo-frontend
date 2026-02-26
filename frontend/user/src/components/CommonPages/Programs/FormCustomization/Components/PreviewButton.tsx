// Libraries
import React, { Fragment, useState } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Visibility from '@mui/icons-material/Visibility';
import styled from '@emotion/styled';
import { FormikProps } from 'formik';
import _map from 'lodash/map';

// Common Components
import ModalStyled from '@/components/Modal';
import ZomoLoadingScreen from '@/components/Zomo_Loading';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { useServerToast } from '@/utils/serverError';

// Redux
import { previewPDF } from '@/redux/actions/oragnizationActions/programs';

// API
import { useApiQueries } from '@/api';

// Icons

const Iframe = styled.iframe`
  width: 100%;
  height: calc(100vh - 205px);
`;

const PreviewButton = ({
  formik,
  type,
  handlePreview,
}: {
  formik: FormikProps<any>;
  type: string;
  handlePreview: any;
}) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const [openPreview, setOpenPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pdf, setPdf] = useState('');
  const { user } = useAuth();
  const serverErrorToast = useServerToast();

  const handlePhysicianForm = async (payload: any) => {
    setLoading(true);
    const updatedPayload = {
      user_id: user.id,
      ...payload,
    };
    const res = await previewPDF(addUpdateQuery, updatedPayload);
    if (res?.success === 1) {
      if (res?.data.pdf) {
        setPdf(res?.data.pdf);
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      {openPreview && (
        <ModalStyled
          open={openPreview}
          width={800}
          closeButton={true}
          title={'Preview'}
          onClose={() => setOpenPreview(!openPreview)}
          stickyHeader
        >
          {loading ? (
            <ZomoLoadingScreen />
          ) : pdf ? (
            <Iframe src={`data:application/pdf;base64,${pdf}#toolbar=0`} />
          ) : (
            <Typography>{t('No Preview Available')}</Typography>
          )}
        </ModalStyled>
      )}
      <Stack
        direction={'row'}
        gap={'8px'}
        alignItems={'center'}
        sx={{
          cursor: 'pointer',
        }}
        onClick={() => {
          setOpenPreview(!openPreview);
          handlePreview(formik.values, handlePhysicianForm);
          // handlePhysicianForm(formik.values);
        }}
      >
        <Typography color='var(--primary-button-background-color)'>
          {t('Preview')}
        </Typography>
        <Visibility
          sx={{
            color: 'var(--primary-button-background-color)',
          }}
        />
      </Stack>
    </Fragment>
  );
};

export default PreviewButton;
