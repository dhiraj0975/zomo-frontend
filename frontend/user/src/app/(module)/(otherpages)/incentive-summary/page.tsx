'use client';
import React from 'react';

import _map from 'lodash/map';

import _isEmpty from 'lodash/isEmpty';
import _foreach from 'lodash/forEach';

import IncentiveSummary from '@/components/IncentiveSummary';
import useLangTranslation from '@/contexts/useLangTranslation';

const Incentive_Summary = () => {
  useLangTranslation({
    menu: ['Campaign'],
    sub_menu: {
      Campaign: ['Campaigns', 'Category'],
    },
  });

  return <IncentiveSummary />;
};

export default Incentive_Summary;
