'use client';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  NULL,
} from '@common/constants/defaults';
import { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import _map from 'lodash/map';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import ActionButton from '@/components/Table/actionButton';
import Grid from '@mui/material/Grid';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { DeleteSvg, EditSvg } from '@/images/module';
import _size from 'lodash/size';
import ModalStyled from '@/components/Modal';
import Input from '@/components/Input/index';
import { Form } from '@/styles/common';
import * as Yup from 'yup';
import WaterGlass from '@/app/(module)/dashboard/widgets/Challenge/HydrateChallenge/WaterGlass';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import EmptyTable from '@/components/Table/EmptyTable';

const Water_Accordi_Graph = ({
  loading,
  waterList,
  date,
  refreshData,
  waterConsume,
}: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [openDeletePopup, setOpenDeletePopup] = useState(false);
  const [deleteItem, setDeleteItem] = useState<any>(null);
  const { t } = useTranslation();

  const ModelUpdateForm = ({
    data,
    onClose,
    selectedData,
    refreshData,
  }: any) => {
    const serverErrorToast = useServerToast();
    const [loading, setLoading] = useState(false);
    const successToast = useErrorToast('success');
    const { user } = useAuth();

    const formik = useFormik({
      initialValues: {
        logWaterAmount: NULL,
        waterLogUnit: NULL,
      },
      validationSchema: Yup.object({
        logWaterAmount: Yup.number().required(t('Please Enter Quantity')),
        waterLogUnit: Yup.object().required(t('Select Unit Size')),
      }),
      onSubmit: async (values: any) => {
        setLoading(true);
        try {
          const updateWaterFeed: any = await addUpdateQuery(
            '/tracker/food-feeds/update',
            {
              id: data?.id,
              amount: values.logWaterAmount,
              foodUnit: values.waterLogUnit.id,
              logDate: selectedData?.selectedData,
              water: values.logWaterAmount,
              user_id: user?.id,
              org_id: user?.org_id,
            },
            'put'
          );
          if (updateWaterFeed?.data?.success == 1) {
            successToast(updateWaterFeed?.data?.message);
            refreshData();
            formik.resetForm();
            setLoading(false);
            onClose();
          }
        } catch (error) {
          setLoading(false);

          return serverErrorToast(error);
        }
      },
    });

    useEffect(() => {
      formik.setFieldValue('logWaterAmount', editItem.amount);
      formik.setFieldValue('waterLogUnit', {
        id: editItem.foodUnit,
        type: editItem.foodUnit,
      });
    }, [editItem]);

    const handleCancel = () => {
      formik.resetForm();
      onClose();
    };

    return (
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Box sx={{ flexGrow: 1 }}>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              name='logWaterAmount'
              label='Quantity'
              type='number'
              required={true}
              height={56}
            />
          </Grid>
          <Grid container spacing={3} pt={2}>
            <Grid size={{ xs: 12 }}>
              <SelectBox
                mb='0'
                formik={formik}
                name='waterLogUnit'
                label='Unit Size'
                optionKey='type'
                required={true}
                disableClearable={true}
                size={14}
                height={56}
                list={[
                  {
                    type: t('fl oz'),
                    id: 'oz',
                  },
                  {
                    type: t('cup'),
                    id: 'cup',
                  },
                  {
                    type: t('ml'),
                    id: 'ml',
                  },
                ]}
              />
            </Grid>
          </Grid>
        </Box>
        <Box mt={4} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Update Log'
            effect='progress'
            width={57}
            mr={10}
          />
          <Button
            className='outline-primary'
            onClick={handleCancel}
            width={79}
            text={'Cancel'}
          />
        </Box>
      </Form>
    );
  };

  const deleteWaterLog = async (id: any) => {
    try {
      const deleteResponse = await getListQuery('tracker/food-feeds/delete', {
        id,
      });

      if (deleteResponse?.data?.success === 1) {
        refreshData();
        successToast(deleteResponse?.data?.message);
      }
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const editWaterLog = (item: any) => {
    setOpen(true);
    setEditItem(item);
  };

  const handleDelete = (item: any) => {
    setOpenDeletePopup(true);
    setDeleteItem(item?.id);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeletePopup}
        toggle={() => setOpenDeletePopup(false)}
        deleteRecord={() => {
          deleteWaterLog(deleteItem);
          setOpenDeletePopup(false);
        }}
        content='Are you sure you want to delete the water log?'
      />

      <ModalStyled
        title={editItem?.name}
        open={open}
        width={600}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <ModelUpdateForm
          onClose={() => setOpen(false)}
          data={editItem}
          selectedData={date}
          refreshData={() => refreshData()}
        />
      </ModalStyled>
      <Box mt={3}>
        <CustomTable
          pagination={false}
          minWidth='100%'
          maxHeight='320px'
          col={['Date', 'Quantity', 'Unit', 'Action']}
          headerBackgroundColor='var(--module-card-back-color)'
        >
          {loading ? (
            <TableRowsLoader columnNum={4} rowsNum={_size(waterList) || 5} />
          ) : _size(waterList) === 0 ? (
            <EmptyTable colNum={4} />
          ) : (
            _map(waterList, (item: any, index: number) => {
              return (
                <TableRow key={index}>
                  <TableCell>{item?.logDate}</TableCell>
                  <TableCell>{item?.amount}</TableCell>
                  <TableCell>{t(item?.foodUnit)}</TableCell>
                  <TableCell width='20%'>
                    <Stack direction='row' spacing={1}>
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => handleDelete(item)}
                      />
                      <ActionButton
                        icon={<EditSvg />}
                        title='Edit'
                        onClick={() => editWaterLog(item)}
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </CustomTable>
      </Box>
    </Fragment>
  );
};

export default Water_Accordi_Graph;
