// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';

// Common Components
import Input from '@/components/Input';

const Wrapper = styled(Box)`
  border-radius: 10px;
  border: 1px solid var(--color-common-border);
`;

const MessageInformation = ({ formik }: any) => {
  return (
    <Wrapper>
      <Typography
        variant='body1'
        fontSize={16}
        color='var(--color-button-background-alt)'
        borderBottom='1px solid var(--color-common-border)'
        padding={2}
      >
        Message Information
      </Typography>
      <Box padding={2}>
        <Input
          formik={formik}
          type='text'
          name='messageInformation.completeMessage'
          value={formik?.values?.messageInformation?.completeMessage}
          label='Complete Message'
          marginBottom={15}
          maxRows={5}
          height={100}
          multiline
        />
        <Input
          formik={formik}
          type='text'
          name='messageInformation.incompleteMessage'
          value={formik?.values?.messageInformation?.incompleteMessage}
          label='Incomplete Message'
          maxRows={5}
          height={100}
          multiline
        />
      </Box>
    </Wrapper>
  );
};

export default MessageInformation;
