'use client';
import Tabs from '@/components/Tabs';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  UNDEFINED,
  LAB_API_TABS,
} from '@common/constants/defaults';
import { useState, useEffect, Fragment } from 'react';
import CardStyled from '@/components/Card';
import SubmitForm from './tabs/SubmitForm';
import SubmittedForms from './tabs/SubmittedForms';
import { useRouter, useSearchParams } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _isempty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import _sort from 'lodash/sortBy';
import _some from 'lodash/some';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import UserContainer from '@/components/Container/userContainer';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import _find from 'lodash/find';
import Typography from '@mui/material/Typography';
import InfoIcon from '@mui/icons-material/Info';
import Stack from '@mui/material/Stack';

const ActivityForm = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['ActivityForms'],
    sub_menu: {
      ActivityForms: ['SubmitForm', 'SubmittedForms', 'Activities'],
    },
  });
  const { matchedTitlesMap, dataManagerList } = NavbarMenuFilter();
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<any>('');
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [submenuDetails, setSubmenuDetails] = useState<any>([]);
  const [activeTabName, setActiveTabName] = useState<string | any>('');
  const [keyValue, setKeyValue] = useState<string | any>('');
  const [importRequestList, setImportRequestList] =
    useState<any[]>(EMPTY_ARRAY);
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1'; // Ensure default page value
  const limit: any = searchParams.get('limit');
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const currentPage = parseInt(page, 10);
  const [formValuesList, setFormValuesList] = useState([]);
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
  const [dataLoading, setDataLoading] = useState(false);
  const [paginationLoading, setPaginationLoading] = useState(false);

  const findSubmenuDetails = () => {
    if (_isempty(dataManagerList)) return;

    const foundSubmenus: { label: any; value: string; key: any; order: any }[] =
      [];

    _forEach(dataManagerList, (menuItem) => {
      if (
        Array.isArray(menuItem?.Submenus) &&
        menuItem?.Mainmenuname === 'Activity Forms'
      ) {
        _forEach(menuItem?.Submenus, (submenu: any) => {
          const submenuName = submenu?.Submenuname;
          if (LAB_API_TABS.includes(submenuName)) {
            if (submenu?.Submenuhideshow !== '1') {
              return;
            }

            foundSubmenus.push({
              label: submenu?.Submenucustomname || submenuName,
              key: `${submenuName}_${user?.org_id}`,
              value:
                submenuName === 'Submit Form'
                  ? '0'
                  : submenuName === 'Submitted Forms'
                  ? '1'
                  : '',
              order: Number(submenu?.SubmenuOrder),
            });
          }
        });
      }
    });

    setSubmenuDetails(foundSubmenus); // Update submenuDetails first
    if (foundSubmenus.length > 0) {
      setActiveTab(foundSubmenus[0]?.value);
      setActiveTabName(foundSubmenus[0]?.label);
      setKeyValue(foundSubmenus[0]?.key);
    }
  };

  useEffect(() => {
    if (!_isempty(dataManagerList)) {
      findSubmenuDetails();
    } else if (_isempty(submenuDetails)) {
      const defaultSubmenus = [
        {
          label: 'Submit Form',
          key: `Submit Form_${user?.org_id}`,
          value: '0',
        },
        {
          label: 'Submitted Forms',
          key: `Submitted Forms_${user?.org_id}`,
          value: '1',
        },
      ];
      setSubmenuDetails(defaultSubmenus);

      if (_isempty(activeTab) && defaultSubmenus.length > 0) {
        setActiveTab(defaultSubmenus[0]?.value);
        setActiveTabName(defaultSubmenus[0]?.label);
        setKeyValue(defaultSubmenus[0]?.key);
      }
    }
  }, [dataManagerList]);

  useEffect(() => {
    if (submenuDetails.length > 0 && activeTab) {
      const matchedTab = _find(
        submenuDetails,
        (tab: { value: any }) => tab?.value === activeTab
      );
      setActiveTabName(matchedTab?.label || submenuDetails[0]?.label || '');
      setKeyValue(matchedTab?.key || submenuDetails[0]?.key || '');
    }
  }, [activeTab, submenuDetails]);

  useEffect(() => {
    const activeTabKey = tabsParams.get('tab'); // Adjust based on your actual parameter name
    if (activeTabKey) {
      const matchedTab = _find(
        submenuDetails,
        (tab: { value: string }) => tab?.value === activeTabKey
      );
      if (matchedTab) {
        setActiveTab(matchedTab?.value);
        setActiveTabName(matchedTab?.label);
        setKeyValue(matchedTab?.key);
      }
    }
  }, [dataManagerList, tabsParams, submenuDetails]);

  const refreshTableData = async (
    isScroll: boolean = false,
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setDataLoading(isScroll ? false : true);
    if (isScroll) {
      setPaginationLoading(true);
    }
    const paginateData = {
      user_id: user?.id,
      org_id: user?.org_id,
      page: newPage || 1,
      ...sorting,
      ...filters,
      limit: limit || LIMIT,
    };

    try {
      const response: any = await getListQuery(
        'activitytracker/submit-forms/paginate',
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
        setDataLoading(false);
        setPaginationLoading(false);
        setImportRequestList((prev: any[]) =>
          page === 1 ? list : [...prev, ...list]
        );
        setSortingData(sorting);
        return;
      }

      setImportRequestList(EMPTY_ARRAY);
      setPaginate({
        page: 1,
        pages: 0,
        limit: LIMIT,
        total: 0,
      });
    } catch (error) {
      setDataLoading(false);
      setPaginationLoading(false);
      serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
      submitted_date: searchParams.get('submittedDate') || UNDEFINED,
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
      false,
      currentPage,
      setDefaultFilters(),
      sortingData,
      currentLimit
    );
  }, []);

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const formListResp: any = await getListQuery(
        '/activitytracker/create-forms/form-list',
        { org_id: user?.org_id }
      );

      if (formListResp?.data?.success === 1) {
        setFormValuesList(formListResp?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setDefaultValue();
  }, []);

  const handleTabChange = (value: any) => {
    router.push(`/activity-forms?tab=${value}`);
    setActiveTab(value);
  };

  const transformedTabs = _map(submenuDetails, ({ key, label, value }) => ({
    label: t(key, t(label, label)),
    value,
  }));

  const setFilters = (data: any) => {
    refreshTableData(false, 1, data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };
  const resetFilters = () => {
    if (filtersFlag) {
      refreshTableData(false, 1);
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  const tabPanel = () => {
    switch (activeTab) {
      case '1':
        return (
          <SubmittedForms
            filtersFlag={filtersFlag}
            resetFilters={resetFilters}
            setFilters={setFilters}
            // -------------
            loading={dataLoading}
            paginate={paginate}
            sortingData={sortingData}
            importRequestList={importRequestList}
            refreshTableData={refreshTableData}
            setLoading={setDataLoading}
            setPaginationLoading={setPaginationLoading}
            paginationLoading={paginationLoading}
            currentPage={currentPage}
            filtersData={filtersData}
          />
        );
      case '0':
        return (
          <SubmitForm
            refreshList={refreshTableData}
            submitcallback={() => {
              if (
                _some(
                  submenuDetails,
                  (submenu: { value: string }) => submenu?.value === '1'
                )
              ) {
                router.push(`/activity-forms?tab=1`);
              }
            }}
            formValuesList={formValuesList}
          />
        );
    }
  };

  return (
    <UserContainer pageTitle={'Activity Forms'} plugin={'Activitytracker'}>
      <CardStyled
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {t(
                `Activity Forms_${user?.org_id}`,
                matchedTitlesMap['Activity Forms'] || 'Activity Forms'
              )}{' '}
              -{' '}
              {!_isempty(submenuDetails)
                ? t(keyValue, t(activeTabName, activeTabName) || '')
                : ''}
            </Grid>
          </Grid>
        }
        // maxHeight={'calc(100vh - 100px)'}
      >
        {_isempty(submenuDetails) ? (
          <Grid
            container
            spacing={3}
            marginTop={3}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            <Grid size={{ xs: 12 }} textAlign={'center'} mt={10}>
              <NoDataFoundSvg line1='No Tab' line2='Available' />
            </Grid>
          </Grid>
        ) : (
          <Fragment>
            <Stack direction='row' alignItems='center' mb={3} gap={1}>
              <InfoIcon
                sx={{
                  fontSize: '1.75rem',
                  fill: 'var(--theme-color)',
                  marginBottom: '4px',
                }}
              />{' '}
              <Typography fontSize={'1.125rem'} color='var(--theme-color)'>
                {t(
                  'ACTIVITY_SUBMIT_FORM_PAGE_INFO',
                  'Select the activity, enter the date, upload proof if required, and click Submit. View all your submissions under the ‘Submitted Forms’ tab.'
                )}
              </Typography>
            </Stack>
            <Tabs
              list={transformedTabs}
              activeTab={activeTab}
              handleTabChange={handleTabChange}
              Justifycontent='center'
              indicator={true}
              mb={'0'}
              mt={'0'}
              fullBorderBottom='1px solid var(--input-border-color)'
            />
            {tabPanel()}
          </Fragment>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default ActivityForm;
