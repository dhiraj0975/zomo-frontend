'use client';

import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Button from '@/components/Button';
import { useParams, useRouter } from 'next/navigation';
import CardStyled from '@/components/Card';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import Recipients from './components/Recipients';
import TemplateDetails from './components/TemplateDetails';
import _map from 'lodash/map';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import SelectBox from '@/components/SelectBox';
import _size from 'lodash/size';
import _find from 'lodash/find';
import DateTimePicker from '@/components/DatePicker/DateTimePicker';
import FromMail from './components/FromMail';
import {
  addUpdateCommunicationSchedule,
  getDefTemplateItems,
  getDefTemplateSubItems,
  getOneCampaign,
} from '@/redux/actions/oragnizationActions/communication';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import moment from 'moment';
import useAuth from '@/contexts/useAuth';
import _filter from 'lodash/filter';
import { getDateFormat } from '@common/helpers/date';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTimeZonesList } from '@/redux/slices/commonSlice';

const CampaignSchedule = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communications'],
    },
  });
  const router = useRouter();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const hash = _size(id) > 1 ? id[1] : null;
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [personlizeEmails, setPersonlizeEmails] = useState([]);
  const [itemsData, setItemsData] = useState<any>([]);
  const [subItemsData, setSubItemsData] = useState<any>([]);
  const [dynamicTags, setDynamicTags] = useState<any>([]);
  const [dynamicDataLoading, setDynamicDataLoading] = useState(false);
  const [subItemLoading, setSubItemsLoading] = useState(false);
  const dispatch = useDispatch();
  const { isLoading, timeZonesList } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const validationschema = Yup.object().shape({
    from_email_id: Yup.string().required('Email is required'),
    subject: Yup.string().required('Subject is required'),
    template_content: Yup.string().required('Template content is required'),
    attachment: Yup.array().nullable().max(3, "Can't upload more than 3 files"),
    testemail: Yup.string()
      .email('Invalid email address')
      .required('Test Email is required'),
    schedule_datetime: Yup.date().required('Date & Time is required'),
    timezone: Yup.object().required('Timezone is required'),
  });

  const handleSubmit = async (values: any) => {
    if (_size(itemsData) > 0 && !values?.template_item_id?.id) {
      if (values?.template_type === 5) {
        errorToast('Please select a quiz');
      } else if (values?.template_type === 6) {
        errorToast('Please select an event');
      } else if (values?.template_type === 4) {
        errorToast('Please select a campaign');
      } else {
        errorToast('Please select a challenge');
      }
      return;
    }
    if (
      values?.template_type === 4 &&
      _size(values?.template_item_sub_id) === 0
    ) {
      errorToast('Please select a reward');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    if (editId && hash) {
      formData.append('id', JSON.stringify(editId));
      formData.append('hash', hash);
    }
    _map(values.attachment, (file: any) => {
      if (typeof file !== 'string') {
        formData.append('attachaments', file);
      }
    });
    if (values?.template_type) {
      formData.append('template_type', values?.template_type);
    }
    if (values?.schedule_datetime) {
      formData.append(
        'schedule_datetime',
        getDateFormat(values.schedule_datetime, 'YYYY-MM-DD HH:mm:ss')
      );
    }
    formData.append('org_id', user?.org_id);
    formData.append('use_def_tem_id', values?.use_def_tem_id);
    formData.append('from_email_id', values?.from_email_id);
    formData.append('subject', values?.subject);
    formData.append('template_content', values?.template_content);
    if (values?.template_item_id?.id) {
      formData.append('template_item_id', values?.template_item_id?.id);
    }
    formData.append(
      'template_item_sub_id',
      _map(values?.template_item_sub_id, (item) => item?.id).join(',')
    );
    formData.append('testemail', values?.testemail);
    formData.append('sendtestmailstatus', values?.sendtestmailstatus);
    formData.append('timezone', values?.timezone?.timezone_name);
    formData.append('actionType', values?.actionType);

    const res = await addUpdateCommunicationSchedule(addUpdateQuery, formData);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.CAMPAIGN);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      from_email_id: NULL,
      subject: EMPTY_STRING,
      template_content: EMPTY_STRING,
      attachment: EMPTY_ARRAY,
      testemail: EMPTY_STRING,
      schedule_datetime: NULL,
      timezone: NULL,
      sendtestmailstatus: 0,
      actionType: 1,
      template_type: NULL,
      use_def_tem_id: NULL,
      template_item_id: NULL,
      template_item_sub_id: EMPTY_ARRAY,
      details_type: NULL,
    },
    validationSchema: validationschema,
    onSubmit: handleSubmit,
  });

  const setDefaultValues = async (editId: number, hash: string) => {
    setLoading(true);
    const res = await getOneCampaign(getOneQuery, { id: editId, hash: hash });

    if (res?.success === 1) {
      const campaignData = res?.data?.campaignRequests;
      if (
        campaignData.use_def_tem_id &&
        campaignData.template_type &&
        (campaignData.template_type === 3 ||
          campaignData.template_type === 4 ||
          campaignData.template_type === 5 ||
          campaignData.template_type === 6 ||
          campaignData.template_type === 7)
      ) {
        getDynamicTags(
          {
            id: campaignData.use_def_tem_id,
            template_type: campaignData.template_type,
            org_id: user.org_id,
          },
          campaignData.template_item_id
        );
      }
      if (campaignData.template_item_id) {
        getDynamicTags(
          {
            item_id: campaignData.template_item_id,
            template_type: campaignData.template_type,
          },
          campaignData.template_item_sub_id,
          'subItem'
        );
      }
      formik.setFieldValue('from_email_id', campaignData.from_email_id);
      formik.setFieldValue('subject', campaignData.subject);
      formik.setFieldValue('template_content', campaignData.template_content);
      formik.setFieldValue('template_type', campaignData.template_type);
      formik.setFieldValue('use_def_tem_id', campaignData.use_def_tem_id);
      formik.setFieldValue('details_type', campaignData.details_type);
      formik.setFieldValue(
        'attachment',
        campaignData.attachment
          ? JSON.parse(campaignData.attachment)
          : EMPTY_ARRAY
      );
      formik.setFieldValue('testemail', campaignData.testemail);
      formik.setFieldValue(
        'schedule_datetime',
        campaignData.schedule_datetime
          ? moment.tz(campaignData.schedule_datetime, campaignData.timezone)
          : NULL
      );
      formik.setFieldValue(
        'timezone',
        campaignData.timezone && typeof campaignData.timezone !== 'string'
          ? campaignData.timezone
          : NULL
      );
      formik.setFieldValue(
        'sendtestmailstatus',
        campaignData.sendtestmailstatus
      );
      setPersonlizeEmails(JSON.parse(campaignData.sheet_header));
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getDynamicTags = async (payload: any, itemId?: any, type?: string) => {
    if (type === 'subItem') {
      setSubItemsLoading(true);
      const res = await getDefTemplateSubItems(getListQuery, payload);
      if (res?.success === 1) {
        if (res?.data?.datas) {
          setSubItemsData(res?.data?.datas);
          if (itemId) {
            formik.setFieldValue(
              'template_item_sub_id',
              _filter(res?.data?.datas, (item) =>
                itemId?.split(',')?.includes(item.id.toString())
              ) || EMPTY_ARRAY
            );
          }
        }
      } else {
        serverErrorToast(res);
      }
      setSubItemsLoading(false);
    } else {
      setDynamicDataLoading(true);

      const res = await getDefTemplateItems(getListQuery, payload);
      if (res?.success === 1) {
        if (res?.data?.datas) {
          setItemsData(res?.data?.datas);
          if (itemId) {
            formik.setFieldValue(
              'template_item_id',
              _find(res?.data?.datas, { id: itemId }) || NULL
            );
          }
        }
        if (res?.data?.tags) {
          setDynamicTags(res?.data?.tags);
        }
      } else {
        serverErrorToast(res);
      }
      setDynamicDataLoading(false);
    }
  };

  useEffect(() => {
    if (editId && hash) {
      setDefaultValues(editId, hash);
    }
  }, [editId, hash]);

  return (
    <Fragment>
      <Stack component={'form'} onSubmit={formik.handleSubmit}>
        <Recipients tableCol={personlizeEmails} formik={formik} />
        <FromMail formik={formik} />
        <TemplateDetails
          formik={formik}
          personlizeEmails={personlizeEmails}
          getDynamicTags={getDynamicTags}
          dynamicDataLoading={dynamicDataLoading}
          subItemLoading={subItemLoading}
          dynamicData={{
            itemsData: itemsData,
            subItemsData: subItemsData,
            dynamicTags: dynamicTags,
          }}
        />

        {/* PREFERENCE */}
        <CardStyled mb={20}>
          <Typography variant='body2' fontWeight={500} mb={3}>
            {t('Preference')}
          </Typography>
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <DateTimePicker
              formik={formik}
              value={formik.values.schedule_datetime}
              name='schedule_datetime'
              timezone={formik.values.timezone?.['timezone_name']}
              label='Date & Time'
              required
              disablePast
            />
            <SelectBox
              list={timeZonesList}
              loading={isLoading}
              onDropdownOpen={() => {
                dispatch(setTimeZonesList(getListQuery));
              }}
              formik={formik}
              name={`timezone`}
              value={formik.values.timezone}
              label='Timezone'
              optionKey='timezone_value'
              mb={'0'}
              required
            />
          </Stack>
        </CardStyled>

        {/* BUTTONS */}
        <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'} pb={'24px'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading && formik.values.actionType === 1}
            formik={formik}
            effect='progress'
            text={'Save as Draft'}
            onClick={() => {
              formik.setFieldValue('actionType', 1);
            }}
            width={125}
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading && formik.values.actionType === 2}
            formik={formik}
            effect='progress'
            text={'Schedule Campaign'}
            onClick={() => {
              formik.setFieldValue('actionType', 2);
            }}
            width={172}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.CAMPAIGN);
            }}
          />
        </Stack>
      </Stack>
    </Fragment>
  );
};

export default WithRole(CampaignSchedule, modulesAccess.communication);
