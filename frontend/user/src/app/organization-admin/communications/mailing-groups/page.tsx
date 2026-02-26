'use client';

import PageContainer from '@/components/Container/pageContainer';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import WithRole from '@/utils/withRole';
import Grid from '@mui/material/Grid';
import React from 'react';
import { modulesAccess } from '@/utils/allowRoles';

const Communication = () => {
  return (
    <PageContainer
      moduleTitle='Communication'
      pageTitle=''
      plugin='Communication'
    >
      <Grid size={{ xs: 12 }} textAlign={'center'} mt={2}>
        <NoDataFoundSvg line1='No Data' line2='Found' />
      </Grid>
    </PageContainer>
  );
};

export default WithRole(Communication, modulesAccess.communication);
