'use client';

import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import {
  getChampionReportSettings,
  updateChampionReportSettings,
} from '@/redux/actions/oragnizationActions/users';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';

import { useFormik } from 'formik';
import { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import _map from 'lodash/map';
import _every from 'lodash/every';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _assign from 'lodash/assign';
import _isEmpty from 'lodash/isEmpty';
import ControlledCheckbox from '@/components/CheckBox';
import CardStyled from '@/components/Card';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import { useTranslation } from '@/contexts/LangContext';
import styled from '@emotion/styled';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  setChampionReportSettings,
  setChampionReportSettingsRefetch,
} from '@/redux/slices/organizationSlices/usersSlice';

const CustomCard = styled(CardStyled)`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ChampionReportSettings = () => {
  const { t } = useTranslation();
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const ReportTypeOptions = [
    { id: 1, name: 'Activity', label: 'Activity Report' },
    { id: 2, name: 'Challenge', label: 'Challenge Report' },
    { id: 3, name: 'Incentive', label: 'Incentive Report' },
    { id: 4, name: 'Event', label: 'Event Report' },
  ];
  const {
    championReportSettings: {
      reportSettingData,
      incentiveReportType,
      selectedReportSettingData,
      selectedIncentiveReportType,
      allowData,
      refetch,
    },
  } = useSelector((state: RootState) => state.users);

  const [initialValues, setInitialValues] = useState<any>({
    admsearchbyorg: ReportTypeOptions[0],
    datasettingmenu: EMPTY_ARRAY,
    datasettingreporttype: EMPTY_ARRAY,
    allow_check: 0,
    allow_data: allowData || 0,
  });

  const { user } = useAuth();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const formik = useFormik({
    initialValues: initialValues,
    enableReinitialize: true,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setAddLoading(true);

    const dataSettingMenu = _map(
      _filter(values.datasettingmenu, (item) => item.isCheck === 1),
      (item) => ({
        [item.key]: item.name,
      })
    );

    const withHideAllActivities = [
      ...dataSettingMenu,
      ...(values?.admsearchbyorg?.name === 'Incentive' &&
      values?.allow_data === 1
        ? [{ allow_data: values?.allow_data }]
        : []),
    ];

    const dataSettingReportType = _map(
      _filter(values.datasettingreporttype, (item) => item.isCheck === 1),
      (item) => ({
        [item.key]: item.isCheck,
      })
    );
    const dataSettingObject = {
      [values.admsearchbyorg.name]: !_isEmpty(dataSettingMenu)
        ? _assign({}, ...withHideAllActivities)
        : [],
    };
    const dataSettingReportTypeObject = !_isEmpty(dataSettingMenu)
      ? _assign({}, ...dataSettingReportType)
      : [];

    const payload = {
      org_id: user.org_id,
      datasettingmenu: JSON.stringify(dataSettingObject),
      datasettingreporttype:
        values?.admsearchbyorg?.name === 'Incentive'
          ? JSON.stringify(dataSettingReportTypeObject)
          : UNDEFINED,
    };
    const res = await updateChampionReportSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      const allowData = _find(
        selectedReportSettingData?.['Incentive'],
        (_, key) => key === 'allow_data'
      );
      selectCheckBoxValue(
        values.admsearchbyorg,
        reportSettingData?.[values.admsearchbyorg.name],
        dataSettingObject?.[values?.admsearchbyorg?.name],
        incentiveReportType,
        dataSettingReportTypeObject,
        allowData
      );
      dispatch(
        setChampionReportSettings({
          reportSettingData,
          incentiveReportType,
          selectedReportSettingData: {
            ...selectedReportSettingData,
            ...dataSettingObject,
          },
          selectedIncentiveReportType: {
            ...selectedIncentiveReportType,
            ...dataSettingReportTypeObject,
          },
          allowData: allowData,
        })
      );
      successToast(res?.message);
      dispatch(setChampionReportSettingsRefetch(true));
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const selectCheckBoxValue = (
    admsearchbyorg: any,
    dataSetting: any,
    selectedDataSetting: any,
    dataSettingReportType: any,
    selectedDataSettingReportType: any,
    allowData: any
  ) => {
    const dataSettingCheckFormat = _map(dataSetting, (item, key) => {
      return {
        key: key,
        name: item,
        isCheck: _find(
          selectedDataSetting,
          (_, selectedkey) => selectedkey === key
        )
          ? 1
          : 0,
      };
    });
    const dataSettingReportTypeCheckFormat = _map(
      dataSettingReportType,
      (item, key) => {
        return {
          key: key,
          name: item,
          isCheck: _find(
            selectedDataSettingReportType,
            (_, selectedkey) => selectedkey === key
          )
            ? 1
            : 0,
        };
      }
    );
    const isChecked =
      isAllChecked(dataSettingCheckFormat) &&
      isAllChecked(dataSettingReportTypeCheckFormat);

    setInitialValues({
      admsearchbyorg: admsearchbyorg,
      datasettingmenu: dataSettingCheckFormat,
      datasettingreporttype: dataSettingReportTypeCheckFormat,
      allow_check: isChecked ? 1 : 0,
      allow_data: allowData || 0,
    });
  };

  const refreshData = async () => {
    setLoading(true);
    const res = await getChampionReportSettings(getOneQuery, {
      org_id: user?.org_id,
      type: 'champion',
    });

    if (res?.success === 1) {
      const selectedReportSettingData = res?.data?.datasettingmenu
        ? JSON.parse(res?.data?.datasettingmenu)
        : [];
      const selectedIncentiveReportType = res?.data?.datasettingreporttype
        ? JSON.parse(res?.data?.datasettingreporttype)
        : [];
      const reportSettingData = res?.data?.defaultReportMenuSettingList
        ? JSON.parse(res?.data?.defaultReportMenuSettingList)
        : [];
      const incentiveReportType = res?.data?.defaultinceniveReportType
        ? JSON.parse(res?.data?.defaultinceniveReportType)
        : [];

      selectCheckBoxValue(
        formik.values.admsearchbyorg,
        reportSettingData?.[formik.values.admsearchbyorg.name],
        selectedReportSettingData?.[formik.values?.admsearchbyorg?.name],
        incentiveReportType,
        selectedIncentiveReportType,
        _find(
          selectedReportSettingData?.['Incentive'],
          (_, key) => key === 'allow_data'
        )
      );

      dispatch(
        setChampionReportSettings({
          reportSettingData,
          incentiveReportType,
          selectedReportSettingData,
          selectedIncentiveReportType,
          allowData: _find(
            selectedReportSettingData?.['Incentive'],
            (_, key) => key === 'allow_data'
          ),
          refetch: false,
        })
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (_isEmpty(reportSettingData) || refetch) {
      refreshData();
    } else {
      selectCheckBoxValue(
        formik.values.admsearchbyorg,
        reportSettingData[formik.values?.admsearchbyorg?.name],
        selectedReportSettingData?.[formik.values?.admsearchbyorg?.name],
        incentiveReportType,
        selectedIncentiveReportType,
        allowData
      );
    }
  }, []);

  const handleAllChecked = (checked: any) => {
    formik.setFieldValue('allow_check', checked ? 1 : 0);

    const defaultFields = formik.values.datasettingmenu;
    const defaultFieldsReportType = formik.values.datasettingreporttype;

    if (checked) {
      formik.setFieldValue(
        'datasettingmenu',
        defaultFields.map((item: any) => ({
          ...item,
          isCheck: 1,
        }))
      );
      formik.setFieldValue(
        'datasettingreporttype',
        defaultFieldsReportType.map((item: any) => ({
          ...item,
          isCheck: 1,
        }))
      );
    } else {
      formik.setFieldValue(
        'datasettingmenu',
        defaultFields.map((item: any) => ({
          ...item,
          isCheck: 0,
        }))
      );
      formik.setFieldValue(
        'datasettingreporttype',
        defaultFieldsReportType.map((item: any) => ({
          ...item,
          isCheck: 0,
        }))
      );
    }
  };

  const isAllChecked = (list: any) => {
    return _every(list, (item: any) => item.isCheck === 1);
  };

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'16px'}
    >
      <Stack
        direction={'row'}
        gap={3}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Stack direction={'row'} gap={3} alignItems={'center'}>
          <ControlledCheckbox
            formik={formik}
            name='allow_check'
            label='Select All'
            tooltip={false}
            onClick={(event) => {
              handleAllChecked(event.target.checked);
            }}
          />
          {formik.values?.admsearchbyorg?.name === 'Incentive' && (
            <ControlledCheckbox
              formik={formik}
              name='allow_data'
              label='Hide All Activities'
              tooltip={false}
            />
          )}
        </Stack>

        <SelectBox
          list={ReportTypeOptions}
          formik={formik}
          name={`admsearchbyorg`}
          value={formik?.values?.admsearchbyorg}
          onChange={(value: any) => {
            selectCheckBoxValue(
              value,
              reportSettingData[value.name],
              selectedReportSettingData?.[value?.name],
              incentiveReportType,
              selectedIncentiveReportType,
              allowData
            );
          }}
          label='Reports'
          optionKey='label'
          mb={'0'}
          maxWidth={'200px'}
          required
          disableSearchable
        />
      </Stack>
      <CustomCard mb={'0'} backgroundColor='var(--theme-opacity-4)'>
        <CheckBoxGroup
          list={formik.values.datasettingmenu}
          onClick={(newList: any) => {
            formik.setFieldValue('datasettingmenu', newList);
            const isChecked = isAllChecked(newList);
            formik.setFieldValue('allow_check', isChecked ? 1 : 0);
          }}
          direction={'row'}
          width={
            isMobile ? '50%' : isTablet ? '33.33%' : isLaptop ? '25%' : '290px'
          }
          loading={loading}
          gap='0'
          columnGap={{ xs: 1, md: 3 }}
        />
        {formik.values?.admsearchbyorg?.name === 'Incentive' && (
          <Fragment>
            <Typography variant='h3' fontWeight={500}>
              {t('Incentive Report Type')}
            </Typography>
            <CheckBoxGroup
              list={formik.values.datasettingreporttype}
              onClick={(newList: any) => {
                formik.setFieldValue('datasettingreporttype', newList);
                const isChecked =
                  isAllChecked(newList) &&
                  isAllChecked(formik.values.datasettingmenu);
                formik.setFieldValue('allow_check', isChecked ? 1 : 0);
              }}
              direction={'row'}
              width={
                isMobile
                  ? '50%'
                  : isTablet
                  ? '33.33%'
                  : isLaptop
                  ? '25%'
                  : '290px'
              }
              loading={loading}
              gap='0'
              columnGap={{ xs: 1, md: 3 }}
            />
          </Fragment>
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            formik={formik}
            effect='progress'
            loading={addLoading}
            text='Save Changes'
            width={'fit-content'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              formik.resetForm();
              selectCheckBoxValue(
                formik.values.admsearchbyorg,
                reportSettingData[formik.values.admsearchbyorg?.name],
                selectedReportSettingData?.[formik.values.admsearchbyorg?.name],
                incentiveReportType,
                selectedIncentiveReportType,
                allowData
              );
            }}
          />
        </Stack>
      </CustomCard>
    </Stack>
  );
};

export default ChampionReportSettings;
