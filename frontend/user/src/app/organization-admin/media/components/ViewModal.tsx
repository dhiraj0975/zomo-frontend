import ModalStyled from '@/components/Modal';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Fragment } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLText from '@/components/HTMLText';
import { EMPTY_FIELD } from '@common/constants/defaults';

interface ViewModalProps {
  open: boolean;
  close: () => void;
  data: any;
}

const ViewModal = ({ open, close, data }: ViewModalProps) => {
  const { t } = useTranslation();
  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      stickyHeader
      closeButton
      title={`${t('Description of')} ${data?.title}.`}
    >
      <Stack direction={'column'}>
        {data?.description && data?.description?.trim() ? (
          <RenderHTMLText text={data?.description} />
        ) : data?.more_desc?.trim() || data?.short_desc?.trim() ? (
          <Fragment>
            <Stack direction={'column'}>
              <Typography fontWeight={500} mb={'14px'}>
                {t('Short Description')}
              </Typography>
              {data?.short_desc?.trim() ? (
                <RenderHTMLText text={data?.short_desc} />
              ) : (
                EMPTY_FIELD
              )}
            </Stack>
            <Stack direction={'column'} mt={'16px'}>
              <Typography fontWeight={500} mb={'14px'}>
                {t('Long Description')}
              </Typography>
              {data?.more_desc?.trim() ? (
                <RenderHTMLText text={data?.more_desc} />
              ) : (
                EMPTY_FIELD
              )}
            </Stack>
          </Fragment>
        ) : (
          t('No Description Available.')
        )}
      </Stack>
    </ModalStyled>
  );
};

export default ViewModal;
