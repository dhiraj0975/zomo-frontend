'use client';

import React, { Fragment, useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import PageContainer from '@/components/Container/pageContainer';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import TabContainer from './components/TabContainer';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const IncentiveLayout = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Incentive'],
    },
  });
  const { mapping_id } = useParams();
  const pathname = usePathname().split('/');
  const [pageTitle, setPageTitle] = useState('');

  useEffect(() => {
    if (pathname.includes('custom-points-list')) {
      setPageTitle('Custom Points List');
    } else if (pathname.includes('upload-point-census')) {
      setPageTitle('Upload Point Census');
    } else if (pathname.includes('imported-point-census')) {
      setPageTitle('Imported Point Census List');
    } else if (pathname.includes('point-slider-settings')) {
      setPageTitle('Point Slider Settings');
    } else if (pathname.includes('custom-point-sync')) {
      setPageTitle('Custom Point Sync');
    } else {
      setPageTitle('Custom Point Add');
    }
  }, [pathname]);

  return pathname.includes('custom-point-sync') || mapping_id ? (
    <Fragment>{children}</Fragment>
  ) : (
    <PageContainer
      moduleTitle='Incentive'
      pageTitle={pageTitle}
      plugin='Incentive'
    >
      <TabContainer />
      {children}
    </PageContainer>
  );
};

export default WithRole(
  IncentiveLayout,
  modulesAccess.incentive.customPointList
);
