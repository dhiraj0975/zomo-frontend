import ModalStyled from '@/components/Modal';
import React from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { ApprovedSvg } from '@/components/Dialog/StatusSvg';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import {
  BUTTON_VARIANT_TYPE,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import DialogContent from '@mui/material/DialogContent';
import Dialog from '@mui/material/Dialog';
import useMediaQuery from '@mui/material/useMediaQuery';
const StyledBox = styled(Box)`
  position: absolute;
  top: 20%;
  z-index: 10000;
  left: 50%;
  transform: translate(-50%, -50%);

  .MuiPaper-root {
    background-color: transparent !important;
  }
`;

const StyledBox2 = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  background-color: var(--body-background-color);
  min-height: 270px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0px 0px 10px 0px #0000001a;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;
const FormModal = ({
  showModel,
  setShowModel,
  setPopupDisplay,
  formik,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  return (
    <>
      <Dialog
        open={showModel}
        onClose={() => setShowModel(false)}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        className='dialog-popup'
      >
        <DialogContent
          sx={{
            width: isMobile ? '100%' : '550px',
            overflowY: 'unset',
            padding: '0px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: '0',
            }}
          >
            <ApprovedSvg fillColor='var(--theme-color)' />
          </Box>

          <Box
            mt={9}
            sx={{
              backgroundColor: 'var(--card-background-color)',
              borderRadius: '8px',
              padding: '24px',
            }}
          >
            <Typography
              variant='h2'
              fontWeight={500}
              color='var(--text-color)'
              textAlign='center'
              mt={9}
            >
              Are You Sure ?
            </Typography>
            <Typography
              variant='body1'
              fontWeight={400}
              color='var(--placeholder-text-color)'
              textAlign='center'
              mt={1}
              mb={2}
            >
              {formik.values?.age_gender_setting === 1 &&
              formik.values?.tobacco_setting === 1
                ? 'You selected that the individual only completed the age/gender preventive screening  as well as  physician tobacco use verification and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.'
                : formik.values?.age_gender_setting === 1
                ? 'You selected that the individual only completed the age/gender preventive screening and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.'
                : formik.values?.tobacco_setting === 1
                ? 'You selected that the individual only completed the physician tobacco use verification and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.'
                : 'You selected that the individual only completed the physician tobacco use verification and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.'}
            </Typography>
            <Box display='flex' justifyContent='center'>
              <Grid
                size={{ xs: 12 }}
                display='flex'
                justifyContent='center'
                alignItems='center'
              >
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  backgroundColor='var(--primary-button-background-color)'
                  borderColor='var(--primary-button-background-color)'
                  textColor='#fff'
                  width='100px'
                  mb={8}
                  mr={14}
                  fontSize={16}
                  weight={500}
                  text='Proceed'
                  onClick={() => {
                    setPopupDisplay(false);
                    setShowModel(false);
                    formik.handleSubmit();
                  }}
                />
                <Button
                  variant={BUTTON_VARIANT_TYPE.OUTLINED}
                  backgroundColor='transparent'
                  borderColor='var(--primary-button-background-color)'
                  textColor='var(--primary-button-background-color)'
                  width='100px'
                  mb={8}
                  fontSize={16}
                  weight={500}
                  text='Cancel'
                  onClick={() => {
                    setShowModel(false);
                  }}
                />
              </Grid>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FormModal;
