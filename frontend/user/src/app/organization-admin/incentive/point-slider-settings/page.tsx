'use client';

import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { FileLockIcon, FileUnLockIcon } from '@/images/icons/input';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import {
  addUpdatePointSliderSetting,
  getPointSliderSetting,
} from '@/redux/actions/oragnizationActions/incentive';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useApiQueries } from '@/api';

const PointSliderSettings = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [setting, setSetting] = useState(0);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    setDefaultValues();
  }, []);

  const handleSave = async () => {
    setAddLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user?.org_id,
      hide: setting,
    };

    const res = await addUpdatePointSliderSetting(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await getPointSliderSetting(getOneQuery, {
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setEditId(res?.data?.id || null);
      setSetting(res?.data?.hide || 0);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      {loading ? (
        <Skeleton variant='rectangular' height={60} />
      ) : (
        <Stack
          direction={'row'}
          mt={'8px'}
          gap={'14px'}
          flexWrap={'wrap'}
          alignItems={'center'}
        >
          <Typography color={'var(--placeholder-text-color)'}>
            {t('Point Slider Settings')}
          </Typography>
          <Stack
            onClick={() => setSetting(setting === 1 ? 0 : 1)}
            sx={{
              cursor: 'pointer',
            }}
          >
            {setting === 1 ? (
              <Stack direction={'row'} gap={'4px'} alignItems={'baseline'}>
                <FileLockIcon fillColor={'var(--card-text-color)'} />
                <Typography fontWeight={500} lineHeight={1}>
                  {t('Hide')}
                </Typography>
              </Stack>
            ) : (
              <Stack direction={'row'} gap={'4px'} alignItems={'baseline'}>
                <FileUnLockIcon fillColor={'var(--card-text-color)'} />
                <Typography fontWeight={500} lineHeight={1}>
                  {t('Show')}
                </Typography>
              </Stack>
            )}
          </Stack>
        </Stack>
      )}
      <Stack direction={'row'} mt={'24px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={addLoading || loading}
          effect='progress'
          onClick={handleSave}
          text='Save'
          width={119}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(ORG_ROUTE.ADD_CUSTOM_POINTS);
          }}
        />
      </Stack>
    </Fragment>
  );
};

export default PointSliderSettings;
