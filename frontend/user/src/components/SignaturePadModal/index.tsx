import { useRef, useState, FC } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ClearIcon from '@mui/icons-material/Clear';
import CheckIcon from '@mui/icons-material/Check';
import UndoIcon from '@mui/icons-material/Undo';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from '@/contexts/LangContext';
import Image from 'next/image';
import { NULL } from '@common/constants/defaults';
import { dataUrlToFile } from '@common/helpers/document';

const SignaturePadModalContainer = styled.div`
  position: relative;
  width: 70%;

  .signatureCanvas {
    border: 1px dashed var(--input-border-color);
    width: 100%;
    border-radius: 6px;
    background: #fff;
  }

  .actions {
    position: absolute;
    top: 6px;
    right: 6px;
    display: flex;
    gap: 6px;
    z-index: 2;
  }
`;

interface SignaturePadModalProps {
  setImageURL?: (arg: { file: File | string; fileView: string }) => void;
  label?: string;
  formik: any;
  name: string;
  fieldTouched?: boolean;
  fieldError?: string;
  showundoButton?: boolean;
  value?: string;
}

const SignaturePadModal: FC<SignaturePadModalProps> = ({
  setImageURL,
  label,
  formik,
  name,
  fieldTouched,
  fieldError,
  showundoButton = true,
  value,
}) => {
  const { t } = useTranslation();
  const sigCanvas = useRef<SignatureCanvas | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [savedImage, setSavedImage] = useState<string | null>(null);

  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);

  /** Clear all strokes */
  const clearSignature = () => {
    sigCanvas.current?.clear();
    setImageURL && setImageURL({ file: '', fileView: '' });
    setHasStarted(false);
  };

  /** Undo last stroke */
  const undoLastStroke = () => {
    if (!sigCanvas.current) return;
    const data = sigCanvas.current.toData();
    if (data.length > 0) {
      data.pop(); // remove the last stroke
      sigCanvas.current.fromData(data); // redraw remaining strokes
    }
  };

  /** Save as image */
  const saveSignature = async () => {
    if (!sigCanvas.current || sigCanvas.current.isEmpty()) return;
    const imageUrl = sigCanvas.current
      .getTrimmedCanvas()
      .toDataURL('image/png');
    const file: any = await dataUrlToFile(
      imageUrl,
      'signature.png',
      'image/png'
    );
    setImageURL && setImageURL({ file, fileView: imageUrl });
    // setImageURL(imageUrl);
    setSavedImage(imageUrl);
    formik?.setFieldValue(name, file);
  };

  /** Delete saved image */
  const handleDelete = () => {
    setSavedImage(null);
    setImageURL && setImageURL({ file: '', fileView: '' });
    sigCanvas.current?.clear();
    setHasStarted(false);
    formik?.setFieldValue(name, '');
  };

  return (
    <SignaturePadModalContainer>
      {label && (
        <Typography variant='h4' mb={1}>
          {t(label)}
        </Typography>
      )}

      {/* === If signature is saved, show preview === */}
      {savedImage ? (
        <Box position='relative'>
          <div className='actions'>
            <Tooltip title={t('Delete')}>
              <IconButton
                size='small'
                color='error'
                onClick={handleDelete}
                aria-label='delete signature'
              >
                <DeleteIcon fontSize='small' />
              </IconButton>
            </Tooltip>
          </div>

          <Image
            src={savedImage}
            alt='Saved Signature'
            width={400}
            height={100}
            quality={100}
            unoptimized
            style={{ objectFit: 'none' }}
          />
        </Box>
      ) : (
        // === Otherwise, show the signature pad ===
        <Box position='relative'>
          <div className='actions'>
            {showundoButton ? (
              <Tooltip title={t('Undo')}>
                <IconButton
                  size='small'
                  color={hasStarted ? 'primary' : 'default'}
                  onClick={hasStarted ? undoLastStroke : undefined}
                  aria-label='undo last stroke'
                >
                  <UndoIcon fontSize='small' />
                </IconButton>
              </Tooltip>
            ) : null}

            <Tooltip title={t('Clear')}>
              <IconButton
                size='small'
                color={hasStarted ? 'error' : 'default'}
                onClick={hasStarted ? clearSignature : undefined}
                aria-label='clear signature'
              >
                <ClearIcon fontSize='small' />
              </IconButton>
            </Tooltip>

            <Tooltip title={t('Save')}>
              <IconButton
                size='small'
                color={hasStarted ? 'success' : 'default'}
                onClick={hasStarted ? saveSignature : undefined}
                aria-label='save signature'
              >
                <CheckIcon fontSize='small' />
              </IconButton>
            </Tooltip>
          </div>

          <SignatureCanvas
            {...formik?.getFieldProps(name)}
            value={value || formik?.values[name] || NULL}
            ref={sigCanvas}
            onBegin={() => setHasStarted(true)}
            canvasProps={{ className: 'signatureCanvas' }}
          />
        </Box>
      )}

      {showError && !savedImage && (
        <Typography variant='caption' mt={0.5} color='var(--error-text-color)'>
          {t(fieldError || formik?.errors[name])}
        </Typography>
      )}
    </SignaturePadModalContainer>
  );
};

export default SignaturePadModal;
