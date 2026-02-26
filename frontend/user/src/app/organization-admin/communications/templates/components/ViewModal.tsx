import ModalStyled from '@/components/Modal';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import RenderHTMLText from '@/components/HTMLText';
import { EMPTY_FIELD } from '@common/constants/defaults';

interface ViewModalProps {
  open: boolean;
  close: () => void;
  data: any;
}

const ViewModal = ({ open, close, data }: ViewModalProps) => {
  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={'Templates Preview'}
    >
      <Stack direction={'column'}>
        {data?.trim() ? <RenderHTMLText text={data} /> : EMPTY_FIELD}
      </Stack>
      <Button
        className='outline-primary'
        text='Cancel'
        mt={24}
        onClick={close}
      />
    </ModalStyled>
  );
};

export default ViewModal;
