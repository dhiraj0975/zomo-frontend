// Libraries
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// Common Components
import InfoButton from '@/components/InfoButton';

const Label = ({ labelName, required, infoButtonContent }: any) => {
  return (
    <Box
      className='display-inline-flex'
      position='relative'
      width='fit-content'
    >
      <Typography
        className='display-inline-flex'
        color='var(--color-common-text)'
        marginBottom={1.125}
      >
        {labelName}
      </Typography>
      <Typography
        fontSize={18}
        marginLeft={0.625}
        marginTop={-0.375}
        color='var(--color-text-error)'
        position='absolute'
        right='-12px'
      >
        {required && '*'}
      </Typography>
      {infoButtonContent && <InfoButton content={infoButtonContent} />}
    </Box>
  );
};

export default Label;
