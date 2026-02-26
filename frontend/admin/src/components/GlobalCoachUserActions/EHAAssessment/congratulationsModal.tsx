// Libraries
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

// Common Components
import Modal from '@/components/Modal';

const BoxStyled = styled(Box)`
  img {
    position: absolute;
    top: 0%;
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background-color: var(--color-body-background);
  }
`;

const ThanksYouModal = ({ openModal, confirm }: any) => {
  return (
    <Modal
      open={openModal}
      width={480}
      onSave={confirm}
      yesButtonText='View Results'
      yesButtonTextWidth={120}
      hideCancelButtons
      content={
        <BoxStyled>
          <Image
            src='/images/challenge_icons/congratulations.png'
            alt='Congratulations Icon'
            width={100}
            height={100}
            priority
          />
          <Typography
            fontSize={18}
            lineHeight={'26px'}
            marginTop={5}
            textAlign='center'
          >
            Congratulations! You have Completed this Wellness Activity.
          </Typography>
        </BoxStyled>
      }
    />
  );
};

export default ThanksYouModal;
