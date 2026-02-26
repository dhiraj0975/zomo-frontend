'use client';

import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { organizationCheckList } from '@common/mocks/organizations';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import StyledDropZone from '@/components/DropZone';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import Button from '@/components/Button';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter } from 'next/navigation';
import {
  bingoCardsListing,
  createBingoSquares,
  getOneBingoSquares,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import SelectBox from '@/components/SelectBox';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import TextFormatter from '@/components/TextFormatter';
import RadioButton from '@/components/RadioButton';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setInterLinksList } from '@/redux/slices/commonSlice';
import { addHttpURL } from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { modulesAccess } from '@/utils/allowRoles';

const AddSquares = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const { isLoading, interLinksList } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [cardsList, setCardsList] = useState<any>([]);
  const [cardListLoading, setCardsListLoading] = useState(false);
  const [squareData, setSquareData] = useState<any>();
  const [initialValues] = useState<any>({
    name: EMPTY_STRING,
    order_no: NULL,
    description: EMPTY_STRING,
    logo: NULL,
    card_id: NULL,
    link_type: organizationCheckList?.dashboard?.linkType[0]?.value,
    link: EMPTY_STRING,
    link_id: NULL,
  });

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object().shape({
      name: Yup.string().required('Square Name is required'),
      order_no: Yup.number().required('Square Order No. is required'),
      link: Yup.string().when(['link_type'], (condition, schema) =>
        condition[0] !== 1 ? schema.url('Invalid URL') : schema.notRequired()
      ),
    }),
    onSubmit: (values) => {
      handleCreateSquares(values);
    },
  });

  const setDefaultData = async (id: any) => {
    if (id === NULL) {
      return;
    }

    const payload = {
      id: id,
      schedule_id: scheduleId,
      org_id: user?.org_id,
    };
    setFetchLoading(true);
    const res = await getOneBingoSquares(getOneQuery, payload);
    if (res?.success === 1) {
      setSquareData(res?.data);
      formik.setFieldValue('name', res?.data?.name);
      formik.setFieldValue('order_no', res?.data?.order_no);
      formik.setFieldValue('description', res?.data?.description);
      formik.setFieldValue('link_type', res?.data?.link_type);
      formik.setFieldValue('link', res?.data?.link || EMPTY_STRING);

      if (res?.data?.logo.trim()) {
        formik.setFieldValue('logo', {
          file: NULL,
          fileView: res?.data?.logo,
        });
      }
    } else {
      serverErrorToast(res);
    }
    setFetchLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  useEffect(() => {
    if (_find(interLinksList, { id: squareData?.link_id })) {
      formik.setFieldValue(
        'link_id',
        _find(interLinksList, { id: squareData?.link_id })
      );
    }
    if (_find(cardsList, { id: squareData?.card_id })) {
      formik.setFieldValue(
        'card_id',
        _find(cardsList, { id: squareData?.card_id })
      );
    }
  }, [squareData, interLinksList, cardsList]);

  useEffect(() => {
    if (_isEmpty(interLinksList)) dispatch(setInterLinksList(getListQuery));
  }, [interLinksList]);

  useEffect(() => {
    if (scheduleId) {
      cardListingQuery(scheduleId);
    }
  }, [scheduleId]);

  const cardListingQuery = async (id: any) => {
    setCardsListLoading(true);
    const payload = {
      org_id: user.org_id,
      schedule_id: id,
    };
    const res = await bingoCardsListing(getListQuery, payload);
    if (res?.success === 1) {
      formik.setFieldValue('card_id', res?.data[0]);
      setCardsList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setCardsListLoading(false);
  };

  const handleCreateSquares = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('org_id', JSON.stringify(user.org_id));
    formData.append('schedule_id', JSON.stringify(scheduleId));
    if (editId) {
      formData.append('id', JSON.stringify(editId));
    }
    formData.append('name', values.name);
    formData.append('order_no', values.order_no);
    formData.append('description', values.description);
    if (values.logo?.file) {
      formData.append('logo', values.logo?.file);
    }
    if (values.card_id?.id) {
      formData.append('card_id', values.card_id.id);
    }
    formData.append('link_type', values.link_type);
    if (values.link_type === 0) {
      formData.append('link', values.link || EMPTY_STRING);
    } else {
      formData.append('link_id', values.link_id?.id || EMPTY_STRING);
    }

    const res = await createBingoSquares(addUpdateQuery, formData, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(`${ORG_ROUTE.MANAGE_SQUARES}/${scheduleId}`);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle={editId ? 'Edit Square' : 'Add Square'}
      plugin='Challenge'
      loading={fetchLoading}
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
      {/*  Create Group */}
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Input formik={formik} name='name' label='Square Title' required />
          <Input
            formik={formik}
            name='order_no'
            label='Square Order'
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
        <StyledDropZone
          label='Attachment'
          minWidth={'100%'}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          helperText='(Maximum file size: 2 MB, 65*65 size)'
          fileSize={2}
          uploadedFile={formik.values.logo}
          uploadFile={(file: any) => formik.setFieldValue('logo', file)}
          isDragActive={true}
          fileTypeError={
            'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
          }
        />
        {_size(cardsList) > 0 && (
          <SelectBox
            list={cardsList}
            loading={cardListLoading}
            formik={formik}
            name={`card_id`}
            label='Select Cards'
            optionKey='name'
            mb={'0'}
            disableClearable
          />
        )}
        <RadioButton
          formik={formik}
          list={organizationCheckList?.dashboard?.linkType}
          name='link_type'
          label={'Link Type'}
          size={'small'}
        />
        {formik.values.link_type === 0 ? (
          <Input
            formik={formik}
            name='link'
            label='Link'
            onBlur={() => {
              formik?.values?.link &&
                formik.setFieldValue(`link`, addHttpURL(formik?.values?.link));
            }}
          />
        ) : (
          <SelectBox
            list={interLinksList}
            loading={isLoading}
            formik={formik}
            name='link_id'
            label='Link'
            optionKey='linktitle'
            mb={'0'}
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || isLoading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(`${ORG_ROUTE.MANAGE_SQUARES}/${scheduleId}`);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddSquares, modulesAccess.challenges);
