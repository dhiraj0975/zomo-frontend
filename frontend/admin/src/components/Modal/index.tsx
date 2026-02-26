// Libraries
import Modal from '@mui/material/Modal';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import IconButton from '@mui/material/IconButton';

// Common Components
import Button from '@/components/Button';

// Utils
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

// Icons
import CloseIcon from '@mui/icons-material/Close';

const CardStyled: any = styled(Card)`
  &&.MuiPaper-root {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: ${({ width }: any) => width || 100}px;
    background-color: var(--color-body-background);
    border-radius: 12px;
    overflow: unset;

    &:focus-visible {
      outline: none;
    }

    @media (min-width: 320px) and (max-width: 991px) {
      width: 90%;
    }
  }

  .content-section {
    overflow: auto;
    max-height: calc(100vh - 5rem);

    .footer-section {
      display: flex;
      justify-content: center;
      align-items: center;
      grid-gap: 10px;
    }
  }

  .close-icon {
    position: absolute;
    top: 5px;
    right: 5px;
    z-index: 1;

    svg {
      fill: var(--color-common-icon);
    }
  }
`;

const ModalStyled = ({
  title,
  customTitle,
  open,
  content,
  width,
  onSave,
  onClose,
  onCancel,
  titlePosition,
  yesButtonText,
  yesButtonTextWidth,
  yesButtonLoading,
  yesButtonDisabled,
  hideButtons,
  hideCancelButtons,
  showCloseIcon,
}: any) => {
  return (
    <Modal open={open} onClose={onClose} disableEnforceFocus>
      <CardStyled className='modal-card' width={width}>
        {showCloseIcon && (
          <IconButton className='close-icon' onClick={onClose}>
            <CloseIcon />
          </IconButton>
        )}
        <Box
          className='content-section'
          padding={{ xs: 2.5, lg: 3.8, xl: 3.8 }}
        >
          {title && (
            <Typography
              fontSize={22}
              fontWeight={600}
              marginBottom={3.75}
              color='var(--color-button-background-alt)'
              textAlign={titlePosition || 'left'}
            >
              {title}
            </Typography>
          )}
          {customTitle}
          {content}
          {!hideButtons && (
            <Box
              className='footer-section'
              marginTop={{ xs: 2.5, lg: 3.8, xl: 3.8 }}
            >
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={onSave}
                text={yesButtonText || 'Save'}
                width={yesButtonTextWidth || 86}
                loading={yesButtonLoading}
                disabled={yesButtonDisabled}
              />
              {!hideCancelButtons && (
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  backgroundColor='var(--color-button-background-secondary)'
                  textColor='var(--color-button-text-secondary)'
                  borderColor='var(--color-button-background-secondary)'
                  onClick={() => (onCancel ? onCancel() : onClose())}
                  width={86}
                  text='Cancel'
                />
              )}
            </Box>
          )}
        </Box>
      </CardStyled>
    </Modal>
  );
};

export default ModalStyled;
