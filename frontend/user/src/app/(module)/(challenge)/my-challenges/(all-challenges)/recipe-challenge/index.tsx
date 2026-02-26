'use client';

import CardStyled from '@/components/Card';
import Tabs from '@/components/Tabs';
import React, { Fragment, useEffect, useState } from 'react';
import ChallengesHeader from '../../components/ChallengesHeader';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import _map from 'lodash/map';
import RecipeChallengeDetails from './tabs/recipeChallengeDetails';
import RecipeChallengeForm from './tabs/recipeChallengeForm';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import { isInvalidNumber } from '@common/helpers/defaults';

const R_RecipeChallenge = ({ data, params, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const tabsParams = useSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const page = tabsParams.get('page') || '1'; // Ensure default page value
  const limit: any = tabsParams.get('limit');
  const [importRequestList, setImportRequestList] =
    useState<any[]>(EMPTY_ARRAY);
  const serverErrorToast = useServerToast();
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const currentPage = parseInt(page, 10);
  const [formValuesList, setFormValuesList] = useState([]);
  const { user } = useAuth();
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    total: 0,
    limit: LIMIT,
  });
  const [sortingData, setSortingData] = useState({
    order: 'DESC',
    order_by: 'id',
  });
  const [loading, setLoading] = useState(false);
  const Racipe_Challenges_Tabs = ['Submit Recipe', 'Submitted Recipes'];

  const handleTabChange: any = (value: number) => {
    setActiveTab(value);
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}/?tab=${value}`
    );
  };

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (
        !isInvalidNumber(tab) &&
        tab >= 0 &&
        tab < Racipe_Challenges_Tabs.length
      ) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  const transformedTabs = _map(Racipe_Challenges_Tabs, (label: any) => ({
    label,
    icon: undefined,
  }));

  const setFilters = (data: any) => {
    refreshTableData(1, data || UNDEFINED, sortingData, currentLimit);
  };

  const resetFilters = () => {
    refreshTableData(1, UNDEFINED, NULL, currentLimit);
    if (filtersFlag) {
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  const refreshTableData = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      user_id: user?.id,
      org_id: user?.org_id,
      page: newPage || 1,
      // ...sorting,
      ...filters,
      limit: limit || LIMIT,
      schedule_id: data?.sc?.id,
    };

    try {
      const response: any = await getListQuery(
        'challenge/recipe/paginate',
        paginateData
      );
      if (response?.data?.success === 1) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setPaginate({
          page,
          pages,
          total,
          limit,
        });
        setLoading(false);
        setImportRequestList(list);
        setSortingData(sorting);
        return;
      }
      setLoading(false);

      setImportRequestList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: tabsParams.get('search') || UNDEFINED,
      status: tabsParams.get('status') || UNDEFINED,
      activity_date: tabsParams.get('added_date') || UNDEFINED,
    };
    const isEmpty = Object.values(filters).every(
      (value) => value === UNDEFINED
    );
    if (!isEmpty) {
      setFiltersFlag(true);
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    refreshTableData(
      currentPage,
      setDefaultFilters(),
      sortingData,
      currentLimit
    );
  }, [currentPage, currentLimit, filtersFlag]); // Added dependencies

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return (
          <RecipeChallengeDetails
            listData={data}
            refreshTableData={refreshTableData}
            pageList={importRequestList}
            paginate={paginate}
            filtersData={filtersData}
            filtersFlag={filtersFlag}
            resetFilters={resetFilters}
            setFilters={setFilters}
            sortingData={sortingData}
            listLoading={loading}
          />
        );
      default:
        return (
          <RecipeChallengeForm
            chData={data}
            refreshList={() => {
              refreshList;
              refreshTableData(
                currentPage,
                filtersData,
                sortingData,
                currentLimit
              );
            }}
          />
        );
    }
  };

  return (
    <div>
      <ChallengesHeader data={data} />
      <CardStyled usedFor={'challenge'} responseData={data}>
        <Fragment>
          <Tabs
            list={transformedTabs}
            activeTab={activeTab}
            alignItems='flex-start'
            fullBorderBottom='1px solid var(--input-border-color)'
            orientation='horizontal'
            Justifycontent='center'
            handleTabChange={handleTabChange}
            borderBottom='3px solid var(--primary-button-background-color)'
            minheight={0}
            mt='0'
          />
          {tabPanel()}
        </Fragment>
      </CardStyled>
    </div>
  );
};

export default R_RecipeChallenge;
