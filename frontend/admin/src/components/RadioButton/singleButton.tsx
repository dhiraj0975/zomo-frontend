// Libraries
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';

// Common Components
import RadioButton from '@/components/RadioButton';

const SingleButton = ({
  title,
  checked,
  onClick,
  disabled,
  marginBottom,
}: any) => {
  return (
    <Stack
      direction='row'
      alignItems='center'
      spacing={1.3}
      marginBottom={marginBottom || 0}
      onClick={() => onClick(!checked)}
      width='fit-content'
      className={clsx('cursor-pointer user-select', disabled && 'disabled')}
    >
      <RadioButton checked={checked} />
      <Typography fontSize={16} color='var(--color-title)'>
        {title}
      </Typography>
    </Stack>
  );
};

export default SingleButton;
