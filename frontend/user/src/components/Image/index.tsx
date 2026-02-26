// Libraries
import styled from '@emotion/styled';
import Image from 'next/image';
import Stack from '@mui/material/Stack';

// Common Components
import { placeholder } from '@/styles/common';
const TextFieldWrapper = styled(Image)`
  margin-bottom: ${({ mb }: any) => mb || 0};

  &&.MuiFormControl-root.MuiTextField-root {
    width: 86%;
  }

  &&.fill.MuiFormControl-root.MuiTextField-root {
    .MuiFormLabel-root.MuiInputLabel-root {
      margin-top: 18px;
    }

    .MuiInputBase-input.MuiOutlinedInput-input {
      padding-top: 25px;
    }
  }

  .MuiFormLabel-root.MuiInputLabel-root {
    font-size: 16px;
    font-weight: 400;
    color: ${({ error }: any) =>
      error ? 'var(--error-text-color)' : 'var(--box-input-label-color)'};
    font-family: unset;
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    font-size: 18px;
    font-weight: 400;
    color: ${({ error }: any) =>
      error ? 'var(--error-text-color)' : 'var(--body-text-color)'};
    width: 100%;
    font-family: unset;
    ${placeholder()};
  }

  .MuiOutlinedInput-notchedOutline {
    border: none !important;
  }
`;

const ImageImport = ({ src, width, height, alt }: any) => {
  return (
    <Stack>
      <TextFieldWrapper src={src} width={width} height={height} alt={alt} />
    </Stack>
  );
};

export default ImageImport;
