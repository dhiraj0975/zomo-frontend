import React, { useState, useEffect, useRef, Fragment } from 'react';
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import CustomTooltip from '../Tooltip';

interface ControlledCheckboxProps {
  label?: string;
  name: string;
  formik: any;
  title?: string;
  tooltip?: boolean;
  width?: string;
  labelColor?: string;
  onClick?: (e: any) => void | any;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  tooltipCustomClass?: string;
  padding?: string;
  textWrapStyle?: string;
  capitalizeLabel?: boolean;
  sx?: any;
  disabled?: boolean;
  isRequired?: boolean;
}

const ControlledCheckbox: React.FC<ControlledCheckboxProps> = ({
  label,
  name,
  title,
  formik,
  tooltip = true,
  width,
  onClick,
  labelColor,
  placement,
  tooltipCustomClass,
  padding,
  textWrapStyle,
  capitalizeLabel,
  sx,
  disabled = false,
  isRequired = false,
}) => {
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const { t } = useTranslation();
  const tooltipRef = useRef<HTMLDivElement>(null);

  const handleChange = (event: any) => {
    formik.setFieldValue(name, event.target.checked ? 1 : 0);
  };
  const handleClickOutside = (event: MouseEvent) => {
    if (
      tooltipRef.current &&
      !tooltipRef.current.contains(event.target as Node)
    ) {
      setTooltipOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const showError = formik.touched[name] && formik.errors[name];

  return (
    <Fragment>
      <FormGroup
        sx={{
          ...sx,
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'unset',

          width: width,
        }}
      >
        <FormControlLabel
          onChange={onClick || handleChange}
          checked={formik.values[name]}
          name={name}
          disabled={disabled}
          sx={{
            marginRight: tooltip ? 0 : 2,
            '.MuiCheckbox-root': {
              padding: padding || '7px',
            },
            '.MuiFormControlLabel-label': {
              textTransform: capitalizeLabel ? 'capitalize' : 'auto',
              color: labelColor || 'var(--placeholder-text-color)',
              fontWeight: '500',
              textWrapStyle: textWrapStyle || 'balance',
            },
          }}
          control={
            <Checkbox
              sx={{
                '&.Mui-checked': {
                  color: 'var(--primary-button-background-color)',
                },
                svg: {
                  fill: 'var(--primary-button-background-color)',
                },
                '&.Mui-disabled': {
                  opacity: 0.5,
                },
              }}
            />
          }
          label={
            <Typography variant='body2'>
              {t(label || '')}
              {isRequired && (
                <Typography component='span' color='var(--error-text-color)'>
                  {' *'}
                </Typography>
              )}
            </Typography>
          }
        />
        {tooltip && (
          <Box ref={tooltipRef}>
            <CustomTooltip
              title={t(title || '')}
              placement={placement || 'right'}
              className={tooltipCustomClass || ''}
              bgColor='var(--card-background-color)'
            >
              <IconButton>
                <InfoRoundedIcon sx={{ color: 'var(--light-icon-color)' }} />
              </IconButton>
            </CustomTooltip>
          </Box>
        )}
      </FormGroup>

      {showError && (
        <div>
          <Typography
            variant='caption'
            mb={0.5}
            color='var(--error-text-color)'
            mt={0.5}
          >
            {t(formik.errors[name])}
          </Typography>
        </div>
      )}
    </Fragment>
  );
};

export default ControlledCheckbox;
