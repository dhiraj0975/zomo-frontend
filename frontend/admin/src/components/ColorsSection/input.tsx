// Libraries
import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import clsx from 'clsx';

// Common Components
import Label from '@/components/Input/label';

// Utils
import { NULL } from '@common/constants/defaults';

const ColorBoxStyled: any = styled(Box)`
  width: fit-content;
  height: 22px;
  position: relative;
  font-size: 16px;
  font-weight: 500;
  color: var(--color-title);
  padding-left: 30px;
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
    position: absolute;
    top: -1px;
    left: -1px;
    width: 22px;
    height: 22px;
    border: none;
    cursor: pointer;
    -webkit-appearance: none;
  }

  input[type='color']::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  input[type='color']::-webkit-color-swatch {
    border: none;
  }
`;

const BoxStyled: any = styled(Box)`
  width: 100%;
  border: 1px solid var(--color-common-border);
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ error, color }: any) =>
    error ? 'var(--color-text-error)' : color || 'var(--color-title)'};
  height: ${({ height }: any) => height || 54}px;
  position: relative;
  padding: 16px;
  padding-left: 50px;
  display: flex;
  align-items: center;
  cursor: pointer;
  text-transform: uppercase;

  &:hover {
    border-color: ${({ borderColor, error }: any) =>
      borderColor || error
        ? 'var(--color-text-error)'
        : 'var(--color-common-border-focused)'};
  }

  input[type='color'] {
    position: absolute;
    top: -1px;
    left: -1px;
    width: 40px;
    height: ${({ height }: any) => height || 54}px;
    border: none;
    cursor: pointer;
    -webkit-appearance: none;
  }

  input[type='color']::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  input[type='color']::-webkit-color-swatch {
    border-radius: 6px 0 0 6px;
    border: none;
  }
`;

const GroupButtons = ({
  formik,
  className,
  name,
  value,
  label,
  marginBottom,
  required,
  onlyColorBox,
}: any) => {
  const colorInput: any = useRef(NULL);
  const showError = formik.touched[name] && formik.errors[name];

  const onClickColorPicker = () => {
    colorInput.current.click();
  };

  return (
    <Box>
      {label && <Label labelName={label} required={required} />}
      {onlyColorBox ? (
        <ColorBoxStyled
          marginBottom={showError ? 0.25 : marginBottom}
          onClick={onClickColorPicker}
          className={clsx(
            className,
            formik?.values[name] === '#ffffff' && 'border-set'
          )}
        >
          <input
            type='color'
            ref={colorInput}
            name={name}
            value={value || formik?.values[name]}
            onChange={(event) => formik.setFieldValue(name, event.target.value)}
          />
          {formik?.values[name]}
        </ColorBoxStyled>
      ) : (
        <BoxStyled
          color={formik?.values[name]}
          marginBottom={showError ? 0.25 : marginBottom}
          error={showError ? true : false}
          onClick={onClickColorPicker}
        >
          <input
            type='color'
            ref={colorInput}
            name={name}
            value={value || formik?.values[name]}
            onChange={(event) => formik.setFieldValue(name, event.target.value)}
          />
          {formik?.values[name]}
        </BoxStyled>
      )}
      {showError && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {formik.errors[name]}
        </Typography>
      )}
    </Box>
  );
};

export default GroupButtons;
