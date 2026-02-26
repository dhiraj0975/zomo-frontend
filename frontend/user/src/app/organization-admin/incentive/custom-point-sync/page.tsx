'use client';

import PageContainer from '@/components/Container/pageContainer';
import React, { Fragment, useEffect, useState } from 'react';
import TabContainer from '../components/TabContainer';
import { EMPTY_ARRAY, LIMIT, NULL } from '@common/constants/defaults';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { setPageRoute } from '@common/helpers/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _map from 'lodash/map';
import _size from 'lodash/size';
import WithRole from '@/utils/withRole';
import Under_dev from '@/components/under_dev';
import { modulesAccess } from '@/utils/allowRoles';

const CustomPointSync = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState(EMPTY_ARRAY);
  const [userLoading, setUserLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const [paginate, setPaginate] = useState<any>({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [paginateData, setPaginateData] = useState<any>([
    {
      id: 1,
      username: 'John Doe',
      from_campaign: 'Campaign 1',
      to_campaign: 'Campaign 2',
      date: '12/12/2021',
      points: 100,
    },
    {
      id: 2,
      username: 'John Doe',
      from_campaign: 'Campaign 1',
      to_campaign: 'Campaign 2',
      date: '12/12/2021',
      points: 100,
    },
  ]);

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.CUSTOM_POINT_SYNC,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      c_companies_id: user.org_id,
      page,
      limit,
      search_str: searchStr || '',
    };
    setLoading(true);
    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    from_campaign: Yup.object().required('From Campaign is required'),
    to_campaign: Yup.object().required('To Campaign is required'),
  });

  const formik = useFormik({
    initialValues: {
      from_campaign: NULL,
      to_campaign: NULL,
    },
    validationSchema,
    onSubmit: (values) => {
      //
    },
  });

  return (
    <Fragment>
      <PageContainer
        moduleTitle='Incentive'
        pageTitle='Custom Point Sync'
        plugin='Incentive'
      >
        <TabContainer />
        <Under_dev modulename={'Custom Point Sync'} />
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(
  CustomPointSync,
  modulesAccess.incentive.customPointSync
);
