'use client';

import React, { useEffect, useState } from 'react';
import PageContainer from '@/components/Container/pageContainer';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { useParams, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import ChatModule from '@/components/Chat/OrgChatMOdule';
import useAuth from '@/contexts/useAuth';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { useServerToast } from '@/utils/serverError';
import { fetchLocationChat } from '@/redux/actions/oragnizationActions/chat';
import { setLocationChat } from '@/redux/slices/organizationSlices/chatSlice';
import { EMPTY_OBJECT, EMPTY_STRING, LIMIT } from '@common/constants/defaults';
import _isEmpty from 'lodash/isEmpty';
import _set from 'lodash/set';
import _get from 'lodash/get';
import _find from 'lodash/find';
import { useApiQueries } from '@/api';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const LocationsChat = () => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { id } = useParams<any>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    locationChat,
    locationsList: { list },
  } = useSelector((state: RootState) => state.chat);
  const serverErrorToast = useServerToast();
  const [locationName, setLocationName] = useState(EMPTY_STRING);

  const setLocationFromList = () => {
    const location = _find(list, (item: any) => item.id === parseInt(id));
    if (location) {
      setLocationName(location.title);
    }
  };

  useEffect(() => {
    setLocationFromList();
    const data = _get(locationChat, id);
    if (_isEmpty(data)) {
      refresh();
    }
  }, [id]);

  const refresh = async (page?: number, loadMore?: boolean) => {
    if (loadMore) {
      setLoadMoreLoading(true);
    } else {
      setLoading(true);
    }
    const payload = {
      org_id: user.org_id,
      loc_id: parseInt(id),
      page: page || 1,
      limit: LIMIT,
    };
    const res = await fetchLocationChat(getListQuery, payload);

    if (res?.success === 1) {
      if (res?.data) {
        const data = { ...locationChat };
        const prevChat = _get(locationChat, id)?.list || [];
        const newChat = res?.data?.list || [];
        const newData = { ...res?.data, list: [...newChat, ...prevChat] };
        _set(data, id, newData);
        dispatch(setLocationChat(data));
      }
    } else {
      dispatch(setLocationChat(EMPTY_OBJECT));
      serverErrorToast(res);
    }
    setLoadMoreLoading(false);
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle=''
      pageTitle={`Chat With All Users Of Location : ${
        locationName ||
        locationChat?.[id]?.details?.location_name ||
        EMPTY_STRING
      }`}
      plugin='Chat'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(ORG_ROUTE.LOCATIONS_CHAT);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <ChatModule
        messages={locationChat?.[id]}
        type='location'
        location_id={parseInt(id)}
        loading={loading}
        loadMoreLoading={loadMoreLoading}
        refresh={refresh}
      />
    </PageContainer>
  );
};

export default WithRole(LocationsChat, modulesAccess.chat.chat);
