// Libraries
import { useRef } from 'react';
import styled from '@emotion/styled';
import clsx from 'clsx';

// Utils
import { NULL } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { FormikProps } from 'formik';
import { useTranslation } from '@/contexts/LangContext';

const TextFieldStyled: any = styled(TextField, {
  shouldForwardProp: (prop) =>
    prop !== 'textColor' &&
    prop !== 'error' &&
    prop !== 'borderRadius' &&
    prop !== 'maxWidth',
})<{
  textColor?: string;
  error?: boolean;
  borderRadius?: string;
  maxWidth?: string;
}>`
  width: 100%;
  max-width: ${({ maxWidth }: any) => maxWidth};

  & .MuiInputLabel-root {
    font-size: 14px;
    font-weight: 400;
    color: var(--placeholder-text-color);
  }

  .MuiInputLabel-root.Mui-focused {
    color: ${({ textColor, error }: any) =>
      error
        ? 'var(--error-text-color) !important'
        : textColor || 'var(--primary-button-background-color) !important'};
  }

  & .MuiOutlinedInput-root {
    font-size: 14px;
    font-weight: 400;
    padding-right: 10px;
    border-radius: 8px;

    & .MuiOutlinedInput-notchedOutline {
      border-color: ${({ borderColor, error }: any) =>
        borderColor || error
          ? 'var(--error-text-color)'
          : 'var(--input-border-color) !important'};
    }

    &.Mui-focused .MuiOutlinedInput-notchedOutline {
      border-color: var(--primary-button-background-color) !important;
    }

    & .MuiOutlinedInput-input {
      &::placeholder {
        textoverflow: 'ellipsis !important';
        color: 'blue';
      }
    }
  }
`;

const ColorBoxStyled: any = styled(Box)`
  width: fit-content;
  height: 100%;
  position: relative;
  font-size: 16px;
  font-weight: 500;
  color: var(--input-text-color);
  display: flex;
  align-items: center;
  cursor: pointer;
  text-transform: uppercase;

  &&.border-set {
    input {
      border: 1px solid #e4e4e4;
    }
  }

  input[type='color'] {
    width: ${({ size }: any) => size || '38px'};
    height: ${({ size }: any) => size || '38px'};
    border: none;
    cursor: pointer;
    -webkit-appearance: none;
    background: transparent;
    text-transform: uppercase;
  }

  input[type='color']::-webkit-color-swatch-wrapper {
    padding: 0;
    border-radius: 4px;
  }

  input[type='color']::-webkit-color-swatch {
    border: none;
    border-radius: ${({ borderRadius }: any) => borderRadius || '4px'};
  }
`;

interface ColorPickerProps {
  formik: FormikProps<any>;
  className?: string;
  name: string;
  placeholder?: string;
  label: string;
  // mb?: number;
  onlyColorBox?: boolean;
  disabled?: boolean;
  size?: string;
  value?: string;
  required?: boolean;
  showColorCode?: boolean;
  borderRadius?: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  formik,
  className,
  name,
  placeholder = '',
  label,
  // mb,
  disabled,
  onlyColorBox = false,
  size,
  value,
  required,
  showColorCode = true,
  borderRadius,
}) => {
  const { t } = useTranslation();
  const colorInput: any = useRef(NULL);
  const showError: any = formik.touched[name] && formik.errors[name];

  const onClickColorPicker = () => {
    colorInput.current.click();
  };

  return (
    <Box>
      {onlyColorBox ? (
        <Stack direction={'row'} gap={'10px'} alignItems={'center'}>
          <ColorBoxStyled
            onClick={onClickColorPicker}
            size={size}
            className={clsx(
              className,
              formik?.values[name] === '#ffffff' && 'border-set'
            )}
          >
            <input
              {...formik.getFieldProps(name)}
              type='color'
              ref={colorInput}
              name={name}
              disabled={disabled}
              required={required}
            />
          </ColorBoxStyled>
          {showColorCode && (
            <Typography>{formik?.values[name] || value}</Typography>
          )}
        </Stack>
      ) : (
        <TextFieldStyled
          {...formik.getFieldProps(name)}
          value={formik?.values[name]}
          placeholder={t(placeholder)}
          disabled={disabled}
          label={t(label)}
          borderRadius={borderRadius}
          slotProps={{
            input: {
              endAdornment: (
                <ColorBoxStyled
                  onClick={onClickColorPicker}
                  className={clsx(
                    className,
                    formik?.values[name] === '#ffffff' && 'border-set'
                  )}
                >
                  <input
                    {...formik.getFieldProps(name)}
                    type='color'
                    ref={colorInput}
                    name={name}
                    disabled={disabled}
                  />
                </ColorBoxStyled>
              ),
            },
          }}
          required={required}
          variant='outlined'
        />
      )}
      {showError && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {showError || ''}
        </Typography>
      )}
    </Box>
  );
};

export default ColorPicker;
