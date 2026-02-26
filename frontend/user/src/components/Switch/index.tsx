import FormControlLabel from '@mui/material/FormControlLabel';
import useMediaQuery from '@mui/material/useMediaQuery';
import Switch, { SwitchProps } from '@mui/material/Switch';
import styled from '@emotion/styled';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const SwitchButton = (props: any) => {
  const { labelName, checked, onSwitchChange, value, inModulesuse } = props;
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Convert the checked state to 1 or 0
    const newValue = event.target.checked ? 1 : 0;
    // Call the provided onSwitchChange function with the new value
    onSwitchChange(newValue);
  };

  const IOSSwitch = styled(
    (props: SwitchProps | any) => (
      <Switch
        focusVisibleClassName='.Mui-focusVisible'
        disableRipple
        sx={{
          marginTop: isMobile ? '3px' : '9.5px',
          marginBottom: isMobile ? '3px' : '9.5px',
          marginRight: isMobile ? '7px' : '15px',
        }}
        {...props}
      />
    ),
    {
      shouldForwardProp: (prop) => !['isMobile'].includes(prop),
    }
  )(({ isMobile }) => ({
    padding: 0,
    width: isMobile ? 27.5 : 38.5,
    height: isMobile ? 16 : 23,
    '& .MuiSwitch-switchBase': {
      padding: 0,
      margin: isMobile ? 1.25 : 2,
      transitionDuration: '300ms',
      '&.Mui-checked': {
        transform: isMobile ? 'translateX(11px)' : 'translateX(16px)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          opacity: 1,
          border: 0,
          background: inModulesuse
            ? 'var(--primary-button-background-color)'
            : 'linear-gradient(#2A4A50, #209985)',
          borderRadius: '50px',
        },
        '&.Mui-disabled + .MuiSwitch-track': {
          opacity: 0.5,
        },
      },
      '&.Mui-focusVisible .MuiSwitch-thumb': {
        color: '#fff',
        border: '6px solid #fff',
      },
    },
    '& .MuiSwitch-thumb': {
      boxSizing: 'border-box',
      width: isMobile ? 13.75 : 19.25,
      height: isMobile ? 13.75 : 19.25,
    },
    '& .MuiSwitch-track': {
      borderRadius: '50px',
      opacity: 1,
      backgroundColor: '#ebedf3',
    },
  }));

  return (
    <FormControlLabel
      className='switchButton'
      sx={{
        margin: '0',
        color: '#fff',
      }}
      control={
        <IOSSwitch
          isMobile={isMobile}
          value={value}
          checked={checked}
          onChange={handleChange}
        />
      }
      slotProps={{
        typography: {
          variant: 'body2',
        },
      }}
      label={labelName}
    />
  );
};

export default SwitchButton;
