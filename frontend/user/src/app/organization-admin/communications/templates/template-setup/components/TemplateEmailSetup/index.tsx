import Button from '@/components/Button';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import React, { Fragment } from 'react';
import Sidebar from './Sidebar';
import { RedoSVG, UndoSVG } from './icons';
import ZomoLoadingScreen from '@/components/Zomo_Loading';

const TemplateEmailSetup = ({
  loading,
  templateData,
}: {
  loading: boolean;
  templateData: any;
}) => {
  return (
    <Fragment>
      <Typography
        variant='h2'
        fontWeight={500}
        color={'var(--body-text-color)'}
        mb={'25px'}
      >
        Communications
      </Typography>
      <Card
        sx={{
          backgroundColor: 'var(--card-background-color)',
          borderRadius: '12px',
          boxShadow: '0px 10px 10px 0px #0000000A',
        }}
      >
        {loading ? (
          <ZomoLoadingScreen />
        ) : (
          <Fragment>
            {/*  Header */}
            <Stack
              direction={'row'}
              flexWrap={'wrap'}
              justifyContent={'space-between'}
              alignItems={'center'}
              padding={'24px'}
              gap={'24px'}
            >
              <Typography variant='h2' fontWeight={500}>
                Email Template
              </Typography>
              <Stack direction={'row'} gap={'14px'}>
                <IconButton
                  sx={{
                    padding: '0 15px',
                    border: '1px solid var(--primary-button-background-color)',
                    color: 'var(--primary-button-background-color)',
                    borderRadius: '4px',
                  }}
                >
                  <RedoSVG />
                </IconButton>
                <IconButton
                  sx={{
                    padding: '0 15px',
                    border: '1px solid var(--primary-button-background-color)',
                    color: 'var(--primary-button-background-color)',
                    borderRadius: '4px',
                  }}
                >
                  <UndoSVG />
                </IconButton>
                <Button text={'Change Background'} width={'auto'} />
                <Button text={'Save'} width={'auto'} />
                <Button
                  className='outline-primary'
                  text={'Cancel'}
                  width={'auto'}
                />
              </Stack>
            </Stack>
            {/* Sidebar */}
            <Sidebar />
          </Fragment>
        )}
      </Card>
    </Fragment>
  );
};

export default TemplateEmailSetup;
