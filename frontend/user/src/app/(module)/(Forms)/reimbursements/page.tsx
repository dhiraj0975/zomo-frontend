'use client';
import Tabs from '@/components/Tabs';
import {
  DATE_FORMATE,
  EMPTY_ARRAY,
  LAB_API_TABS,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useState, useEffect, Fragment } from 'react';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _isempty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import _find from 'lodash/find';
import _some from 'lodash/some';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import moment from 'moment';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import UserContainer from '@/components/Container/userContainer';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import SubmittedForms from './tabs/SubmittedForms';
import SubmitForm from './tabs/SubmitForm';
import Typography from '@mui/material/Typography';
import InfoIcon from '@mui/icons-material/Info';
import Stack from '@mui/material/Stack';

interface Row {
  id: number;
  length: number;
  attachments: any;
  status: number;
  decline_reason: string;
  activity_date: string;
  createForm: {
    title: string;
    approval_type: number;
  };
  activity: {
    activity_name: string;
    activity_type: number;
  };
  added_date: string;
}
interface MetaData {
  total: number;
  pages?: number;
}

const Reimbursements = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Reimbursements'],
    sub_menu: {
      Reimbursements: ['SubmitForm', 'SubmittedForms', 'Activities'],
    },
  });
  const tabsParams = useSearchParams();
  const { t } = useTranslation();
  const { matchedTitlesMap, dataManagerList } = NavbarMenuFilter();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<any>('');
  const [submenuDetails, setSubmenuDetails] = useState<any>([]);
  const [activeTabName, setActiveTabName] = useState<string | any>('');
  const [keyValue, setKeyValue] = useState<string | any>('');
  const [menuLoading, setMenuLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [metaData, setMetaData] = useState<MetaData>({ total: 0 });
  const [submittedDate, setSubmittedDate] = useState('');
  const searchParams = useSearchParams();
  const limit: any = searchParams.get('limit');
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);
  const [importRequestList, setImportRequestList] = useState(EMPTY_ARRAY);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const page: any = searchParams.get('page') || '1'; // Ensure default page value
  const currentPage = page === NULL ? 1 : parseInt(page);
  const [paginationLoading, setPaginationLoading] = useState(false);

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

  const findSubmenuDetails = () => {
    if (_isempty(dataManagerList)) return;

    const foundSubmenus: { label: any; value: string; key: any; order: any }[] =
      [];

    _forEach(dataManagerList, (menuItem) => {
      if (
        Array.isArray(menuItem?.Submenus) &&
        menuItem?.Mainmenuname === 'Reimbursements'
      ) {
        _forEach(menuItem?.Submenus, (submenu: any) => {
          const submenuName = submenu?.Submenuname;
          if (LAB_API_TABS.includes(submenuName)) {
            if (submenu?.Submenuhideshow !== '1') return;

            let key = '';
            if (submenuName === 'Submit Form') {
              key = `reimbursements_submit_form_${user?.org_id}`;
            } else if (submenuName === 'Submitted Forms') {
              key = `reimbursements_submitted_forms_${user?.org_id}`;
            } else {
              key = `${submenuName}_${user?.org_id}`;
            }

            foundSubmenus.push({
              label: submenu?.Submenucustomname || submenuName,
              key,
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
    setMenuLoading(false);
  };

  useEffect(() => {
    if (!_isempty(dataManagerList)) {
      setMenuLoading(true);
      findSubmenuDetails();
    } else if (_isempty(submenuDetails)) {
      setMenuLoading(true);
      const defaultSubmenus = [
        {
          label: 'Submit Form',
          key: `reimbursements_submit_form_${user?.org_id}`,
          value: '0',
        },
        {
          label: 'Submitted Forms',
          key: `reimbursements_submitted_forms_${user?.org_id}`,
          value: '1',
        },
      ];
      setSubmenuDetails(defaultSubmenus);

      if (_isempty(activeTab) && defaultSubmenus.length > 0) {
        setActiveTab(defaultSubmenus[0]?.value);
        setActiveTabName(defaultSubmenus[0]?.label);
        setKeyValue(defaultSubmenus[0]?.key);
      }
      setMenuLoading(false);
    }
    setMenuLoading(false);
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
  }, [tabsParams, submenuDetails]);

  // pagination API
  const refreshTableData = async (
    isScroll: boolean = false,
    newPage: number,
    filters?: any,
    sorting?: any,
    limit?: number
  ) => {
    setLoading(isScroll ? false : true);
    if (isScroll) {
      setPaginationLoading(true);
    }
    const paginateData = {
      user_id: user?.id,
      org_id: user?.org_id,
      page: newPage || 1,
      limit: limit || LIMIT,
      ...sorting,
      ...filters,
    };
    try {
      const response: any = await getListQuery(
        'reimbursement/submit-forms/paginate',
        paginateData
      );
      if (response?.data?.success === 1) {
        const {
          data: {
            data: { list, page, pages, total, limit },
          },
        } = response;
        setPaginate({
          page,
          pages,
          total,
          limit,
        });
        setPaginationLoading(false);
        setImportRequestList((prev: any[]) =>
          page === 1 ? list : [...prev, ...list]
        );
        setSortingData(sorting);
        setLoading(false);
        return;
      }
    } catch (error) {
      setLoading(false);
      setPaginationLoading(false);
      serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
      request_date: searchParams.get('requestDate')
        ? moment(searchParams.get('requestDate')).format(
            DATE_FORMATE.YYYY_MM_DD
          )
        : UNDEFINED,
    };
    const isEmpty = Object.values(filters).every(
      (values) => values === UNDEFINED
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

  const handleTabChange = (value: any) => {
    router.push(`/reimbursements?tab=${value}`);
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
            loading={loading}
            paginate={paginate}
            sortingData={sortingData}
            importRequestList={importRequestList}
            refreshTableData={refreshTableData}
            setLoading={setLoading}
            setPaginationLoading={setPaginationLoading}
            paginationLoading={paginationLoading}
            currentPage={currentPage}
            filtersData={filtersData}
          />
        );
      case '0':
        return (
          <SubmitForm
            refreshList={() =>
              refreshTableData(false, 1, setDefaultFilters(), sortingData)
            }
            submitcallback={() => {
              if (
                _some(
                  submenuDetails,
                  (submenu: { value: string }) => submenu?.value === '1'
                )
              ) {
                router.push(`/reimbursements?tab=1`);
              }
            }}
          />
        );
    }
  };

  return (
    <UserContainer pageTitle={'Reimbursements'} plugin={'Reimbursements'}>
      <CardStyled
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {t(
                `Reimbursements_${user?.org_id}`,
                matchedTitlesMap['Reimbursements'] || 'Reimbursements'
              )}{' '}
              -{' '}
              {!_isempty(submenuDetails)
                ? t(keyValue, t(activeTabName, activeTabName) || '')
                : ''}
            </Grid>
          </Grid>
        }
      >
        {menuLoading ? (
          <ZomoLoadingScreen />
        ) : _isempty(submenuDetails) ? (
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
                  'REIMBURSE_SUBMIT_FORM_PAGE_INFO',
                  'Fill in the details below, upload your receipt, and submit your reimbursement. View all your past submissions under the ‘Submitted Forms’ tab.'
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

export default Reimbursements;
