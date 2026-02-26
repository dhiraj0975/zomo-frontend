'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import Input from '@/components/Input';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  SUPPORTED_IMAGE_EXTENSIONS,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { challengeCheckList } from '@common/mocks/challenges';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setInterLinksList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const AddSquare = ({ editDetails, setEditDetails, refresh }: any) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, interLinksList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [buttonLoading, setButtonLoading] = useState(false);
  const [cardsListLoading, setCardsListLoading] = useState(false);
  const [cardsList, setCategoriesList] = useState(EMPTY_ARRAY);
  const [squareLogoLoading, setSquareLogoLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    orderNumber: EMPTY_STRING,
    description: EMPTY_STRING,
    squareLogo: NULL,
    selectCard: NULL,
    linkType: challengeCheckList?.linkType[1],
    externalLink: EMPTY_STRING,
    internalLink: NULL,
  });

  const getCardsList = async () => {
    setCardsListLoading(true);
    try {
      const response: any = await getListQuery('/challenge/cards/list', {
        status: 1,
      });
      if (response?.data?.success) {
        setCategoriesList(response?.data?.data);
        return setCardsListLoading(false);
      }
      setCardsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setCardsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    formik.setFieldValue('title', editDetails?.name || EMPTY_STRING);
    formik.setFieldValue('orderNumber', editDetails?.order_no || EMPTY_STRING);
    formik.setFieldValue(
      'description',
      editDetails?.description || EMPTY_STRING
    );
    formik.setFieldValue(
      'squareLogo',
      editDetails?.logo
        ? {
            file: NULL,
            uploadedFileView: `${editDetails?.logo}?${Date.now()}`,
          }
        : NULL
    );
    formik.setFieldValue('selectCard', editDetails?.card || NULL);
    formik.setFieldValue(
      'linkType',
      _find(challengeCheckList?.linkType, { value: editDetails?.link_type }) ||
        challengeCheckList?.linkType[0]
    );
    formik.setFieldValue('externalLink', editDetails?.link || EMPTY_STRING);
    formik.setFieldValue('internalLink', editDetails?.internal_link || NULL);
  };

  useEffect(() => {
    if (editDetails) {
      setDefaultValue();
    } else {
      formik.resetForm();
    }
  }, [editDetails]);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    orderNumber: Yup.string().required('Order number is required.'),
    squareLogo: Yup.object().required('Square logo is required.'),
    selectCard: Yup.object().required('Card is required.'),
    externalLink: Yup.string().when('linkType', (condition, schema) =>
      condition[0]?.value === 0
        ? schema.required('External link is required.')
        : schema.notRequired()
    ),
    internalLink: Yup.object().when('linkType', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Internal link is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = new FormData();
        if (editDetails) data.append('id', editDetails?.id);
        data.append('name', values?.title);
        data.append('description', values?.description);
        data.append('order_no', values?.orderNumber);
        if (values?.squareLogo?.file)
          data.append('logo', values?.squareLogo?.file);
        data.append('card_id', values?.selectCard?.id);
        data.append('link_type', values?.linkType?.value);
        if (values?.linkType?.value === 0) {
          data.append('link', values?.externalLink);
        } else {
          data.append('link_id', values?.internalLink?.id);
        }
        data.append('schedule_id', 0);
        const response: any = await addUpdateQuery(
          editDetails
            ? '/challenge/squares/update'
            : '/challenge/squares/create',
          data,
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          formik.resetForm();
          setEditDetails(NULL);
          setSquareLogoLoading(true);
          refresh();
          successToast(
            editDetails
              ? 'Square has been updated successfully.'
              : 'Square has been created successfully.'
          );
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {editDetails ? 'Edit' : 'Add'} Square
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={editDetails ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Reset'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() => {
                formik.resetForm();
                setEditDetails(NULL);
                setSquareLogoLoading(true);
              }}
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Title'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='number'
            name='orderNumber'
            label='Order Number'
            maxLength={9}
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='textarea'
            name='description'
            label='Description'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <File
            formik={formik}
            name='squareLogo'
            label='Square Logo'
            message='(Size : 65x65 px :: Type : JPG, PNG, or JPEG only)'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            marginBottom={15}
            required
          />
          <UploadedFileView
            show={
              formik?.values?.squareLogo?.fileView ||
              formik?.values?.squareLogo?.uploadedFileView
            }
            src={
              formik?.values?.squareLogo?.fileView ||
              formik?.values?.squareLogo?.uploadedFileView
            }
            alt='Square Logo'
            loading={squareLogoLoading}
            setLoading={setSquareLogoLoading}
            onClick={() => formik.setFieldValue('squareLogo', NULL)}
            marginBottom={15}
          />
          <SelectBox
            list={cardsList}
            formik={formik}
            name='selectCard'
            label='Select Card'
            placeHolder='-Select Card-'
            onDropdownOpen={getCardsList}
            optionKey='name'
            loading={cardsListLoading}
            marginBottom={15}
            required
          />
          <RadioGroupButtons
            label='Link Type'
            list={challengeCheckList?.linkType}
            checked={formik?.values?.linkType}
            onClick={(value: any) => formik.setFieldValue('linkType', value)}
            marginBottom={2}
          />
          {formik?.values?.linkType?.value === 0 ? (
            <Input
              formik={formik}
              type='textarea'
              name='externalLink'
              label='Add Link'
              maxRows={5}
              height={150}
              marginBottom={15}
              multiline
            />
          ) : (
            <SelectBox
              list={interLinksList}
              formik={formik}
              name='internalLink'
              label='Link Add'
              placeHolder='-Select Link-'
              onDropdownOpen={() => dispatch(setInterLinksList(getListQuery))}
              optionKey='linktitle'
              loading={isLoading === 'interlinks'}
              marginBottom={15}
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default AddSquare;
