'use client';

// Libraries
import * as Yup from 'yup';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import _filter from 'lodash/filter';
import _get from 'lodash/get';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _forEach from 'lodash/forEach';
import _replace from 'lodash/replace';
import _groupBy from 'lodash/groupBy';
import _isEmpty from 'lodash/isEmpty';
import _times from 'lodash/times';
import _orderBy from 'lodash/orderBy';
import moment from 'moment';
import { useParams, useRouter } from 'next/navigation';

// Common Components
import PageContainer from '@/components/Container/pageContainer';
import RadioButton from '@/components/RadioButton';
import LargeBillboard from './components/LargeBillboard';
import FourSmallRectangles from './components/FourSmallRectangles';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import { TabItem } from '@/components/Tabs';
import FocusError from '@/components/FocusError';

// Utils
import { organizationCheckList } from '@common/mocks/organizations';
import { eligibilityList, visibilityList } from '@common/mocks/defaults';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { getDateFormat, setDatePicker } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import WithRole from '@/utils/withRole';
import { ORG_ROUTE } from '@/utils/routeConstant';

// context and redux
import useAuth from '@/contexts/useAuth';
import {
  AddUpdateDashboardSettings,
  deleteDashboardSettings,
  getDashboardSettings,
} from '@/redux/actions/oragnizationActions/themeSettings';
import useLangTranslation from '@/contexts/useLangTranslation';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { useApiQueries } from '@/api';
import { setLanguageList } from '@/redux/slices/commonSlice';
import ChampionAssignedTab from '@/components/ChampionRole/ChampionAssignedTab';
import { modulesAccess } from '@/utils/allowRoles';

const largeBillboardList: any[] = [
  {
    largeDesktopImage: NULL,
    largeMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0]?.value,
    externalLink: EMPTY_STRING,
    internalLink: NULL,
    imageOrder: 1,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0]?.value,
    fromDate: NULL,
    toDate: NULL,
    eligibility: eligibilityList[0],
    visibility: visibilityList[0],
    departments: EMPTY_ARRAY,
    locations: EMPTY_ARRAY,
    healthPlan: organizationCheckList?.dashboard?.healthPlan[1]?.value,
    selectHealthPlans: EMPTY_ARRAY,
  },
];

const templateRectangle = {
  smallDesktopImage: null,
  smallMobileImage: null,
  cardBackgroundColor:
    organizationCheckList?.dashboard?.cardBackgroundColor?.[0]?.value || '',
  enterIconText: 'Setup Fibit',
  chooseIconColor: '#209985',
  chooseBackgroundColor: '#209985',
  chooseIconTextColor: '#f5f5f5',
  iconLinkType: organizationCheckList?.dashboard?.linkType?.[0]?.value || '',
  externalLink: '',
  internalLink: null,
  displayBasedOn:
    organizationCheckList?.dashboard?.displayBasedOn?.[0]?.value || '',
  fromDate: null,
  toDate: null,
  square_img_activity: null,
};

const fourSmallRectanglesList = Array.from({ length: 4 }, () => ({
  ...templateRectangle,
}));

const FOUR_SMALL_RECTANGLES_TABS = [
  { label: 'Image 1' },
  { label: 'Image 2' },
  { label: 'Image 3' },
  { label: 'Image 4' },
];

const DashboardImageSettings = ({ editId }: any) => {
  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'DashboardImageSettings'],
    },
  });
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [customDashboardData, setCustomDashboardData] = useState(false);
  const [activeTabLargeBillboard, setActiveTabLargeBillboard] = useState(0);
  const [activeTabSmallBillboard, setActiveTabSmallBillboard] = useState(0);
  const [addNewImagesTab, setAddNewImagesTab] = useState<TabItem[]>([
    { label: 'Image 1' },
  ]);
  const [smallRectanglesTab, setSmallRectanglesTab] = useState<TabItem[]>(
    FOUR_SMALL_RECTANGLES_TABS
  );
  const dispatch = useDispatch();
  const [languageLoading, setLanguageLoading] = useState(false);
  const { languageList, campaignActivityList } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const [initialValues] = useState({
    language: { id: 1, title: 'English' },
    eligibility: eligibilityList[0],
    dashboardImageOption: NULL,
    sliderLimit: EMPTY_STRING,
    largeBillboard: largeBillboardList,
    fourSmallRectangles: fourSmallRectanglesList,
  });
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const dashboardImagesSchema = Yup.object().shape({
    largeBillboard: Yup.array().when(
      'dashboardImageOption',
      (condition, schema) =>
        condition[0] == 1 || condition[0] == 3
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
                    condition[0] === 0
                      ? schema.required('Image link is required.')
                      : schema.notRequired()
                ),
                internalLink: Yup.object().when(
                  'imageLinkType',
                  (condition, schema) =>
                    condition[0] === 1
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
                    condition[0] === 1
                      ? schema
                          .required('Health plan is required.')
                          .min(1, 'Select at least one health plan')
                      : schema.notRequired()
                ),
                fromDate: Yup.date().when(
                  'displayBasedOn',
                  (condition, schema) =>
                    condition[0] === 1 || condition[0] === 2
                      ? schema
                          .required('From date is required.')
                          .test(
                            'is-before-toDate',
                            'From date must be before to date',
                            (value, context) => {
                              const { toDate } = context.parent;
                              if (toDate && value) {
                                return moment(value).isSameOrBefore(
                                  moment(toDate)
                                );
                              }
                              return true;
                            }
                          )
                      : schema.notRequired()
                ),
                toDate: Yup.date().when('displayBasedOn', (condition, schema) =>
                  condition[0] === 2
                    ? schema
                        .required('To date is required.')
                        .test(
                          'is-after-fromDate',
                          'To date must be after from date',
                          (value, context) => {
                            const { fromDate } = context.parent;
                            if (fromDate && value) {
                              return moment(value).isSameOrAfter(
                                moment(fromDate)
                              );
                            }
                            return true;
                          }
                        )
                    : schema.notRequired()
                ),
              })
            )
          : schema.notRequired()
    ),
    fourSmallRectangles: Yup.array().when(
      'dashboardImageOption',
      (condition, schema) =>
        condition[0] == 2 || condition[0] == 3
          ? Yup.array().of(
              Yup.object().shape({
                smallDesktopImage: Yup.mixed().required(
                  'Desktop Image is required.'
                ),
                smallMobileImage: Yup.mixed().required(
                  'Mobile image is required.'
                ),
                externalLink: Yup.string().when(
                  'iconLinkType',
                  (condition, schema) =>
                    condition[0] == 0
                      ? schema.required('Icon link is required.')
                      : schema.notRequired()
                ),
                internalLink: Yup.object().when(
                  'iconLinkType',
                  (condition, schema) =>
                    condition[0] == 1
                      ? schema.required('Icon link is required.')
                      : schema.notRequired()
                ),
                fromDate: Yup.date().when(
                  'displayBasedOn',
                  (condition, schema) =>
                    condition[0] === 1 || condition[0] === 2
                      ? schema
                          .required('From date is required.')
                          .test(
                            'is-before-toDate',
                            'From date must be before to date',
                            (value, context) => {
                              const { toDate } = context.parent;
                              if (toDate && value) {
                                return moment(value).isSameOrBefore(
                                  moment(toDate)
                                );
                              }
                              return true;
                            }
                          )
                      : schema.notRequired()
                ),
                toDate: Yup.date().when('displayBasedOn', (condition, schema) =>
                  condition[0] === 2
                    ? schema
                        .required('To date is required.')
                        .test(
                          'is-after-fromDate',
                          'To date must be after from date',
                          (value, context) => {
                            const { fromDate } = context.parent;
                            if (fromDate && value) {
                              return moment(value).isSameOrAfter(
                                moment(fromDate)
                              );
                            }
                            return true;
                          }
                        )
                    : schema.notRequired()
                ),
              })
            )
          : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: dashboardImagesSchema,
    onSubmit: (values) => {
      handleSaveDashboardSettings(values);
    },
  });

  const handleSaveDashboardSettings = async (values: any) => {
    setButtonLoading(true);
    let data: any = new FormData();
    data.append('org_id', user?.org_id);
    data.append('eligibility', values?.eligibility?.id);
    data.append('imgopt_id', values?.dashboardImageOption);
    editId && data.append('reference_id', editId);
    if (
      (values?.dashboardImageOption === 1 ||
        values?.dashboardImageOption === 3) &&
      values?.sliderLimit
    ) {
      data.append('slider_limit', values?.sliderLimit);
    }
    if (values?.dashboardImageOption === 1) {
      _forEach(values?.largeBillboard, (item: any, index: any) => {
        if (item.largeDesktopImage?.file) {
          data.append(`square_img[${index}]`, item.largeDesktopImage.file);
        }
        if (item.largeMobileImage?.file) {
          data.append(`mob_square_img[${index}]`, item.largeMobileImage.file);
        }
      });
      data.append(
        'dashboard_data',
        JSON.stringify(setLargeBillboardData(values))
      );
    } else if (values?.dashboardImageOption === 2) {
      _forEach(values?.fourSmallRectangles, (item: any, index: any) => {
        if (item.smallDesktopImage?.file) {
          data.append(`square_img[${index}]`, item.smallDesktopImage.file);
        }
        if (item.smallMobileImage?.file) {
          data.append(`mob_square_img[${index}]`, item.smallMobileImage.file);
        }
      });
      data.append(
        'dashboard_data',
        JSON.stringify(setFourSmallRectanglesData(values))
      );
    } else {
      _forEach(
        [...values?.largeBillboard, ...values?.fourSmallRectangles],
        (item: any, index: any) => {
          if (item?.largeDesktopImage?.file) {
            data.append(`square_img[${index}]`, item.largeDesktopImage.file);
          }
          if (item?.largeMobileImage?.file) {
            data.append(`mob_square_img[${index}]`, item.largeMobileImage.file);
          }
          if (item?.smallDesktopImage?.file) {
            data.append(`square_img[${index}]`, item.smallDesktopImage.file);
          }
          if (item?.smallMobileImage?.file) {
            data.append(`mob_square_img[${index}]`, item.smallMobileImage.file);
          }
        }
      );
      data.append(
        'dashboard_data',
        JSON.stringify([
          ...setLargeBillboardData(values),
          ...setFourSmallRectanglesData(values),
        ])
      );
    }

    const response: any = await AddUpdateDashboardSettings(
      addUpdateQuery,
      data,
      customDashboardData
    );

    if (response?.success === 1) {
      setDefaultValue(user.org_id, false, values?.language?.alias);
      successToast(response?.message);
    } else {
      serverErrorToast(response);
    }
    setButtonLoading(false);
  };

  const setLargeBillboardData = (values: any) => {
    return _map(values?.largeBillboard, (item: any) => ({
      id: customDashboardData ? item?.id || UNDEFINED : UNDEFINED,
      square_img: item?.largeDesktopImage?.name || UNDEFINED,
      mob_square_img: item?.largeMobileImage?.name || UNDEFINED,
      square_img_link_isin: item?.imageLinkType,
      square_img_link:
        item?.imageLinkType === 0
          ? item?.externalLink
          : `${item?.internalLink?.plugin},${item?.internalLink?.controller},${item?.internalLink?.action}`,
      square_img_link_id:
        item?.imageLinkType === 1 ? item?.internalLink?.id : EMPTY_STRING,
      image_order: item?.imageOrder || UNDEFINED,
      displaybasedon: item?.displayBasedOn,
      from_date: getDateFormat(item?.fromDate, DATE_FORMATE.YYYY_MM_DD),
      to_date: getDateFormat(item?.toDate, DATE_FORMATE.YYYY_MM_DD),
      dimg_eligibility: item?.eligibility?.id,
      dimg_visibility: item?.visibility?.id,
      dimg_visibility_ids:
        item?.visibility?.id === 1
          ? _map(item?.departments, (list) => `${list.id}`)
          : item?.visibility?.id === 2
          ? _map(item?.locations, (list) => `${list.id}`)
          : UNDEFINED,
      dimg_healthplan: item?.healthPlan,
      dimg_healthplanname:
        item?.healthPlan === 1
          ? _map(item?.selectHealthPlans, (list) => list.name)
          : [],
      imglug_id: values?.language?.id,
      imgopt_id: 1,
    }));
  };

  const setFourSmallRectanglesData = (values: any) => {
    return _map(values?.fourSmallRectangles, (item: any) => ({
      id: customDashboardData ? item?.id || UNDEFINED : UNDEFINED,
      square_img: item?.smallDesktopImage?.name || UNDEFINED,
      mob_square_img: item?.smallMobileImage?.name || UNDEFINED,
      square_img_link_isin: item?.iconLinkType,
      square_img_link:
        item?.iconLinkType === 0
          ? item?.externalLink
          : `${item?.internalLink?.plugin},${item?.internalLink?.controller},${item?.internalLink?.action}`,
      square_img_link_id:
        item?.iconLinkType === 1 ? item?.internalLink?.id : EMPTY_STRING,
      displaybasedon: item?.displayBasedOn,
      from_date: getDateFormat(item?.fromDate, DATE_FORMATE.YYYY_MM_DD),
      to_date: getDateFormat(item?.toDate, DATE_FORMATE.YYYY_MM_DD),
      square_img_activity: item?.square_img_activity?.id || UNDEFINED,
      imglug_id: values?.language?.id,
      imgopt_id: 2,
    }));
  };

  const addNewLargeBillBoard = () => {
    const addNew = {
      largeDesktopImage: NULL,
      largeMobileImage: NULL,
      imageLinkType: organizationCheckList?.dashboard?.linkType[0]?.value,
      externalLink: EMPTY_STRING,
      internalLink: NULL,
      imageOrder: _size(formik?.values?.largeBillboard) + 1,
      displayBasedOn:
        organizationCheckList?.dashboard?.displayBasedOn[0]?.value,
      fromDate: NULL,
      toDate: NULL,
      eligibility: eligibilityList[0],
      visibility: visibilityList[0],
      departments: EMPTY_ARRAY,
      locations: EMPTY_ARRAY,
      healthPlan: organizationCheckList?.dashboard?.healthPlan[1]?.value,
      selectHealthPlans: EMPTY_ARRAY,
    };
    formik.setFieldValue('largeBillboard', [
      ...formik?.values?.largeBillboard,
      addNew,
    ]);
  };

  const addNewSmallRectangles = () => {
    const addNew = {
      smallDesktopImage: NULL,
      smallMobileImage: NULL,
      cardBackgroundColor:
        organizationCheckList?.dashboard?.cardBackgroundColor[0]?.value,
      enterIconText: EMPTY_STRING,
      chooseIconColor: '#209985',
      chooseBackgroundColor: '#209985',
      chooseIconTextColor: '#f5f5f5',
      iconLinkType: organizationCheckList?.dashboard?.linkType[0]?.value,
      externalLink: EMPTY_STRING,
      internalLink: NULL,
      displayBasedOn:
        organizationCheckList?.dashboard?.displayBasedOn[0]?.value,
      fromDate: NULL,
      toDate: NULL,
      square_img_activity: NULL,
    };
    formik.setFieldValue('fourSmallRectangles', [
      ...formik?.values?.fourSmallRectangles,
      addNew,
    ]);
  };

  const removeLargeBillBoard = async (index: number, id: string | number) => {
    let data = formik?.values?.largeBillboard;
    const filterData = _filter(data, (list, key: number) => key !== index);

    formik.setFieldValue(
      'largeBillboard',
      _isEmpty(filterData) ? largeBillboardList : filterData
    );
    if (id) {
      setButtonLoading(true);
      const response: any = await deleteDashboardSettings(deleteQuery, {
        id,
        reference_id: editId || UNDEFINED,
      });
      if (response?.success === 1) {
        successToast(response?.message);
      } else {
        serverErrorToast(response);
      }
      setButtonLoading(false);
    }
  };

  const removeSmallRectangles = async (index: number, id: string | number) => {
    let data = formik?.values?.fourSmallRectangles;
    const filterData = _filter(data, (list, key: number) => key !== index);

    formik.setFieldValue(
      'fourSmallRectangles',
      _size(filterData) > 4
        ? filterData
        : [
            ...filterData,
            ..._times(4 - _size(filterData), () => fourSmallRectanglesList[0]),
          ]
    );
    if (id) {
      setButtonLoading(true);
      const response: any = await deleteDashboardSettings(deleteQuery, {
        id,
        reference_id: editId || UNDEFINED,
      });
      if (response?.success === 1) {
        successToast(response?.message);
      } else {
        serverErrorToast(response);
      }
      setButtonLoading(false);
    }
  };

  useEffect(() => {
    if (_size(languageList) > 0) {
      formik.setFieldValue('language', languageList[0]);
    }
  }, [languageList]);

  const getLanguageList = () => {
    setLanguageLoading(true);
    getListQuery('/company/languages/list', { company_id: user?.org_id })
      .then((response) => {
        const { success, data } = response?.data;
        if (success === 1) {
          const languages = _orderBy(data?.[0]?.languages, ['id'], ['asc']);
          dispatch(setLanguageList(languages));
        } else {
          serverErrorToast(response?.data);
        }
      })
      .catch((error) => {
        serverErrorToast(error);
      })
      .finally(() => setLanguageLoading(false));
  };

  useEffect(() => {
    if (user.org_id) {
      _isEmpty(languageList) && getLanguageList();
      setDefaultValue(user.org_id, true);
    }
  }, []);

  const clearValidation = () => {
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
  };

  const setDefaultValue = async (
    orgId: number,
    loading?: boolean,
    language?: any
  ) => {
    if (loading) {
      setLoading(true);
    } else {
      setButtonLoading(true);
      clearValidation();
      setActiveTabLargeBillboard(0);
      setActiveTabSmallBillboard(0);
      setAddNewImagesTab([{ label: 'Image 1' }]);
      setSmallRectanglesTab(FOUR_SMALL_RECTANGLES_TABS);
      formik.setFieldValue('largeBillboard', largeBillboardList);
      formik.setFieldValue('fourSmallRectangles', fourSmallRectanglesList);
    }
    const res = await getDashboardSettings(getListQuery, {
      org_id: orgId,
      lang_id: language || 'eng',
      reference_id: editId || UNDEFINED,
    });
    if (res?.success === 1) {
      const dashboardData: any = _groupBy(res?.data?.data, 'imgopt_id');

      setCustomDashboardData(_size(res?.data?.data) !== 0 ? true : false);

      if (!_isEmpty(dashboardData)) {
        formik.setFieldValue(
          'language',
          _get(res?.data?.data, `[0].language`, {
            id: 1,
            title: 'English',
          })
        );
      }

      formik.setFieldValue(
        'eligibility',
        _find(
          eligibilityList,
          (list: any) => list.id === res?.data?.company_settings?.eligibility
        ) || eligibilityList[0]
      );

      formik.setFieldValue(
        'dashboardImageOption',
        _find(
          organizationCheckList?.dashboard?.imageOption,
          (list: any) => list.value === res?.data?.company_settings?.img_option
        )?.value || NULL
      );
      formik.setFieldValue(
        'sliderLimit',
        res?.data?.company_settings?.slider_limit || EMPTY_STRING
      );
      if (dashboardData.hasOwnProperty('1')) {
        setAddNewImagesTab(
          _map(dashboardData[1], (list, index) => ({
            label: `Image ${index + 1}`,
          }))
        );
        formik.setFieldValue(
          'largeBillboard',
          _map(dashboardData[1], (item) => {
            const healthPlans: any = _map(item?.dimg_healthplanname, (list) => {
              return { id: list, name: list };
            });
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
                (list: any) => list.value === item?.square_img_link_isin
              )?.value,
              externalLink:
                item?.square_img_link_isin === 0
                  ? item?.square_img_link
                  : EMPTY_STRING,
              internalLink:
                item?.square_img_link_isin === 1 ? item?.internal_link : NULL,
              imageOrder: item?.image_order || EMPTY_STRING,
              displayBasedOn: _find(
                organizationCheckList?.dashboard?.displayBasedOn,
                (list: any) => list.value === item?.displaybasedon
              )?.value,
              fromDate: setDatePicker(item?.from_date),
              toDate: setDatePicker(item?.to_date),
              eligibility: _find(
                eligibilityList,
                (list: any) => list.id === item?.dimg_eligibility
              ),
              visibility: _find(
                visibilityList,
                (list: any) => list.id === item?.dimg_visibility
              ),
              departments: item?.department || EMPTY_ARRAY,
              locations: item?.location || EMPTY_ARRAY,
              healthPlan: _find(
                organizationCheckList?.dashboard?.healthPlan,
                (list: any) => list.value === item?.dimg_healthplan
              )?.value,
              selectHealthPlans: healthPlans || EMPTY_ARRAY,
              imglug_id: item?.imglug_id,
              imgopt_id: 1,
            };
          })
        );
      }
      if (dashboardData.hasOwnProperty('2')) {
        if (_size(dashboardData[2]) > 4) {
          setSmallRectanglesTab(
            _map(dashboardData[2], (image, index) => {
              return { label: `Image ${index + 1}` };
            })
          );
        } else {
          const newSmallList = [
            ...dashboardData[2],
            ..._times(4 - _size(dashboardData[2]), () => ({
              label: `Image ${_size(dashboardData[2]) + 1}`,
            })),
          ];
          setSmallRectanglesTab(
            _map(newSmallList, (image, index) => {
              return { label: `Image ${index + 1}` };
            })
          );
        }

        const addNewfourSmallRectangles =
          _size(dashboardData[2]) < 4
            ? _times(
                4 - _size(dashboardData[2]),
                () => fourSmallRectanglesList[0]
              )
            : EMPTY_ARRAY;

        const fourSmallRectangles: any = _map(dashboardData[2], (item) => {
          let cardBackgroundColor =
            item?.square_img_back_color === '066CFF' ? 0 : 1;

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
            iconLinkType: _find(
              organizationCheckList?.dashboard?.linkType,
              (list: any) => list.value === item?.square_img_link_isin
            )?.value,
            externalLink:
              item?.square_img_link_isin === 0
                ? item?.square_img_link
                : EMPTY_STRING,
            internalLink:
              item?.square_img_link_isin === 1 ? item?.internal_link : NULL,
            cardBackgroundColor: _find(
              organizationCheckList?.dashboard?.cardBackgroundColor,
              (list: any) => list.value === cardBackgroundColor
            )?.value,
            enterIconText: item?.square_img_text,
            chooseIconTextColor: item?.square_img_text_color
              ? `#${item?.square_img_text_color}`
              : '#f5f5f5',
            chooseIconColor: item?.square_img_icon_color
              ? `#${item?.square_img_icon_color}`
              : '#209985',
            chooseBackgroundColor: item?.square_img_back_color
              ? `#${item?.square_img_back_color}`
              : '#209985',
            displayBasedOn: _find(
              organizationCheckList?.dashboard?.displayBasedOn,
              (list: any) => list.value === item?.displaybasedon
            )?.value,
            fromDate: setDatePicker(item?.from_date),
            toDate: setDatePicker(item?.to_date),
            imglug_id: item?.imglug_id,
            imgopt_id: 2,
            square_img_activity: item?.img_activity || NULL,
          };
        });

        formik.setFieldValue('fourSmallRectangles', [
          ...fourSmallRectangles,
          ...addNewfourSmallRectangles,
        ]);
      }
    } else {
      serverErrorToast(res);
    }
    if (loading) {
      setLoading(false);
    } else {
      setButtonLoading(false);
    }
  };

  return (
    <PageContainer
      moduleTitle='Themes'
      pageTitle={'Dashboard Billboard Settings'}
      loading={loading}
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        noValidate
        direction={'column'}
        gap={{ xs: 2, md: 3 }}
      >
        <FocusError formik={formik} />
        <Grid container spacing={2}>
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md:
                formik?.values?.dashboardImageOption === 1 ||
                formik?.values?.dashboardImageOption === 3
                  ? 4
                  : 6,
            }}
          >
            <SelectBox
              list={languageList}
              formik={formik}
              name={`language`}
              loading={languageLoading}
              value={formik?.values?.language}
              onChange={(data: any) => {
                if (data?.alias) {
                  setDefaultValue(user.org_id, false, data?.alias);
                }
              }}
              label='Language'
              optionKey='title'
              disableClearable
              required
              mb={'0'}
            />
          </Grid>
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md:
                formik?.values?.dashboardImageOption === 1 ||
                formik?.values?.dashboardImageOption === 3
                  ? 4
                  : 6,
            }}
          >
            <SelectBox
              list={eligibilityList}
              formik={formik}
              name={`eligibility`}
              value={formik?.values?.eligibility}
              label='Eligibility'
              optionKey='name'
              disableClearable
              required
              mb={'0'}
            />
          </Grid>
          {(formik?.values?.dashboardImageOption === 1 ||
            formik?.values?.dashboardImageOption === 3) && (
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='number'
                name={`sliderLimit`}
                value={formik?.values?.sliderLimit}
                label='Billboard Rotation Timer(in seconds)'
              />
            </Grid>
          )}
        </Grid>
        <RadioButton
          formik={formik}
          list={organizationCheckList?.dashboard?.imageOption}
          label={'Dashboard Image Option'}
          name={'dashboardImageOption'}
          size={'small'}
        />

        {(formik?.values?.dashboardImageOption == 1 ||
          formik?.values?.dashboardImageOption == 3) && (
          <LargeBillboard
            formik={formik}
            activeTab={activeTabLargeBillboard}
            setActiveTab={setActiveTabLargeBillboard}
            addNewImagesTab={addNewImagesTab}
            setAddNewImagesTab={setAddNewImagesTab}
            addNewLargeBillBoard={addNewLargeBillBoard}
            removeLargeBillBoard={removeLargeBillBoard}
          />
        )}
        {formik?.values?.dashboardImageOption == 3 && (
          <Divider
            sx={{
              borderColor: 'var(--input-border-color)',
              margin: '2rem 0',
            }}
          />
        )}

        {(formik?.values?.dashboardImageOption == 2 ||
          formik?.values?.dashboardImageOption == 3) && (
          <FourSmallRectangles
            formik={formik}
            activeTab={activeTabSmallBillboard}
            setActiveTab={setActiveTabSmallBillboard}
            smallRectanglesTab={smallRectanglesTab}
            setSmallRectanglesTab={setSmallRectanglesTab}
            addNewSmallRectangles={addNewSmallRectangles}
            removeSmallRectangles={removeSmallRectangles}
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={buttonLoading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
            mr={10}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => router.push(ORG_ROUTE.DASHBOARD)}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

const DashboardImageSettingsRoleCondition = () => {
  const { userRole } = useAuth();
  const { id } = useParams<any>();
  const paramsId = _size(id) > 0 ? parseInt(id?.[0]) : NULL;

  return paramsId || userRole === ROLE.ORGANIZATION_ADMIN ? (
    <DashboardImageSettings editId={paramsId} />
  ) : (
    <PageContainer moduleTitle='Theme' pageTitle={'Assigned User'}>
      <ChampionAssignedTab route={ORG_ROUTE.DASHBOARD_IMAGE_SETTINGS} />
    </PageContainer>
  );
};

export default WithRole(
  DashboardImageSettingsRoleCondition,
  modulesAccess.theme.dashboardImageSettings
);
