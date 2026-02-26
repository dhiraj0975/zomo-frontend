import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import React, { Fragment, useState } from 'react';
import _find from 'lodash/find';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import { organizationCheckList } from '@common/mocks/organizations';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { getCampaignsList } from '@/redux/actions/oragnizationActions/incentive';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';

const PointsLeaderboard = ({ formik }: any) => {
  const { t } = useTranslation();
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [campaignList, setCampaignList] = useState<any>([]);
  const [campaignLoading, setCampaignLoading] = useState(false);
  const serverErrorToast = useServerToast();

  const getCampaignList = async () => {
    setCampaignLoading(true);
    const res = await getCampaignsList(getListQuery, {
      company_id: user?.org_id,
      pointsleaderboardpopup: 1,
    });
    if (res?.success === 1) {
      setCampaignList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setCampaignLoading(false);
  };

  return (
    <Fragment>
      <CheckBoxGroup
        list={formik?.values?.pointLeaderboardOptions}
        onClick={(newList: any) =>
          formik.setFieldValue('pointLeaderboardOptions', newList)
        }
      />
      {formik?.values?.pointLeaderboardOptions?.[0]?.isCheck === 1 && (
        <Fragment>
          <SelectBox
            list={campaignList}
            loading={campaignLoading}
            formik={formik}
            name={`campaign_id`}
            value={formik?.values?.campaign_id}
            onDropdownOpen={getCampaignList}
            label='Select Campaign'
            optionKey='campaign_name'
            mb={'0'}
          />
          <Input
            formik={formik}
            type='number'
            name='pointsleaderboardmin'
            label={t('Pointsleaderboardmin', 'Points To Display This Widget')}
          />
          <RadioButton
            formik={formik}
            name='dashboard_point_leaboard'
            label='Dashboard Point Leaderboard'
            list={organizationCheckList?.dashboardPointLeaboardRadio}
            size={'small'}
            value={formik?.values?.dashboard_point_leaboard?.value}
            isObject={true}
          />
        </Fragment>
      )}
    </Fragment>
  );
};

export default PointsLeaderboard;
