// Libraries
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';

// Common Components
import CheckBox from '@/components/CheckBox';
import InfoButton from '@/components/InfoButton';

const SingleButton = ({
  title,
  checked,
  onClick,
  disabled,
  infoButtonContent,
  marginBottom,
  checkBoxColor,
  textColor,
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
      <CheckBox checked={checked} color={checkBoxColor} />
      <Typography color={textColor || 'var(--color-title)'}>{title}</Typography>
      {infoButtonContent && <InfoButton content={infoButtonContent} />}
    </Stack>
  );
};

export default SingleButton;
