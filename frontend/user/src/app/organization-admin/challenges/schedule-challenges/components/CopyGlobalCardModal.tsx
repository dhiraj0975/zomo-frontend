import ModalStyled from '@/components/Modal';
import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, EMPTY_ARRAY } from '@common/constants/defaults';
import { useFormik } from 'formik';
import {
  copyBingoGlobalCard,
  getGlobalCardsList,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import SelectBox from '@/components/SelectBox';
import _map from 'lodash/map';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';

interface CopyGlobalCardModalProps {
  open: boolean;
  close: () => void;
  scheduleId: any;
}

const CopyGlobalCardModal = ({
  open,
  close,
  scheduleId,
}: CopyGlobalCardModalProps) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [cardsList, setCardsList] = useState<any>(EMPTY_ARRAY);
  const [listLoading, setListLoading] = useState(false);
  const formik = useFormik({
    initialValues: {
      card_id: EMPTY_ARRAY,
    },
    validationSchema: Yup.object().shape({
      card_id: Yup.array().min(1, 'At least one card is required'),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);

    const id = _map(values.card_id, 'id').join(',');
    const payload = {
      schedule_id: scheduleId,
      org_id: user.org_id,
      id: id,
    };
    const res = await copyBingoGlobalCard(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setListLoading(true);
    const res = await getGlobalCardsList(getListQuery, {
      org_id: 0,
      schedule_id: 0,
    });
    if (res?.success === 1) {
      setCardsList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setListLoading(false);
  };

  return (
    <ModalStyled open={open} width={800} onClose={close} title={'Copy Cards'}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <SelectBox
          list={cardsList}
          loading={listLoading}
          formik={formik}
          name='card_id'
          label='Select Card'
          optionKey='name'
          multiple
          mb={'0'}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || listLoading}
            formik={formik}
            effect='progress'
            text={'Save'}
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default CopyGlobalCardModal;
