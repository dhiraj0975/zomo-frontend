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
const SvgBox = styled(Box)`
  position: absolute;
  top: 0;
`;

const DialogContainer = styled(DialogContent)<{ $isMobile: boolean }>`
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '550px')};
  overflow-y: unset;
  padding: 0px;
  display: flex;
  justify-content: center;
  align-items: center;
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
        <DialogContainer $isMobile={isMobile}>
          <SvgBox>
            <ApprovedSvg fillColor='var(--theme-color)' />
          </SvgBox>

          <Box
            mt={9}
            bgcolor='var(--card-background-color)'
            borderRadius='8px'
            p={3}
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
        </DialogContainer>
      </Dialog>
    </>
  );
};

export default FormModal;
