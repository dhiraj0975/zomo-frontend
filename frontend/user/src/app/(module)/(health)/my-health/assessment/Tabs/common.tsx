import React, { Fragment, useState } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useTranslation } from '@/contexts/LangContext';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import {
  CongratulationSvg,
  NoDataFoundSvg,
} from '@/images/common/comminSvgFile';
import CardStyled from '@/components/Card';
import ModalStyled from '@/components/Modal';
import RenderHTMLText from '@/components/HTMLText';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZomoLoadingScreen from '@/components/Zomo_Loading';

export const QuestionLoader = () => {
  return (
    <Fragment>
      <Grid size={{ xs: 0.5 }} mb={2}>
        <Skeleton
          variant='rectangular'
          style={{
            width: '35px',
            height: '35px',
            borderRadius: '50%',
          }}
        />
      </Grid>
      <Grid size={{ xs: 11.5 }} mb={2}>
        <Skeleton
          variant='rectangular'
          style={{
            width: '60%',
            height: '40px',
          }}
        />
      </Grid>
      <Grid size={{ xs: 0.5 }} mb={2}></Grid>
      <Grid size={{ xs: 11.5 }} mb={3}>
        <Stack direction='row' gap={2}>
          <Skeleton
            variant='rectangular'
            style={{
              width: '20%',
              height: '30px',
            }}
          />
          <Skeleton
            variant='rectangular'
            style={{
              width: '20%',
              height: '30px',
            }}
          />
        </Stack>
      </Grid>
    </Fragment>
  );
};

export const SuccessModel = ({ modalopen, setmodalopen }: any) => {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <Modal
      open={modalopen}
      width={800}
      onClose={() => setmodalopen(false)}
      title=''
    >
      <Box
        display={'flex'}
        flexDirection={'column'}
        justifyContent={'center'}
        alignItems={'center'}
        textAlign='center'
      >
        <Box height='17.125rem' width='17.125rem' marginBottom={'2rem'}>
          <CongratulationSvg themeColor='var(--theme-color)' />
        </Box>
        <Typography
          fontSize='1.375rem'
          fontWeight={500}
          mb={1}
          textAlign='center'
        >
          {t(`Congratulations! You have Completed this Wellness Activity.`)}
        </Typography>

        <Box mt={3}>
          <Button
            width='fit-content'
            className='outline-primary'
            onClick={() => {
              setmodalopen(false);
              router.push('/my-health/results');
            }}
            text='View Results'
            HoverbgColor='var(--theme-color)'
            HoverColor='white'
          />
        </Box>
      </Box>
    </Modal>
  );
};

export const CommonQuestionLayout = ({
  number,
  textComponent,
  isRequired,
}: {
  number: number;
  textComponent: React.ReactNode;
  isRequired?: boolean | undefined;
}) => {
  const { t } = useTranslation();
  return (
    <Box
      mb={{ xs: 2, sm: 2.5, md: 3 }}
      gap={2}
      display={'flex'}
      flexDirection={'row'}
      alignItems={'center'}
    >
      <Box
        minWidth={32}
        maxHeight={32}
        height={32}
        width={32}
        display='flex'
        borderRadius='50%'
        justifyContent='center'
        alignItems='center'
        bgcolor='var(--theme-opacity-20)'
        alignSelf={'baseline'}
      >
        <Typography
          fontSize='1rem'
          whiteSpace='nowrap'
          lineHeight='1rem'
          mt={0.5}
        >
          {number < 10 ? `0${number}` : number}
        </Typography>
      </Box>
      <Typography fontSize={'1rem'} component='div' fontWeight={'500'}>
        {textComponent}{' '}
        {isRequired === false ? (
          <Typography
            component='span'
            fontSize='0.875rem'
            fontWeight={400}
            color='var(--light-color)'
            ml={0.5}
          >
            {`(${t('Optional')})`}
          </Typography>
        ) : (
          isRequired && (
            <Typography component='span' color='var(--error-text-color)'>
              *
            </Typography>
          )
        )}
      </Typography>
    </Box>
  );
};

export const InfoModalCard = ({
  title,
  description,
  isResultPage = false,
}: {
  title: string;
  description: string;
  isResultPage?: boolean;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* CARD Preview */}
      <CardStyled boxShadow='none' p={'20px'} mb={isResultPage ? 0.5 : 24}>
        <Box
          display='flex'
          justifyContent='space-between'
          alignItems='center'
          onClick={() => setOpen(true)}
          style={{ cursor: 'pointer' }}
        >
          {isResultPage ? (
            <RenderHTMLText
              text={title}
              fontSize='1rem'
              fontWeight={600}
              sx={{
                '& h4': {
                  margin: 0,
                },
              }}
            />
          ) : (
            <Typography fontSize='1rem' fontWeight={600}>
              {title}
            </Typography>
          )}

          <ChevronRightIcon sx={{ cursor: 'pointer' }} />
        </Box>
      </CardStyled>

      {/* MODAL */}
      <ModalStyled
        RenderHTMLText={isResultPage ? true : false}
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        width={800}
        closeButton={true}
      >
        <RenderHTMLText text={description} color={'var(--light-color)'} />
      </ModalStyled>
    </>
  );
};

export const RenderLoading = () => {
  return (
    <>
      <CardStyled>
        <ZomoLoadingScreen />
      </CardStyled>
    </>
  );
};

export const RenderError = () => {
  return (
    <>
      <CardStyled>
        <Box
          display='flex'
          flexDirection='column'
          justifyContent='center'
          alignItems='center'
          height='auto'
        >
          <NoDataFoundSvg
            line1='Please contact your'
            line2={`organization's`}
            line3='administrator'
          />
        </Box>
      </CardStyled>
    </>
  );
};
