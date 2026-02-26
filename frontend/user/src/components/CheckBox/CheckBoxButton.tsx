// Icons
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import IndeterminateCheckBoxIcon from '@mui/icons-material/IndeterminateCheckBox';
import IconButton from '@mui/material/IconButton';

const CheckBoxButton = ({
  checked,
  onClick,
  disabled,
  fontSize,
  hasDisplayDisabled = true,
}: {
  checked: boolean;
  onClick?: any;
  disabled?: boolean | any;
  fontSize?: string;
  hasDisplayDisabled?: boolean;
}) => {
  return (
    <IconButton
      size='small'
      disabled={disabled}
      onClick={onClick}
      sx={{
        color: 'var(--theme-color)',
        padding: 0,
        '&:hover': {
          backgroundColor: 'transparent',
        },
        
      }}
    >
      {disabled && hasDisplayDisabled ? (
        <IndeterminateCheckBoxIcon
          width={24}
          height={24}
          sx={{
            fontSize: fontSize || '1.5rem',
            color: 'var(--field-disabled-text-color)',
          }}
        />
      ) : checked ? (
        <CheckBoxIcon
          width={24}
          height={24}
          sx={{
            fontSize: fontSize || '1.5rem',
            color: 'var(--primary-button-background-color)',
          }}
        />
      ) : (
        <CheckBoxOutlineBlankIcon
          width={24}
          height={24}
          sx={{
            fontSize: fontSize || '1.5rem',
            color: 'var(--primary-button-background-color)',
          }}
        />
      )}
    </IconButton>
  );
};

export default CheckBoxButton;
