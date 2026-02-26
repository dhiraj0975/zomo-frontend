// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _size from 'lodash/size';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import MultipleSelectButtons from '@/components/CheckBox/multipleSelectButtons';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const WebinarsList = styled(Box)`
  background-color: var(--color-white);
  border-radius: 10px;

  .list {
    padding: 16px;
  }
`;

const AddAssignWebinar = ({
  listingLoading,
  webinarList,
  setWebinarList,
  refresh,
}: {
  listingLoading: boolean;
  webinarList: any;
  setWebinarList: (webinars: any) => void;
  refresh: () => void;
}) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
    searchWebinar: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
  });

  const resetCheckboxes = () => {
    const reset: any = _map(webinarList, (group: any) => ({
      ...group,
      isChecked: true,
      items: _map(group?.items, (item: any) => ({
        ...item,
        isChecked: true,
      })),
    }));
    setWebinarList(reset);
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const webinarIds = _map(
        _filter(webinarList?.[0]?.items, (item: any) => item?.isChecked),
        'id'
      );
      if (_size(webinarIds) === 0)
        return errorToast('Please select at least one webinar.');
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          endpoints?.learning?.scheduling?.create,
          {
            organization_id: getMultipleSelectBoxIds(
              values?.organizations,
              'code'
            ),
            status: 1,
            is_webinar: 1,
            webinar_id: webinarList?.[0]?.isChecked
              ? _join(webinarIds, ',')
              : UNDEFINED,
            type: 'assignAllWebinar',
          }
        );
        if (response?.data?.success) {
          successToast(
            'Webinars have been assigned successfully to selected organizations.'
          );
          formik.resetForm();
          resetCheckboxes();
          refresh();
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

  const searchWebinars = (data: any[], search: string) =>
    _map(data, (group) => ({
      ...group,
      items: _filter(group.items, (item: any) =>
        item.title?.toLowerCase().includes(search.toLowerCase())
      ),
    }));

  const filteredWebinarList = searchWebinars(
    webinarList,
    formik?.values?.searchWebinar
  );

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <FocusError formik={formik} />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Assign All Webinar Videos</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Assign'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={buttonLoading}
            width={85}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/learning/webinars${tableFilter?.webinars || EMPTY_STRING}`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <SelectBox
        list={organizationsList}
        formik={formik}
        name='organizations'
        label='Organizations'
        onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
        placeHolder='-Select Organizations-'
        optionKey='company_name'
        loading={isLoading === 'organizations'}
        marginBottom={15}
        multiple
        required
      />
      <WebinarsList>
        <Typography
          variant='h2'
          fontSize={16}
          padding={2}
          borderBottom='1px solid var(--color-icon-button-hover)'
        >
          Select webinar videos from below that you want to assign
        </Typography>
        <Box className='list'>
          <Input
            formik={formik}
            type='text'
            name='searchWebinar'
            onChange={(value: string) =>
              formik.setFieldValue('searchWebinar', value)
            }
            placeHolder='Search by name'
            backgroundColor='var(--color-white)'
            marginBottom={16}
            loading={listingLoading}
          />
          <Box className='scroll-list'>
            <MultipleSelectButtons
              data={filteredWebinarList}
              handleChange={(newList: any) => setWebinarList(newList)}
            />
          </Box>
        </Box>
      </WebinarsList>
    </Form>
  );
};

export default AddAssignWebinar;
