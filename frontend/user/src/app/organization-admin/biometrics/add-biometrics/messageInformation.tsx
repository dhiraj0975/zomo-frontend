// Libraries
import Box from '@mui/material/Box';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input';
import PageContainer from '@/components/Container/pageContainer';

// Utils
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const MessageInformation = ({ formik, buttonLoading }: any) => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <PageContainer moduleTitle='' pageTitle='' plugin='' padding='0'>
      <Typography
        variant='body2'
        fontWeight={500}
        color='var(--color-button-background-alt)'
        borderBottom='1px solid var(--input-border-color)'
        padding={2}
      >
        {t('Message Information')}
      </Typography>
      <Box padding={2} paddingTop={0}>
        <Input
          formik={formik}
          type='text'
          name='messageInformation.completeMessage'
          value={formik?.values?.messageInformation?.completeMessage}
          label='Complete Message'
          mb={16}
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
          mb={16}
          maxRows={5}
          height={100}
          multiline
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={buttonLoading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => router.back()}
          />
        </Stack>
      </Box>
    </PageContainer>
  );
};

export default MessageInformation;
