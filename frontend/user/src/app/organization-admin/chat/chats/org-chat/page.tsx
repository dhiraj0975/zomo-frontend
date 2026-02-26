'use client';

import React, { useEffect, useState } from 'react';
import PageContainer from '@/components/Container/pageContainer';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import useAuth from '@/contexts/useAuth';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { fetchOrganizationChat } from '@/redux/actions/oragnizationActions/chat';
import { setOrganizationChat } from '@/redux/slices/organizationSlices/chatSlice';
import { EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import _isEmpty from 'lodash/isEmpty';
import ChatModule from '@/components/Chat/OrgChatMOdule';
import { useApiQueries } from '@/api';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const OrgChat = () => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const dispatch = useDispatch();
  const { organizationChat } = useSelector((state: RootState) => state.chat);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    if (_isEmpty(organizationChat)) {
      refresh();
    }
  }, []);

  const refresh = async (page?: number, loadMore?: boolean) => {
    if (loadMore) {
      setLoadMoreLoading(true);
    } else {
      setLoading(true);
    }
    const payload = {
      page: page || 1,
      org_id: user.org_id,
      limit: LIMIT,
    };
    const res = await fetchOrganizationChat(getListQuery, payload);
    if (res?.success === 1) {
      const prevData = organizationChat?.list || [];
      const newData = res?.data?.list || [];
      dispatch(
        setOrganizationChat({ ...res?.data, list: [...newData, ...prevData] })
      );
    } else {
      dispatch(setOrganizationChat(EMPTY_ARRAY));
      serverErrorToast(res);
    }
    setLoadMoreLoading(false);
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle=''
      pageTitle='Chat With All Users Of Organization'
      plugin='Chat'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(ORG_ROUTE.CHAT);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <ChatModule
        messages={organizationChat}
        type='organization'
        org_id={user.org_id}
        loading={loading}
        refresh={refresh}
        loadMoreLoading={loadMoreLoading}
      />
    </PageContainer>
  );
};

export default WithRole(OrgChat, modulesAccess.chat.chat);
