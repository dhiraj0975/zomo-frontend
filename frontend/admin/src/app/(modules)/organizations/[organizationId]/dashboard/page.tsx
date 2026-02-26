'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import moment from 'moment';
import _get from 'lodash/get';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _forEach from 'lodash/forEach';
import _replace from 'lodash/replace';
import _groupBy from 'lodash/groupBy';
import _uniqBy from 'lodash/uniqBy';
import _includes from 'lodash/includes';
import _reject from 'lodash/reject';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import LargeBillboard from './largeBillboard';
import FourSmallBillboard from './fourSmallBillboard';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { organizationDashboard } from '@/utils/breadcrumbList';
import {
  eligibilityList,
  visibilityList,
  organizationCheckList,
} from '@common/mocks/organizations';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getPlansList } from '@common/helpers/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setInterLinksList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const CustomDivider = styled(Divider)`
  border-color: var(--color-common-border);
  margin: 2rem 0;
`;

const largeBillboardList = [
  {
    largeDesktopImage: NULL,
    largeMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0],
    externalLink: EMPTY_STRING,
    imageOrder: 1,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
    eligibility: eligibilityList[0],
    visibility: visibilityList[0],
    departments: EMPTY_ARRAY,
    locations: EMPTY_ARRAY,
    healthPlan: organizationCheckList?.dashboard?.healthPlan[1],
    selectHealthPlans: EMPTY_ARRAY,
  },
];

const templateRectangle = {
  smallDesktopImage: NULL,
  smallMobileImage: NULL,
  imageLinkType: organizationCheckList?.dashboard?.linkType[0],
  externalLink: EMPTY_STRING,
  displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
  fromDate: NULL,
  toDate: NULL,
};

const fourSmallBillboardList = Array.from({ length: 4 }, () => ({
  ...templateRectangle,
}));

const CustomizeDashboard = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, interLinksList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Admin / Organization', organizationDashboard);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [languagesSelectLoading, setLanguagesSelectLoading] = useState(false);
  const [visibilitySelectLoading, setVisibilitySelectLoading] = useState(false);
  const [healthPlanSelectLoading, setHealthPlanSelectLoading] = useState(false);
  const [languagesList, setLanguagesList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [healthPlansList, setHealthPlansList] = useState<any>(EMPTY_ARRAY);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [largeBillboardActiveTab, setLargeBillboardActiveTab] = useState(0);
  const [fourSmallBillboardActiveTab, setFourSmallBillboardActiveTab] =
    useState(0);
  const [customDashboardData, setCustomDashboardData] = useState(false);
  const [largeBillboardImageTabsList, setLargeBillboardImageTabsList] =
    useState<string[]>(['Image 1']);
  const [fourSmallBillboardImageTabsList, setFourSmallBillboardImageTabsList] =
    useState<string[]>(['Image 1', 'Image 2', 'Image 3', 'Image 4']);
  const [initialValues] = useState<any>({
    language: NULL,
    eligibility: eligibilityList[0],
    dashboardImageOption: NULL,
    sliderLimit: EMPTY_STRING,
    largeBillboard: largeBillboardList,
    fourSmallBillboard: fourSmallBillboardList,
  });

  const getLanguagesList = async () => {
    setLanguagesSelectLoading(true);
    try {
      const response: any = await getListQuery('/company/languages/list', {
        company_id: organizationId,
      });
      if (response?.data?.success) {
        if (_size(response?.data?.data) > 0) {
          formik.setFieldValue(
            'language',
            _find(_get(response?.data?.data, `[0].languages`, EMPTY_ARRAY), [
              'id',
              1,
            ])
          );
          setLanguagesList(
            _get(response?.data?.data, `[0].languages`, EMPTY_ARRAY)
          );
        }
        return setLanguagesSelectLoading(false);
      }
      setLanguagesSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getDepartmentsList = async () => {
    setVisibilitySelectLoading(true);
    try {
      const response: any = await getListQuery('/department/list', {
        company_id: `${organizationId}`,
      });
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setVisibilitySelectLoading(false);
      }
      setVisibilitySelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setVisibilitySelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async () => {
    setVisibilitySelectLoading(true);
    try {
      const response: any = await getListQuery('/location/list', {
        company_id: `${organizationId}`,
      });
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        return setVisibilitySelectLoading(false);
      }
      setVisibilitySelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setVisibilitySelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getHealthPlansList = async () => {
    setHealthPlanSelectLoading(true);
    try {
      const response: any = await getListQuery('/user/get-health-plan', {
        org_id: `${organizationId}`,
      });
      if (response?.data?.success) {
        setHealthPlansList(getPlansList(response?.data?.data));
        return setHealthPlanSelectLoading(false);
      }
      setHealthPlanSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const clearValidation = () => {
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
  };

  const setDefaultValue = async (loading?: boolean, languageId?: number) => {
    if (loading) {
      setLoading(true);
    } else {
      setButtonLoading(true);
      clearValidation();
      setLargeBillboardActiveTab(0);
      setFourSmallBillboardActiveTab(0);
      setLargeBillboardImageTabsList(['Image 1']);
      setFourSmallBillboardImageTabsList([
        'Image 1',
        'Image 2',
        'Image 3',
        'Image 4',
      ]);
      formik.setFieldValue('largeBillboard', largeBillboardList);
      formik.setFieldValue('fourSmallBillboard', fourSmallBillboardList);
    }
    try {
      const response: any = await getListQuery('/company/dashboard/list', {
        org_id: organizationId,
        lang_id: languageId || 'eng',
      });
      if (response?.data?.success) {
        const dashboardList = response?.data?.data?.data;
        const dashboardData: any = _groupBy(
          response?.data?.data?.data,
          'imgopt_id'
        );
        setCustomDashboardData(
          _size(response?.data?.data?.data) > 0 ? true : false
        );
        if (loading) {
          if (_size(dashboardList) > 0) {
            formik.setFieldValue(
              'language',
              _get(dashboardList, `[0].language`, NULL)
            );
          }
        }
        formik.setFieldValue(
          'eligibility',
          _find(eligibilityList, {
            id: response?.data?.data?.company_settings?.eligibility,
          }) || eligibilityList[0]
        );
        formik.setFieldValue(
          'dashboardImageOption',
          _find(organizationCheckList?.dashboard?.imageOption, {
            value: response?.data?.data?.company_settings?.img_option,
          })
        );
        formik.setFieldValue(
          'sliderLimit',
          response?.data?.data?.company_settings?.slider_limit || EMPTY_STRING
        );
        if (dashboardList) {
          let departmentsFetched = false;
          let locationsFetched = false;
          let healthPlansFetched = false;
          _forEach(dashboardList, (item: any) => {
            const { department, location, dimg_healthplanname } = item;
            if (
              !departmentsFetched &&
              _size(department) > 0 &&
              _size(departmentsList) === 0
            ) {
              getDepartmentsList();
              departmentsFetched = true;
            }
            if (
              !locationsFetched &&
              _size(location) > 0 &&
              _size(locationsList) === 0
            ) {
              getLocationsList();
              locationsFetched = true;
            }
            if (!healthPlansFetched) {
              const selectedHealthPlan = getPlansList(dimg_healthplanname);
              if (
                _size(selectedHealthPlan) > 0 &&
                _size(healthPlansList) === 0
              ) {
                getHealthPlansList();
                healthPlansFetched = true;
              }
            }
            if (departmentsFetched && locationsFetched && healthPlansFetched) {
              return;
            }
          });
        }
        if (dashboardData.hasOwnProperty('1')) {
          let largeBillboardImageList = dashboardData[1];
          setLargeBillboardImageTabsList(
            _map(largeBillboardImageList, (list, index) => `Image ${index + 1}`)
          );
          formik.setFieldValue(
            'largeBillboard',
            _map(largeBillboardImageList, (item) => {
              return {
                id: item?.id,
                largeDesktopImage: item?.square_img
                  ? {
                      file: NULL,
                      uploadedFileView: `${item?.square_img}?${Date.now()}`,
                    }
                  : NULL,
                largeMobileImage: item?.mob_square_img
                  ? {
                      file: NULL,
                      uploadedFileView: `${item?.mob_square_img}?${Date.now()}`,
                    }
                  : NULL,
                imageLinkType: _find(
                  organizationCheckList?.dashboard?.linkType,
                  { value: item?.square_img_link_isin }
                ),
                externalLink:
                  item?.square_img_link_isin === 0
                    ? item?.square_img_link
                    : EMPTY_STRING,
                internalLink:
                  item?.square_img_link_isin === 1 ? item?.internal_link : NULL,
                imageOrder: item?.image_order || 1,
                displayBasedOn: _find(
                  organizationCheckList?.dashboard?.displayBasedOn,
                  { value: item?.displaybasedon }
                ),
                fromDate: _includes([1, 2], item?.displaybasedon)
                  ? setDatePickerFormat(item?.from_date)
                  : NULL,
                toDate: _includes([2], item?.displaybasedon)
                  ? setDatePickerFormat(item?.to_date)
                  : NULL,
                eligibility: _find(eligibilityList, {
                  id: item?.dimg_eligibility,
                }),
                visibility: _find(visibilityList, {
                  id: item?.dimg_visibility,
                }),
                departments: item?.department || EMPTY_ARRAY,
                locations: item?.location || EMPTY_ARRAY,
                healthPlan: _find(
                  organizationCheckList?.dashboard?.healthPlan,
                  { value: item?.dimg_healthplan }
                ),
                selectHealthPlans: getPlansList(item?.dimg_healthplanname),
                imglug_id: item?.imglug_id,
                imgopt_id: 1,
              };
            })
          );
        }
        if (dashboardData.hasOwnProperty('2')) {
          let fourSmallBillboardImageList = dashboardData[2];
          let addNewFourSmallRectangles: any = EMPTY_ARRAY;
          if (_size(fourSmallBillboardImageList) > 4) {
            setFourSmallBillboardImageTabsList(
              _map(
                fourSmallBillboardImageList,
                (list, index) => `Image ${index + 1}`
              )
            );
          } else {
            addNewFourSmallRectangles = _map(
              Array(4 - _size(fourSmallBillboardImageList)).fill(
                fourSmallBillboardList[0]
              ),
              (item) => ({ ...item })
            );
          }
          const setFourSmallBillboardImageList: any = _map(
            fourSmallBillboardImageList,
            (item) => {
              return {
                id: item?.id,
                smallDesktopImage: item?.square_img
                  ? {
                      file: NULL,
                      uploadedFileView: `${item?.square_img}?${Date.now()}`,
                    }
                  : NULL,
                smallMobileImage: item?.mob_square_img
                  ? {
                      file: NULL,
                      uploadedFileView: `${item?.mob_square_img}?${Date.now()}`,
                    }
                  : NULL,
                imageLinkType: _find(
                  organizationCheckList?.dashboard?.linkType,
                  { value: item?.square_img_link_isin }
                ),
                externalLink:
                  item?.square_img_link_isin === 0
                    ? item?.square_img_link
                    : EMPTY_STRING,
                internalLink:
                  item?.square_img_link_isin === 1 ? item?.internal_link : NULL,
                displayBasedOn: _find(
                  organizationCheckList?.dashboard?.displayBasedOn,
                  { value: item?.displaybasedon }
                ),
                fromDate: _includes([1, 2], item?.displaybasedon)
                  ? setDatePickerFormat(item?.from_date)
                  : NULL,
                toDate: _includes([2], item?.displaybasedon)
                  ? setDatePickerFormat(item?.to_date)
                  : NULL,
                imglug_id: item?.imglug_id,
                imgopt_id: 2,
              };
            }
          );
          formik.setFieldValue('fourSmallBillboard', [
            ...setFourSmallBillboardImageList,
            ...addNewFourSmallRectangles,
          ]);
        }
        if (loading) {
          setLoading(false);
        } else {
          setButtonLoading(false);
        }
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      if (loading) {
        setLoading(false);
      } else {
        setButtonLoading(false);
      }
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    getLanguagesList();
    setDefaultValue(true);
  }, []);

  const validationSchema = Yup.object().shape({
    largeBillboard: Yup.array().when(
      'dashboardImageOption',
      (condition, schema) =>
        condition[0]?.value === 1 || condition[0]?.value === 3
          ? Yup.array().of(
              Yup.object().shape({
                largeDesktopImage: Yup.mixed().required(
                  'Desktop image is required.'
                ),
                largeMobileImage: Yup.mixed().required(
                  'Mobile image is required.'
                ),
                externalLink: Yup.string().when(
                  'imageLinkType',
                  (condition, schema) =>
                    condition[0]?.value === 0
                      ? schema.required('Image link is required.')
                      : schema.notRequired()
                ),
                internalLink: Yup.object().when(
                  'imageLinkType',
                  (condition, schema) =>
                    condition[0]?.value === 1
                      ? schema.required('Image link is required.')
                      : schema.notRequired()
                ),
                departments: Yup.array().when(
                  'visibility',
                  (condition, schema) =>
                    condition[0]?.id === 1
                      ? schema
                          .required('Department is required.')
                          .min(1, 'Select at least one department')
                      : schema.notRequired()
                ),
                locations: Yup.array().when('visibility', (condition, schema) =>
                  condition[0]?.id === 2
                    ? schema
                        .required('Location is required.')
                        .min(1, 'Select at least one location')
                    : schema.notRequired()
                ),
                selectHealthPlans: Yup.array().when(
                  'healthPlan',
                  (condition, schema) =>
                    condition[0]?.value === 1
                      ? schema
                          .required('Health plan is required.')
                          .min(1, 'Select at least one health plan')
                      : schema.notRequired()
                ),
                fromDate: Yup.date().when(
                  'displayBasedOn',
                  (condition, schema) => {
                    if (condition[0]?.value === 1) {
                      return schema.required('From date is required.');
                    } else if (condition[0]?.value === 2) {
                      return schema.required('From date is required.');
                    }
                    return schema.notRequired();
                  }
                ),
                toDate: Yup.date().when('displayBasedOn', (condition, schema) =>
                  condition[0]?.value === 2
                    ? schema.required('To date is required.')
                    : schema.notRequired()
                ),
              })
            )
          : schema.notRequired()
    ),
    fourSmallBillboard: Yup.array().when(
      'dashboardImageOption',
      (condition, schema) =>
        condition[0]?.value === 2 || condition[0]?.value === 3
          ? Yup.array().of(
              Yup.object().shape({
                smallDesktopImage: Yup.mixed().required(
                  'Desktop image is required.'
                ),
                smallMobileImage: Yup.mixed().required(
                  'Mobile image is required.'
                ),
                externalLink: Yup.string().when(
                  'imageLinkType',
                  (condition, schema) =>
                    condition[0]?.value === 0
                      ? schema.required('Image link is required.')
                      : schema.notRequired()
                ),
                internalLink: Yup.object().when(
                  'imageLinkType',
                  (condition, schema) =>
                    condition[0]?.value === 1
                      ? schema.required('Image link is required.')
                      : schema.notRequired()
                ),
                fromDate: Yup.date().when(
                  'displayBasedOn',
                  (condition, schema) => {
                    if (condition[0]?.value === 1) {
                      return schema.required('From date is required.');
                    } else if (condition[0]?.value === 2) {
                      return schema.required('From date is required.');
                    }
                    return schema.notRequired();
                  }
                ),
                toDate: Yup.date().when('displayBasedOn', (condition, schema) =>
                  condition[0]?.value === 2
                    ? schema.required('To date is required.')
                    : schema.notRequired()
                ),
              })
            )
          : schema.notRequired()
    ),
  });

  const setLargeBillboardData = (values: any) => {
    return _map(values?.largeBillboard, (item: any) => ({
      id: customDashboardData ? item?.id || UNDEFINED : UNDEFINED,
      square_img: item?.largeDesktopImage?.name || UNDEFINED,
      mob_square_img: item?.largeMobileImage?.name || UNDEFINED,
      square_img_link_isin: item?.imageLinkType?.value,
      square_img_link:
        item?.imageLinkType?.value === 0
          ? item?.externalLink
          : `${item?.internalLink?.plugin},${item?.internalLink?.controller},${item?.internalLink?.action}`,
      square_img_link_id:
        item?.imageLinkType?.value === 1
          ? item?.internalLink?.id
          : EMPTY_STRING,
      image_order: item?.imageOrder || UNDEFINED,
      displaybasedon: item?.displayBasedOn?.value,
      from_date:
        item?.fromDate &&
        (item?.displayBasedOn?.value === 1 || item?.displayBasedOn?.value === 2)
          ? moment(item?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
      to_date:
        item?.fromDate && item?.displayBasedOn?.value === 2
          ? moment(item?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
      dimg_eligibility: item?.eligibility?.id,
      dimg_visibility: item?.visibility?.id,
      dimg_visibility_ids:
        item?.visibility?.id === 1
          ? _map(item?.departments, (list) => `${list.id}`)
          : item?.visibility?.id === 2
          ? _map(item?.locations, (list) => `${list.id}`)
          : UNDEFINED,
      dimg_healthplan: item?.healthPlan?.value,
      dimg_healthplanname:
        item?.healthPlan?.value === 1
          ? _map(item?.selectHealthPlans, 'name')
          : UNDEFINED,
      imglug_id: values?.language?.id,
      imgopt_id: 1,
    }));
  };

  const setFourSmallBillboardData = (values: any) => {
    return _map(values?.fourSmallBillboard, (item: any) => ({
      id: customDashboardData ? item?.id || UNDEFINED : UNDEFINED,
      square_img: item?.smallDesktopImage?.name || UNDEFINED,
      mob_square_img: item?.smallMobileImage?.name || UNDEFINED,
      square_img_link_isin: item?.imageLinkType?.value,
      square_img_link:
        item?.imageLinkType?.value === 0
          ? item?.externalLink
          : `${item?.internalLink?.plugin},${item?.internalLink?.controller},${item?.internalLink?.action}`,
      square_img_link_id:
        item?.imageLinkType?.value === 1
          ? item?.internalLink?.id
          : EMPTY_STRING,
      displaybasedon: item?.displayBasedOn?.value,
      from_date:
        item?.fromDate &&
        (item?.displayBasedOn?.value === 1 || item?.displayBasedOn?.value === 2)
          ? moment(item?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
      to_date:
        item?.fromDate && item?.displayBasedOn?.value === 2
          ? moment(item?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
      imglug_id: values?.language?.id,
      imgopt_id: 2,
    }));
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = new FormData();
        data.append('org_id', organizationId);
        data.append('eligibility', values?.eligibility?.id);
        data.append('imgopt_id', values?.dashboardImageOption?.value);
        if (
          (values?.dashboardImageOption?.value === 1 ||
            values?.dashboardImageOption?.value === 3) &&
          values?.sliderLimit
        )
          data.append('slider_limit', values?.sliderLimit);
        if (values?.dashboardImageOption?.value === 1) {
          _forEach(values?.largeBillboard, (item: any, index: any) => {
            if (item.largeDesktopImage?.file) {
              data.append(`square_img[${index}]`, item.largeDesktopImage.file);
            }
            if (item.largeMobileImage?.file) {
              data.append(
                `mob_square_img[${index}]`,
                item.largeMobileImage.file
              );
            }
          });
          data.append(
            'dashboard_data',
            JSON.stringify(setLargeBillboardData(values))
          );
        } else if (values?.dashboardImageOption?.value === 2) {
          _forEach(values?.fourSmallBillboard, (item: any, index: any) => {
            if (item.smallDesktopImage?.file) {
              data.append(`square_img[${index}]`, item.smallDesktopImage.file);
            }
            if (item.smallMobileImage?.file) {
              data.append(
                `mob_square_img[${index}]`,
                item.smallMobileImage.file
              );
            }
          });
          data.append(
            'dashboard_data',
            JSON.stringify(setFourSmallBillboardData(values))
          );
        } else {
          _forEach(
            [...values?.largeBillboard, ...values?.fourSmallBillboard],
            (item: any, index: any) => {
              if (item?.largeDesktopImage?.file) {
                data.append(
                  `square_img[${index}]`,
                  item.largeDesktopImage.file
                );
              }
              if (item?.largeMobileImage?.file) {
                data.append(
                  `mob_square_img[${index}]`,
                  item.largeMobileImage.file
                );
              }
              if (item?.smallDesktopImage?.file) {
                data.append(
                  `square_img[${index}]`,
                  item.smallDesktopImage.file
                );
              }
              if (item?.smallMobileImage?.file) {
                data.append(
                  `mob_square_img[${index}]`,
                  item.smallMobileImage.file
                );
              }
            }
          );
          data.append(
            'dashboard_data',
            JSON.stringify([
              ...setLargeBillboardData(values),
              ...setFourSmallBillboardData(values),
            ])
          );
        }
        const response: any = await addUpdateQuery(
          customDashboardData
            ? '/company/dashboard/update'
            : '/company/dashboard/create',
          data,
          customDashboardData ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          setDefaultValue(false, values?.language?.alias);
          successToast(
            customDashboardData
              ? 'Custom dashboard has been updated successfully.'
              : 'Custom dashboard has been created successfully.'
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

  const addNewBillBoardImage = () => {
    const newObject = {
      largeDesktopImage: NULL,
      largeMobileImage: NULL,
      imageLinkType: organizationCheckList?.dashboard?.linkType[0],
      externalLink: EMPTY_STRING,
      internalLink: NULL,
      imageOrder: _size(formik?.values?.largeBillboard) + 1,
      displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
      fromDate: NULL,
      toDate: NULL,
      eligibility: eligibilityList[0],
      visibility: visibilityList[0],
      departments: EMPTY_ARRAY,
      locations: EMPTY_ARRAY,
      healthPlan: organizationCheckList?.dashboard?.healthPlan[1],
      selectHealthPlans: EMPTY_ARRAY,
    };
    formik.setFieldValue('largeBillboard', [
      ...formik?.values?.largeBillboard,
      newObject,
    ]);
  };

  const removeBillBoardImage = async (
    index: number,
    id: number,
    clearOnly?: boolean
  ) => {
    clearValidation();
    let data = formik?.values?.largeBillboard;
    if (clearOnly) {
      const update = [...data];
      update[index] = largeBillboardList[0];
      formik.setFieldValue('largeBillboard', update);
    } else {
      formik.setFieldValue(
        'largeBillboard',
        _reject(data, (list, key: number) => key === index)
      );
    }
    if (id) {
      setButtonLoading(true);
      try {
        const response: any = await deleteQuery('/company/dashboard/delete', {
          id,
        });
        if (response?.data?.success) {
          successToast(`Image ${index + 1} has been deleted successfully.`);
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    }
  };

  const addNewFourSmallBillboard = () => {
    const newObject = {
      smallDesktopImage: NULL,
      smallMobileImage: NULL,
      imageLinkType: organizationCheckList?.dashboard?.linkType[0],
      externalLink: EMPTY_STRING,
      internalLink: NULL,
      displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
      fromDate: NULL,
      toDate: NULL,
    };
    formik.setFieldValue('fourSmallBillboard', [
      ...formik?.values?.fourSmallBillboard,
      newObject,
    ]);
  };

  const removeFourSmallBillboard = async (
    index: number,
    id: number,
    clearOnly?: boolean
  ) => {
    clearValidation();
    let data = formik?.values?.fourSmallBillboard;
    if (clearOnly) {
      formik.setFieldValue('fourSmallBillboard', [
        ..._reject(data, (list, key: number) => key === index),
        fourSmallBillboardList[0],
      ]);
    } else {
      formik.setFieldValue(
        'fourSmallBillboard',
        _reject(data, (list, key: number) => key === index)
      );
    }
    if (id) {
      setButtonLoading(true);
      try {
        const response: any = await deleteQuery('/company/dashboard/delete', {
          id,
        });
        if (response?.data?.success) {
          successToast(`Image ${index + 1} has been deleted successfully.`);
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Organization Customize Dashboard' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Customize Dashboard</Typography>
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
                    `/organizations${
                      tableFilter?.organizations || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Grid container columnSpacing={2.5}>
            <Grid
              size={{
                xs: 12,
                sm: 6,
                md:
                  formik?.values?.dashboardImageOption?.value === 1 ||
                  formik?.values?.dashboardImageOption?.value === 3
                    ? 4
                    : 6,
              }}
            >
              <SelectBox
                list={languagesList}
                formik={formik}
                name='language'
                label='Language'
                placeHolder='Select Language'
                optionKey='title'
                onChange={(value: any) => setDefaultValue(false, value?.alias)}
                loading={languagesSelectLoading}
                marginBottom={15}
                disableClearable
              />
            </Grid>
            <Grid
              size={{
                xs: 12,
                sm: 6,
                md:
                  formik?.values?.dashboardImageOption?.value === 1 ||
                  formik?.values?.dashboardImageOption?.value === 3
                    ? 4
                    : 6,
              }}
            >
              <SelectBox
                list={eligibilityList}
                formik={formik}
                name='eligibility'
                label='Eligibility'
                optionKey='name'
                marginBottom={15}
                disableClearable
              />
            </Grid>
            {(formik?.values?.dashboardImageOption?.value === 1 ||
              formik?.values?.dashboardImageOption?.value === 3) && (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                }}
              >
                <Input
                  formik={formik}
                  type='number'
                  name='sliderLimit'
                  label='Rotating Billboard Seconds'
                  marginBottom={15}
                />
              </Grid>
            )}
          </Grid>
          <RadioGroupButtons
            label='Dashboard Image Option'
            list={organizationCheckList?.dashboard?.imageOption}
            checked={formik?.values?.dashboardImageOption}
            onClick={(value: any) =>
              formik.setFieldValue('dashboardImageOption', value)
            }
            marginBottom={2}
          />
          {(formik?.values?.dashboardImageOption?.value === 1 ||
            formik?.values?.dashboardImageOption?.value === 3) && (
            <Box>
              <LargeBillboard
                formik={formik}
                largeBillboardActiveTab={largeBillboardActiveTab}
                setLargeBillboardActiveTab={setLargeBillboardActiveTab}
                largeBillboardImageTabsList={largeBillboardImageTabsList}
                setLargeBillboardImageTabsList={setLargeBillboardImageTabsList}
                addNewBillBoardImage={addNewBillBoardImage}
                removeBillBoardImage={removeBillBoardImage}
                visibilitySelectLoading={visibilitySelectLoading}
                healthPlanSelectLoading={healthPlanSelectLoading}
                internalLinksList={interLinksList}
                departmentsList={departmentsList}
                locationsList={locationsList}
                healthPlansList={healthPlansList}
                imageLinkTypeSelectLoading={isLoading === 'interlinks'}
                getInternalLinksList={() =>
                  dispatch(setInterLinksList(getListQuery))
                }
                getDepartmentsList={getDepartmentsList}
                getLocationsList={getLocationsList}
                getHealthPlansList={getHealthPlansList}
              />
            </Box>
          )}
          {formik?.values?.dashboardImageOption?.value === 3 && (
            <CustomDivider />
          )}
          {(formik?.values?.dashboardImageOption?.value === 2 ||
            formik?.values?.dashboardImageOption?.value === 3) && (
            <FourSmallBillboard
              formik={formik}
              fourSmallBillboardActiveTab={fourSmallBillboardActiveTab}
              setFourSmallBillboardActiveTab={setFourSmallBillboardActiveTab}
              fourSmallBillboardImageTabsList={fourSmallBillboardImageTabsList}
              setFourSmallBillboardImageTabsList={
                setFourSmallBillboardImageTabsList
              }
              addNewFourSmallBillboard={addNewFourSmallBillboard}
              removeFourSmallBillboard={removeFourSmallBillboard}
              internalLinksList={interLinksList}
              imageLinkTypeSelectLoading={isLoading === 'interlinks'}
              getInternalLinksList={() =>
                dispatch(setInterLinksList(getListQuery))
              }
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  CustomizeDashboard,
  modulesAccess?.organizations?.dashboard
);
