// Libraries
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';

// Common Components
import Modal from '@/components/Modal';

// Icons
import { AcceptIcon } from '@/images/icons';

const BoxStyled = styled(Box)`
  svg {
    position: absolute;
    top: 0%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 70px;
    height: 70px;
  }
`;

const ThanksYouModal = ({ openModal, toggle, confirm }: any) => {
  return (
    <Modal
      open={openModal}
      width={480}
      // onClose={toggle}
      onSave={confirm}
      yesButtonText='Ok'
      hideCancelButtons
      content={
        <BoxStyled>
          <AcceptIcon />
          <Typography
            fontSize={18}
            lineHeight={'26px'}
            marginTop={3.75}
            textAlign='center'
          >
            Thank you. The Form Has Been Submitted.
          </Typography>
        </BoxStyled>
      }
    />
  );
};

export default ThanksYouModal;
