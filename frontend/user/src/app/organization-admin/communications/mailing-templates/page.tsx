'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import styled from '@emotion/styled';
import * as Yup from 'yup';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import _map from 'lodash/map';
import _join from 'lodash/join';

// Common Components
import Button from '@/components/Button';
import TextFormatter from '@/components/TextFormatter';
import PageContainer from '@/components/Container/pageContainer';
import { Form } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import WithRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { menusList } from './mocks';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const BoxStyled = styled(Box)`
  .menu-section {
    cursor: pointer;
    transition: all 0.3s ease;
  }

  ${SCREEN_SOLUTION.MOBILE_TO_TABLET} {
    flex-direction: column;
  }
`;

const ViewCampaign = () => {
  const { user } = useAuth();
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [selectedMenu, setSelectedMenu] = useState(menusList[0]);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [openSubheader, setOpenSubheader] = useState(false);

  const [initialValues] = useState<any>({
    template: EMPTY_STRING,
    dynamicText: EMPTY_ARRAY,
  });

  const clearValidation = () => {
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
  };

  const getTemplateTexts = async (type: number) => {
    clearValidation();
    try {
      const response: any = await addUpdateQuery(
        '/communication/template-texts/get-one',
        { type }
      );
      if (response?.data?.success) {
        formik.setFieldValue('template', response?.data?.data?.new_text);
        return formik.setFieldValue(
          'dynamicText',
          response?.data?.data?.dynamic_text
        );
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (typeof menusList[0]?.id === 'number') {
      getTemplateTexts(menusList[0].id);
    }
  }, []);

  const validationSchema = Yup.object().shape({
    template: Yup.string().required('Template is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/communication/template-texts/update',
          {
            org_id: user?.org_id,
            type: selectedMenu?.id,
            new_text: values?.template,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast('Template has been updated successfully.');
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
    <PageContainer
      moduleTitle={`Communication - Mailing Templates - ${selectedMenu?.name}`}
      pageTitle=''
      plugin='Communication'
    >
      <BoxStyled display='flex' width='100%' gap={3}>
        <List
          sx={{
            padding: 2.5,
            minWidth: 300,
            bgcolor: 'var(--body-background-color)',
            borderRadius: '8px',
          }}
          component='nav'
        >
          {_map(menusList, (data: any) =>
            !data?.list ? (
              <ListItemButton
                key={data?.id}
                onClick={() => {
                  getTemplateTexts(data?.id);
                  setSelectedMenu(data);
                }}
                sx={{
                  backgroundColor:
                    selectedMenu?.id === data?.id
                      ? 'var(--primary-button-back-opacity)'
                      : EMPTY_STRING,
                  borderRadius: '8px',
                }}
              >
                <Typography
                  variant='caption'
                  fontWeight={selectedMenu?.id === data?.id ? 500 : 400}
                  color={
                    selectedMenu?.id === data?.id
                      ? 'var(--parimary-button-background-color)'
                      : 'var(--card-text-color)'
                  }
                >
                  {data?.name}
                </Typography>
              </ListItemButton>
            ) : (
              <Fragment>
                <ListItemButton
                  key={data?.id}
                  onClick={() => setOpenSubheader(!openSubheader)}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderRadius: '8px',
                  }}
                >
                  <Typography
                    variant='caption'
                    fontWeight={selectedMenu?.id === data?.id ? 500 : 400}
                    color={
                      selectedMenu?.id === data?.id
                        ? 'var(--parimary-button-background-color)'
                        : 'var(--card-text-color)'
                    }
                  >
                    {data?.name}
                  </Typography>
                  {openSubheader ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
                <Collapse in={openSubheader} timeout='auto' unmountOnExit>
                  <List component='div' disablePadding>
                    {_map(data?.list, (row: any) => (
                      <ListItemButton
                        onClick={() => {
                          getTemplateTexts(row?.id);
                          setSelectedMenu(row);
                        }}
                        sx={{
                          pl: 4,
                          bgcolor:
                            selectedMenu?.id === row?.id
                              ? 'var(--primary-button-back-opacity)'
                              : EMPTY_STRING,
                          borderRadius: '8px',
                        }}
                      >
                        <Typography
                          variant='caption'
                          fontWeight={selectedMenu?.id === row?.id ? 500 : 400}
                          color={
                            selectedMenu?.id === row?.id
                              ? 'var(--parimary-button-background-color)'
                              : 'var(--card-text-color)'
                          }
                        >
                          {row?.name}
                        </Typography>
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </Fragment>
            )
          )}
        </List>
        <Box
          width='100%'
          padding={3}
          gap={3}
          bgcolor='var(--body-background-color)'
        >
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Stack gap={'8px'}>
              <Typography
                component='span'
                variant='caption'
                color='var(--placeholder-text-color)'
              >
                Dynamic Text: {_join(formik?.values?.dynamicText, ' ')}
              </Typography>
              <TextFormatter
                formik={formik}
                name='template'
                height={'500px'}
                required
              />
            </Stack>
            <Stack direction='row' mt={3} gap='14px' flexWrap='wrap'>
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
          </Form>
        </Box>
      </BoxStyled>
    </PageContainer>
  );
};

export default WithRole(ViewCampaign, modulesAccess.communication);
