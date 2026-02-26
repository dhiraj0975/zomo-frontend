'use client';

import React, { useEffect, useState } from 'react';
import PageContainer from '@/components/Container/pageContainer';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { useParams, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import ChatModule from '@/components/Chat/OrgChatMOdule';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { useServerToast } from '@/utils/serverError';
import { fetchEventChat } from '@/redux/actions/oragnizationActions/chat';
import { setEventChat } from '@/redux/slices/organizationSlices/chatSlice';
import { EMPTY_OBJECT, EMPTY_STRING, LIMIT } from '@common/constants/defaults';
import _isEmpty from 'lodash/isEmpty';
import _set from 'lodash/set';
import _get from 'lodash/get';
import { useApiQueries } from '@/api';

const UsersChat = () => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { id, eventId } = useParams<any>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const dispatch = useDispatch();
  const { eventChat } = useSelector((state: RootState) => state.chat);
  const serverErrorToast = useServerToast();
  const [userName, setUserName] = useState(EMPTY_STRING);

  const {
    eventUsersList: { list },
  } = useSelector((state: RootState) => state.chat);

  const setUserNameFromList = () => {
    const user = _find(list, (item: any) => item.id === parseInt(id));
    if (user) {
      setUserName(user.title);
    }
  };

  useEffect(() => {
    setUserNameFromList();
    const data = _get(eventChat, id);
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
      user_id: parseInt(id),
      event_id: parseInt(eventId),
      page: page || 1,
      limit: LIMIT,
    };
    const res = await fetchEventChat(getListQuery, payload);

    if (res?.success === 1) {
      if (res?.data) {
        const data = { ...eventChat };
        const prevChat = _get(eventChat, id)?.list || [];
        const newChat = res?.data?.list || [];
        const newData = { ...res?.data, list: [...newChat, ...prevChat] };
        _set(data, id, newData);
        dispatch(setEventChat(data));
      }
    } else {
      dispatch(setEventChat(EMPTY_OBJECT));
      serverErrorToast(res);
    }
    setLoadMoreLoading(false);
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle=''
      pageTitle={`Chat With: ${
        userName || eventChat?.[id]?.details?.full_name || EMPTY_STRING
      }`}
      plugin='Chat'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(`${ORG_ROUTE.EVENTS}/${eventId}/chat`);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <ChatModule
        messages={eventChat?.[id]}
        type='event'
        event_id={parseInt(eventId)}
        user_id={parseInt(id)}
        loading={loading}
        loadMoreLoading={loadMoreLoading}
        refresh={refresh}
      />
    </PageContainer>
  );
};

export default UsersChat;
