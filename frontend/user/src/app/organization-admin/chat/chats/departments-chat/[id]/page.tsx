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
import { fetchDepartmentChat } from '@/redux/actions/oragnizationActions/chat';
import { setDepartmentsChat } from '@/redux/slices/organizationSlices/chatSlice';
import { EMPTY_OBJECT, EMPTY_STRING, LIMIT } from '@common/constants/defaults';
import _isEmpty from 'lodash/isEmpty';
import _set from 'lodash/set';
import _get from 'lodash/get';
import _find from 'lodash/find';
import { useApiQueries } from '@/api';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const DepartmentsChat = () => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { id } = useParams<any>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const dispatch = useDispatch();
  const {
    departmentChat,
    departmentsList: { list },
  } = useSelector((state: RootState) => state.chat);
  const serverErrorToast = useServerToast();
  const [departmentName, setDepartmentName] = useState(EMPTY_STRING);

  const setDepartmentFromList = () => {
    const department = _find(list, (item: any) => item.id === parseInt(id));
    if (department) {
      setDepartmentName(department.title);
    }
  };

  useEffect(() => {
    setDepartmentFromList();
    const data = _get(departmentChat, id);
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
      dept_id: parseInt(id),
      page: page || 1,
      limit: LIMIT,
    };
    const res = await fetchDepartmentChat(getListQuery, payload);

    if (res?.success === 1) {
      if (res?.data) {
        const data = { ...departmentChat };
        const prevChat = _get(departmentChat, id)?.list || [];
        const newChat = res?.data?.list || [];
        const newData = { ...res?.data, list: [...newChat, ...prevChat] };
        _set(data, id, newData);
        dispatch(setDepartmentsChat(data));
      }
    } else {
      dispatch(setDepartmentsChat(EMPTY_OBJECT));
      serverErrorToast(res);
    }
    setLoadMoreLoading(false);
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle=''
      pageTitle={`Chat With All Users Of Department : ${
        departmentName || departmentChat?.[id]?.details?.dept_name || ''
      }`}
      plugin='Chat'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(ORG_ROUTE.DEPARTMENTS_CHAT);
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <ChatModule
        messages={departmentChat?.[id]}
        type='department'
        department_id={parseInt(id)}
        loading={loading}
        loadMoreLoading={loadMoreLoading}
        refresh={refresh}
      />
    </PageContainer>
  );
};

export default WithRole(DepartmentsChat, modulesAccess.chat.chat);
