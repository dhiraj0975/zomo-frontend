import React from 'react';
import Button from '@/components/Button';
import RenderHTMLText from '../HTMLText';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { CovidPassportSvg } from '@/images/icons/input';
import { ApprovedSvg, DeclinedSvg } from '../Dialog/StatusSvg';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { resolveCssVariable } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  position: absolute;
  top: 8%;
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
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const CovidPassPostAproAndDisap = ({ close, userData, popupDetails }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [loading, setLoading] = React.useState(false);

  const handlePrint = () => {
    const themeColor = resolveCssVariable('var(--theme-color)');

    const approvedSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 250 250" fill="none">
      <g>
        <path
          d="M130.74,2.79l25.19,15.53,29.51,2.25c7.07.54,13.23,5.02,15.93,11.58l11.25,27.37,22.55,19.16c5.4,4.59,7.76,11.84,6.09,18.73l-6.98,28.76,6.98,28.76c1.67,6.89-.68,14.14-6.09,18.73l-22.55,19.16-11.25,27.37c-2.7,6.56-8.86,11.04-15.93,11.58l-29.51,2.25-25.19,15.53c-6.04,3.72-13.66,3.72-19.69,0l-25.19-15.53-29.51-2.25c-7.07-.54-13.23-5.02-15.93-11.58l-11.25-27.37-22.55-19.16c-5.4-4.59-7.76-11.84-6.09-18.73l6.98-28.76L.53,97.4c-1.67-6.89.68-14.14,6.09-18.73l22.55-19.16,11.25-27.37c2.7-6.56,8.86-11.04,15.93-11.58l29.51-2.25,25.19-15.53c6.04-3.72,13.66-3.72,19.69,0Z"
          fill="${themeColor}"
        />
        <polyline
          points="184.48 82.12 96.41 170.19 64.34 138.12"
          style="fill:none;stroke:#fff;stroke-linecap:round;stroke-miterlimit:10;stroke-width:7.02;"
        />
      </g>
    </svg>
    `;

    const declinedSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 250 250" fill="none">
      <g>
        <path
          d="M130.74,2.79l25.19,15.53,29.51,2.25c7.07.54,13.23,5.02,15.93,11.58l11.25,27.37,22.55,19.16c5.4,4.59,7.76,11.84,6.09,18.73l-6.98,28.76,6.98,28.76c1.67,6.89-.68,14.14-6.09,18.73l-22.55,19.16-11.25,27.37c-2.7,6.56-8.86,11.04-15.93,11.58l-29.51,2.25-25.19,15.53c-6.04,3.72-13.66,3.72-19.69,0l-25.19-15.53-29.51-2.25c-7.07-.54-13.23-5.02-15.93-11.58l-11.25-27.37-22.55-19.16c-5.4-4.59-7.76-11.84-6.09-18.73l6.98-28.76L.53,97.4c-1.67-6.89.68-14.14,6.09-18.73l22.55-19.16,11.25-27.37c2.7-6.56,8.86-11.04,15.93-11.58l29.51-2.25,25.19-15.53c6.04-3.72,13.66-3.72,19.69,0Z"
          fill="${themeColor}"
        />
        <line
          x1="164.97" y1="82.12" x2="76.9" y2="170.19"
          style="fill:none;stroke:#fff;stroke-linecap:round;stroke-miterlimit:10;stroke-width:7.02;"
        />
        <line
          x1="76.9" y1="82.12" x2="164.97" y2="170.19"
          style="fill:none;stroke:#fff;stroke-linecap:round;stroke-miterlimit:10;stroke-width:7.02;"
        />
      </g>
    </svg>
    `;

    const iconSvg =
      popupDetails?.approval_status === 1 ? approvedSvg : declinedSvg;

    const printContent = document.querySelector('.print-this')?.innerHTML;

    // Create a hidden iframe
    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentDocument || iframe.contentWindow?.document;

    if (doc) {
      doc.open();
      doc.write(`
        <html>
        <head>
          <style>
            @media print {
              @page {
                margin: 0;
              }
              body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 0;
              }
              .footer {
                position: fixed;
                bottom: 10px;
                right: 20px;
                font-size: 10px;
              }
              .container {
                padding: 40px 30px;
                text-align: center;
              }
              .icon-wrapper {
                text-align: center;
                margin-top: 20px;
              }
              .icon {
                margin-bottom: 20px;
              }
              .user-id {
                font-weight: bold;
                font-size: 14px;
              }
              .title {
                margin-top: 20px;
                font-size: 18px;
                font-weight: bold;
              }
              .description {
                margin-top: 20px;
                font-size: 12px;
                text-align: justify;
                padding: 0 40px;
              }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="icon-wrapper">
              <div class="icon">
                ${iconSvg}
              </div>
              <div class="user-id">#${userData?.code}</div>
            </div>
            <div class="title">${userData?.full_name}</div>
            <div class="description">
            ${printContent}
            </div>
          </div>
        </body>
      </html>
    `);
      doc.close();

      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    }

    // Remove iframe after print
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  };

  const ClosePopUp = async () => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/update-popup', {
        popup_name: 'covidPassport',
        user_id: user?.id,
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        setLoading(false);
        close();
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <div>
      <Box minHeight={710} position='relative'>
        <StyledBox>
          <StyledBox>
            {popupDetails?.approval_status === 1 ? (
              <ApprovedSvg fillColor='var(--theme-color)' />
            ) : (
              <DeclinedSvg fillColor='var(--theme-color)' />
            )}
          </StyledBox>
        </StyledBox>
        <StyledBox2>
          <Typography
            variant='body2'
            fontWeight={800}
            color='var(--primary-text-color)'
            textAlign='center'
            mb={'20px'}
            mt={'85px'}
          >
            #{userData?.code}
          </Typography>
          <Typography
            variant='h2'
            fontSize='1.375rem'
            fontWeight='800'
            color='var(--primary-text-color)'
            textAlign='center'
            mb={1}
            textOverflow='ellipsis'
            overflow='hidden'
            whiteSpace='nowrap'
            width='90%'
            title={userData?.full_name}
          >
            {userData?.full_name}
          </Typography>
          {popupDetails?.passport_description && (
            <Box
              className='print-this'
              textAlign='center'
              sx={{
                overflowY: 'auto',
                maxHeight: '100px',
                width: '100%',
                padding: '10px',
              }}
            >
              <RenderHTMLText text={popupDetails?.passport_description} />
            </Box>
          )}
          <Box textAlign='center' mt={4.3} mb={2}>
            <Button
              className='outline-primary'
              onClick={() => ClosePopUp()}
              text='Close'
              HoverbgColor='var(--primary-button-background-color)'
              HoverColor='white'
              mr={10}
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              text='Print'
              width={119}
              onClick={() => handlePrint()}
            />
          </Box>
          <Box display='flex' justifyContent='center' width='100%'>
            <CovidPassportSvg />
          </Box>
        </StyledBox2>
      </Box>
    </div>
  );
};

export default CovidPassPostAproAndDisap;
