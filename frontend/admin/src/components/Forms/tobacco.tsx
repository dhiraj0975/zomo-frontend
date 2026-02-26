// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import HTMLText from '@/components/HTMLText';
import Button from '@/components/Button';
import Input from '@/components/Input';
import SingleButton from '@/components/RadioButton/singleButton';
import ThanksYouModal from '@/components/Forms/thanksYouModal';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import {
  DATA_MANAGER_FORM_ID,
  DATA_MANAGER_FORM_STEP_TYPE,
} from '@common/constants/form';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setUsersListRefetch } from '@/redux/slices/DataManager/usersSlice';
import { setOrgWiseUsersListRefetch } from '@/redux/slices/DataManager/organizationsSlice';
import { setSubmittedFormsListRefetch } from '@/redux/slices/DataManager/submittedFormsSlice';

// API
import { useApiQueries } from '@/api';
import styled from '@emotion/styled';
const Text = styled(Box)`
  div {
    display: inline-block;
  }
  p {
    /* line-height: 30px; */
    margin: 0;
    line-height: 21px !important;
    margin-bottom: 0.8rem;
  }

  a {
    color: var(--link-color);
  }
`;
const Tobacco = ({ formId, userDetails }: any) => {
  const { addUpdateQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [buttonLoading, setButtonLoading] = useState(false);
  const [thanksYouModal, setThanksYouModal] = useState(false);
  const [tobaccoList, setTobaccoList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    signature: EMPTY_STRING,
    physicianVerification: NULL,
  });

  useEffect(() => {
    setTobaccoList(userDetails?.tobaccoOption);
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery('/form/login-form-steps', {
          stepType: DATA_MANAGER_FORM_STEP_TYPE[6],
          user_id: userDetails?.user_id,
          getType: 2,
          formId: formId,
          form_type: DATA_MANAGER_FORM_ID.TOBACCO_AFFIDAVIT_FORM,
          is_tobacco_user: values?.physicianVerification,
          signature: values?.signature,
        });
        if (response?.data?.success) {
          dispatch(setUsersListRefetch(true));
          dispatch(setOrgWiseUsersListRefetch(true));
          dispatch(setSubmittedFormsListRefetch(true));
          return setThanksYouModal(!thanksYouModal);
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
    <Form onSubmit={formik.handleSubmit} noValidate>
      <ThanksYouModal
        openModal={thanksYouModal}
        toggle={() => setThanksYouModal(!thanksYouModal)}
        confirm={() => {
          setThanksYouModal(!thanksYouModal);
          successToast(`You have successfully entered tobacco affidavit data.`);
          router.push(
            `/data-management/submitted-forms/${userDetails?.user_id}`
          );
        }}
      />
      <Grid container alignItems='center' spacing={2} marginBottom={3.8}>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 4,
            lg: 4,
          }}
        >
          <Typography variant='h2'>Tobacco Affidavit</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Box>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Save'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
          </Box>
          <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/data-manager-dashboard${tableFilter?.users || EMPTY_STRING}`
                )
              }
              width={85}
            />
          </Box>
        </Grid>
      </Grid>
      <Box>
        <HTMLText text={userDetails?.tobacco_text} />
        <Typography marginTop={2.5} marginBottom={2}>
          Signature: {formik?.values?.signature}
        </Typography>
        <Typography marginBottom={2}>
          Name: {userDetails?.user?.full_name}
        </Typography>
        <Typography fontSize={16} fontWeight={600} marginBottom={2}>
          I hereby certify that I am a:{' '}
          {_find(tobaccoList, { id: formik?.values?.physicianVerification })
            ?.value || EMPTY_STRING}
        </Typography>
        <Stack
          direction='row'
          flexWrap='wrap'
          alignItems='center'
          gap={2}
          marginTop={2}
          marginBottom={2}
        >
          {_map(tobaccoList, (item: any, index: number) => (
            <Box key={index}>
              <SingleButton
                title={item?.value}
                checked={formik?.values?.physicianVerification === item?.id}
                onClick={() =>
                  formik.setFieldValue('physicianVerification', item?.id)
                }
              />
            </Box>
          ))}
        </Stack>
        {userDetails?.tobacco_cessation_text && (
          <Text>
            <HTMLText text={userDetails?.tobacco_cessation_text} />
          </Text>
        )}
        <Box width={{ xs: '100%', sm: '100%', md: '50%', lg: '50%' }}>
          <Input
            formik={formik}
            type='text'
            name='signature'
            label='Signature'
            marginBottom={15}
          />
        </Box>
      </Box>
    </Form>
  );
};

export default Tobacco;
