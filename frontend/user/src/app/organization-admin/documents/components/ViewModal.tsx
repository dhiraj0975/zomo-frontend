import ModalStyled from '@/components/Modal';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import React, { Fragment, useState } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLText from '@/components/HTMLText';
import { EMPTY_FIELD } from '@common/constants/defaults';

interface ViewModalProps {
  data: any;
}

const ViewModal = ({ data }: ViewModalProps) => {
  const { t } = useTranslation();
  const [descModal, setDescModal] = useState(false);

  return (
    <Fragment>
      <TableCell>
        <Stack
          className='cursor-pointer'
          sx={{
            width: 'fit-content',
          }}
          onClick={() => {
            setDescModal(true);
          }}
        >
          <Typography variant='caption' className='link'>
            {data.title}{' '}
            <Typography variant='caption1' color={'var(--link-color)'}>
              &#8599;
            </Typography>
          </Typography>
        </Stack>
      </TableCell>
      <ModalStyled
        open={descModal}
        width={800}
        onClose={() => setDescModal(false)}
        title={data?.title}
        closeButton
        stickyHeader
      >
        <Stack direction={'column'}>
          {data?.description && data?.description?.trim() ? (
            <RenderHTMLText text={data?.description} />
          ) : (
            EMPTY_FIELD
          )}
        </Stack>
      </ModalStyled>
    </Fragment>
  );
};

export default ViewModal;
