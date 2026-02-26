import useAuth from '@/contexts/useAuth';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useFormik } from 'formik';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import _size from 'lodash/size';
import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import {
  createBingoCards,
  getOneBingoCard,
} from '@/redux/actions/oragnizationActions/Challenges';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _map from 'lodash/map';
import _find from 'lodash/find';
import TextFormatter from '@/components/TextFormatter';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { RootState, useSelector } from '@/redux/store';

const CreateCards = ({ refreshData }: any) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [cardName, setCardName] = useState(false);
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const formik = useFormik({
    initialValues: {
      name: EMPTY_STRING,
      order_no: NULL,
      description: EMPTY_STRING,
    },
    validationSchema: Yup.object().shape({
      name: Yup.string().required('Card Title is required'),
      order_no: Yup.number().required('Card Order is required'),
    }),
    onSubmit: (values) => {
      handleCreateCards(values);
    },
  });

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const setDefaultData = async (id: any) => {
    const payload = {
      id: id,
      schedule_id: scheduleId,
      org_id: user?.org_id,
    };
    setLoading(true);
    const res = await getOneBingoCard(getOneQuery, payload);
    if (res?.success === 1) {
      setCardName(res?.data?.name);
      formik.setFieldValue('name', res?.data?.name);
      formik.setFieldValue('order_no', res?.data?.order_no);
      formik.setFieldValue('description', res?.data?.description);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleCreateCards = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId ? editId : UNDEFINED,
      schedule_id: scheduleId,
      org_id: user.org_id,
      name: cardName !== values.name ? values.name : UNDEFINED,
      order_no: values.order_no,
      description: values.description,
    };

    const res = await createBingoCards(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      formik.resetForm();
      if (editId) {
        router.replace(`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}`);
      }
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Scheduled Cards'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Input formik={formik} name='name' label='Card Title' required />

          <Input
            formik={formik}
            name='order_no'
            label='Card Order'
            minValue={0}
            type='number'
            required
          />
        </Stack>
        <TextFormatter
          formik={formik}
          name={'description'}
          value={formik?.values?.description}
          label='Description'
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save'}
          />
          <Button
            type={BUTTON_TYPE.BUTTON}
            className='outline-primary'
            onClick={() => {
              formik.resetForm();
              router.push(`${ORG_ROUTE.MANAGE_CARDS}/${scheduleId}`);
            }}
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Reset'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(
                `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                  tableFilter.scheduleChallenge || EMPTY_STRING
                }`
              );
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default CreateCards;
