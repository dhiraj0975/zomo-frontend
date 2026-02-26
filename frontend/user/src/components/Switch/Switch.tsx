// Libraries
import { styled } from '@mui/material/styles';
import Switch from '@mui/material/Switch';

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: '2.125rem',
  height: '1.375rem',
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: '1rem',
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(1rem)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: '0.125rem',
    '&.Mui-checked': {
      transform: 'translateX(0.75rem)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: 'var(--primary-button-background-color)',
      },
    },
    '&.Mui-disabled': {
      pointerEvents: 'none',
      color: '#fff !important',

      '& + .MuiSwitch-track': {
        opacity: '0.3 !important',
        cursor: 'not-allowed',
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: '1.125rem',
    height: '1.125rem',
    borderRadius: '50%',
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 20,
    opacity: 1,
    backgroundColor: 'var(--back-button-color)',
    boxSizing: 'border-box',
  },
}));

const CustomizedSwitch = ({ defaultChecked, onChange, disabled }: any) => {
  return (
    <AntSwitch
      slotProps={{
        input: {
          'aria-label': 'ant design',
        },
      }}
      checked={defaultChecked}
      onChange={onChange}
      disabled={disabled}
    />
  );
};

export default CustomizedSwitch;
