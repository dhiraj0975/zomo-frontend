'use client';
import CustomTable from '@/components/Table';
import { DeleteSvg, EditSvg } from '@/images/module';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { nutritionMealTime } from '@common/mocks/defaults';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import ActionButton from '@/components/Table/actionButton';
import Grid from '@mui/material/Grid';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import _size from 'lodash/size';
import _find from 'lodash/find';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input/index';
import { useFormik } from 'formik';
import ModalStyled from '@/components/Modal';
import { Form } from '@/styles/common';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useTranslation } from '@/contexts/LangContext';
import Tabs from '@/components/Tabs';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import * as Yup from 'yup';

const Food_Accordi_Graph = ({
  selectedData,
  foodList,
  fetchFoodFeedData,
  getGraphData,
  getLoading,
  data,
  refreshData,
  getPanelId,
}: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState<any>(false);
  const successToast = useErrorToast('success');
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>({});
  const [activeTab, setActiveTab] = useState<string | false>('1');
  const [unitsList, setUnitsList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [panelId, setPanelId] = useState('');
  const [openDeletePopup, setOpenDeletePopup] = useState(false);
  const [deleteItem, setDeleteItem] = useState<any>(null);
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      foodLogQty: NULL,
      foodLogUnit: NULL,
      mealLogName: NULL,
    },
    validationSchema: Yup.object({
      foodLogQty: Yup.string().required(t('Please Enter Quantity')),
      foodLogUnit: Yup.object().required(t('Please Select Unit Size')),
      mealLogName: Yup.object().required(t('Please Select Meal Time')),
    }),
    onSubmit: async (values: any) => {
      try {
        setLoading(true);
        const updateFoodFeed: any = await addUpdateQuery(
          '/tracker/food-feeds/update',
          {
            username: values?.NewUsername,
            id: editItem?.id,
            foodUnit: values?.foodLogUnit?.Msre_Desc,
            mealTypeId: values?.mealLogName?.id,
            amount: values?.foodLogQty,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (updateFoodFeed?.data?.success == 1) {
          successToast(updateFoodFeed?.data?.message);
          formik.resetForm();
          setOpen(false);
          setLoading(false);
          getGraphData();
          refreshData();
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });
  const handleChange = (newValue: string) => {
    setActiveTab(newValue);
    setPanelId(newValue);
    getPanelId(newValue);
    fetchFoodFeedData(newValue, user?.id);
  };

  const deleteWaterLog = async (id: any) => {
    try {
      setLoading(true);
      const getNutritionPagination: any = await getListQuery(
        'tracker/food-feeds/delete',
        {
          id: id,
        }
      );
      if (getNutritionPagination?.data?.success == 1) {
        setLoading(false);
        getGraphData();
        fetchFoodFeedData(activeTab, user?.id);
        successToast(getNutritionPagination?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const deleteRecod = async (value: any) => {
    setDeleteItem(value);
    setOpenDeletePopup(true);
  };

  const fatcFootUnit = async (item: any, callback?: Function) => {
    try {
      setLoading(true);
      const nutritionLunitList: any = await getListQuery(
        'tracker/food-weight/paginate',
        { NDB_No: item }
      );
      if (nutritionLunitList?.data?.success === 1) {
        setUnitsList(nutritionLunitList?.data?.data?.list);
        setLoading(false);
        if (callback) callback(nutritionLunitList?.data?.data?.list);
      } else {
        setLoading(false);
        setUnitsList([]); // Clear if no data
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  const editRecord = async (item: any) => {
    setLoading((prev: any) => ({
      ...prev,
      [item?.id]: true,
    }));
    const mealName = _find(
      nutritionMealTime,
      (list: any) => parseInt(list?.id) === item?.mealTypeId
    );
    formik.setFieldValue('mealLogName', mealName);
    formik.setFieldValue('foodLogQty', item?.amount);

    setEditItem(item);
    setIsEditing(true);

    // Fetch units and then set field value
    await fatcFootUnit(item?.foodId, (updatedUnitsList: any) => {
      const unitSizeName = _find(
        updatedUnitsList,
        (list: any) => list?.Msre_Desc_trans === item?.foodUnit
      );
      formik.setFieldValue('foodLogUnit', unitSizeName || item?.foodUnit);
      setIsEditing(false);
    });

    setOpen(true);
  };

  const handleCancel = () => {
    formik.resetForm();
    formik?.values?.foodLogName === '';
    setLoading(false);
    setOpen(false);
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
        content='Are you sure you want to delete the food log?'
      />
      <ModalStyled
        title={editItem?.name}
        open={open}
        width={800}
        onClose={() => setOpen(false)}
        closeButton={true}
        overflow='visible'
      >
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Box>
            <Grid container spacing={3} mt={3}>
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <div>
                  <Input
                    formik={formik}
                    name='foodLogName'
                    label='What did you eat?'
                    value={editItem?.name}
                    height={56}
                    disabled={true}
                  />
                </div>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <div>
                  <Input
                    formik={formik}
                    name='foodLogQty'
                    label='Quantity'
                    type='number'
                    height={56}
                  />
                </div>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <div>
                  <SelectBox
                    mb='0'
                    formik={formik}
                    name='mealLogName'
                    label='Choose Meal Time'
                    optionKey='title'
                    disableClearable={true}
                    size={14}
                    height={56}
                    list={nutritionMealTime}
                  />
                </div>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                <div>
                  <SelectBox
                    mb='0'
                    formik={formik}
                    name='foodLogUnit'
                    label='Unit Size'
                    optionKey='Msre_Desc_trans'
                    disableClearable={true}
                    size={14}
                    list={unitsList}
                    height={56}
                  />
                </div>
              </Grid>
            </Grid>
          </Box>
          <Box mt={4} sx={{ flexGrow: 1 }}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update Log'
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
      </ModalStyled>
      <Stack>
        <Tabs
          list={_map(nutritionMealTime, (item: any) => ({
            label: item?.title,
            value: item?.id,
          }))}
          activeTab={activeTab}
          fullBorderBottom='1px solid var(--input-border-color)'
          handleTabChange={handleChange}
          indicator={true}
          scrollButtons={'auto'}
          mb={'0'}
        />
        <CustomTable
          col={['Date', 'Food Entry', 'Quantity', 'Action']}
          rowCount={5}
          pagination={false}
          maxHeight='360px'
          headerBackgroundColor='var(--module-card-back-color)'
        >
          {getLoading ? (
            <TableRowsLoader columnNum={4} rowsNum={5} />
          ) : _size(foodList) === 0 ? (
            <EmptyTable colNum={4} />
          ) : (
            _map(foodList, (item: any) => {
              return (
                <TableRow key={item.id}>
                  <TableCell width='22%'>{item?.logDate}</TableCell>
                  <TableCell>{item?.name}</TableCell>
                  <TableCell width='22%'>
                    {item?.amount + ' ' + item?.foodUnit || ''}
                  </TableCell>
                  <TableCell>
                    <Stack direction='row' spacing={1}>
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => deleteRecod(item.id)}
                      />
                      <ActionButton
                        icon={<EditSvg />}
                        title='Edit'
                        onClick={() => editRecord(item)}
                        loading={loading[item?.id]}
                      />
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </CustomTable>
      </Stack>
    </Fragment>
  );
};

export default Food_Accordi_Graph;
