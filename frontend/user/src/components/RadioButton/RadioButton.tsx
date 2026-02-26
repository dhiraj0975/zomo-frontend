// Icons
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import IconButton from '@mui/material/IconButton';

const radioButtonStyle = {
  padding: '0px',
  color: 'var(--primary-button-background-color)',
};

const RadioButton = ({
  checked,
  disabled = false,
  onClick,
}: {
  checked: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) => {
  return checked ? (
    <IconButton disabled={disabled} sx={radioButtonStyle}>
      <RadioButtonCheckedIcon onClick={onClick} />
    </IconButton>
  ) : (
    <IconButton disabled={disabled} onClick={onClick} sx={radioButtonStyle}>
      <RadioButtonUncheckedIcon />
    </IconButton>
  );
};

export default RadioButton;
