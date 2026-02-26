import React from 'react';

import Input from '@mui/material/Input';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import clsx from 'clsx';
import { useTranslation } from '@/contexts/LangContext';

interface Props {
  name: string;
  label?: string;
  type?: string;
  placeholder?: string;
  showPasswordToggle?: boolean;
  isPassword?: boolean;
  formik: any;
}

const SimpleInput: React.FC<Props> = ({
  name,
  label,
  type,
  placeholder = '',
  showPasswordToggle = false,
  isPassword = false,
  formik,
}) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Input
      {...formik.getFieldProps(name)}
      className={clsx(isPassword && 'password', formik?.values[name] && 'fill')}
      type={showPassword ? 'text' : type}
      placeholder={t(placeholder)}
      fullWidth
      error={formik.touched[name] && !!formik.errors[name]}
      endAdornment={
        showPasswordToggle && (
          <InputAdornment position='end'>
            <IconButton onClick={togglePasswordVisibility} edge='end'>
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        )
      }
    />
  );
};

export default SimpleInput;
