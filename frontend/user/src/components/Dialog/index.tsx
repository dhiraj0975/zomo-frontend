import React, { Fragment, useState } from 'react';
import Button from '@/components/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import { BUTTON_TYPE, SCREEN_SOLUTION } from '@common/constants/defaults';
import Typography from '@mui/material/Typography';
import {
  ApprovedSvg,
  DeclinedSvg,
  ServeyFailSvg,
  ServeyPassSvg,
} from './StatusSvg';
import { useTranslation } from '@/contexts/LangContext';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import RenderHTMLText from '../HTMLText';

interface CommentPopProps {
  open: boolean;
  handleClose: () => void;
  title?: string | any;
  content: string;
  displayTitle?: boolean;
  contentMt?: string;
  titleMarginTop?: string;
  UserServeyPopupShow?: boolean;
  contentDesc?: string;
  contentText?: string;
}

const DiologPopup: React.FC<CommentPopProps> = ({
  open,
  handleClose,
  title,
  displayTitle = true,
  content,
  contentMt,
  titleMarginTop,
  UserServeyPopupShow,
  contentDesc,
  contentText,
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  return (
    <Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        className='dialog-popup'
        sx={{
          '.MuiDialog-paper': {
            backgroundImage: 'none',
            margin: isMobile ? '0' : 'auto',
          },
        }}
      >
        <DialogContent
          sx={{
            textAlign: 'center',
            minWidth: '100%',
            width: isMobile ? '100%' : '547px',
            overflowY: 'unset',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            {UserServeyPopupShow ? (
              title === 'Approved' || title === 'Passed' ? (
                <ServeyPassSvg fillColor='var(--theme-color)' />
              ) : (
                <ServeyFailSvg fillColor='var(--theme-color)' />
              )
            ) : title === 'Approved' || title === 'Passed' ? (
              <ApprovedSvg fillColor='var(--theme-color)' />
            ) : (
              <DeclinedSvg fillColor='var(--theme-color)' />
            )}
          </Box>
          <Box
            sx={{
              backgroundColor: 'var(--body-background-color)',
              borderRadius: '8px',
              padding: '1.5rem',
              marginTop: '75px',
              paddingTop: '2.5rem',
            }}
          >
            {displayTitle && (
              <Typography
                variant='h2'
                fontWeight={500}
                textAlign='center'
                mt={titleMarginTop}
              >
                {t(title)}
              </Typography>
            )}
            {content && (
              <Box
                overflow='auto'
                maxHeight={'calc(100vh - 500px)'}
                mt={contentMt ? contentMt : '45px'}
              >
                <DialogContentText
                  id='alert-dialog-description'
                  sx={{
                    color: 'var(--box-input-label-color)',
                  }}
                >
                  {t(content)}
                </DialogContentText>
              </Box>
            )}
            {contentText && (
              <Typography
                variant='h2'
                fontWeight={500}
                mt={2}
                textAlign='center'
              >
                {contentText}
              </Typography>
            )}

            {contentDesc && (
              <Typography
                mt={2}
                color='var(--light-text-color)'
                textAlign='center'
              >
                <RenderHTMLText text={contentDesc} />
              </Typography>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              text='Okay'
              width={66}
              height={42}
              onClick={handleClose}
              backgroundColor={
                title === 'Approved' || title === 'Passed'
                  ? 'var(--primary-button-background-color)'
                  : 'var(--error-text-color)'
              }
              borderColor={
                title === 'Approved' || title === 'Passed'
                  ? 'var(--primary-button-background-color)'
                  : 'var(--error-text-color)'
              }
              mt={24}
            />
          </Box>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
};

export default DiologPopup;
