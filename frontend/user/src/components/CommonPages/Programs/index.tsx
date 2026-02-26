// Libraries
import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import _map from 'lodash/map';

// Common Components
import Tabs from '@/components/Tabs';
import PageContainer from '@/components/Container/pageContainer';
import IconButtonStyled from '@/components/IconButton';
import ManagePrograms from './ManagePrograms';
import FormDownload from './FormDownload';
import FormSend from './FormSend';
import Physician from '@/components/CommonPages/Programs/FormCustomization/Physician';
import Dentist from '@/components/CommonPages/Programs/FormCustomization/Dentist';
import Optometrist from '@/components/CommonPages/Programs/FormCustomization/Optometrist';
import TobaccoAffidavitForm from '@/components/CommonPages/Programs/FormCustomization/TobaccoAffidavitForm';

// Contexts
import useAuth from '@/contexts/useAuth';

// Redux
import { RootState, useSelector } from '@/redux/store';
import { getHealthInstructionData } from '@/redux/actions/oragnizationActions/programs';
import { HealthInstructionData, HealthInstructionsItem } from './types';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { EMPTY_STRING } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

// Icons
import { BackSvg } from '@/images/module';

const FormInstructions = ({ organizationId, pagePath }: any) => {
  const { getOneQuery } = useApiQueries();

  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();

  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const [activeTab, setActiveTab] = useState<number>(0);
  const [activeSubTab, setActiveSubTab] = useState<number>(0);
  const [isActiveSubMenu, setIsActiveSubMenu] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [healthInstructionLoading, setHealthInstructionLoading] =
    useState<boolean>(false);
  const [healthInstructionData, setHealthInstructionData] =
    useState<HealthInstructionsItem>(null as unknown as HealthInstructionsItem);

  const handleMenuOpen = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
    setMenuOpen(true);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuOpen(false);
  };

  // const programsTabs: Tab[] = [
  const programsTabs: any = [
    { label: 'Manage Programs' },
    { label: 'Form Download' },
    { label: 'Form Send' },
    {
      label: 'Form Customization',
      hasDropdown: true,
      dropDownOpen: handleMenuOpen,
      child: [
        {
          label: 'Physician',
        },
        {
          label: 'Dentist',
        },
        {
          label: 'Optometrist',
        },
        {
          label: 'Tobacco Affidavit Form',
        },
      ],
    },
  ];

  const refreshHealthInstructionData = async () => {
    setHealthInstructionLoading(true);
    const response: HealthInstructionData = await getHealthInstructionData(
      getOneQuery,
      {
        company_id: organizationId || user.org_id,
      }
    );
    if (response?.success === 1) {
      if (response?.data) {
        setHealthInstructionData(response?.data);
      }
    } else {
      serverErrorToast(response);
    }
    setHealthInstructionLoading(false);
  };

  useEffect(() => {
    refreshHealthInstructionData();
  }, []);

  const handleTabsChange = (newValue: number) => {
    if (newValue === 3) return setIsActiveSubMenu(true);
    setIsActiveSubMenu(false);
    setActiveSubTab(0);
    setActiveTab(newValue);
  };

  const handleChild = (index: number) => {
    setActiveTab(3);
    setActiveSubTab(index);
  };

  const goToDashboard = () => router.push(BROKER_ADMIN_ROUTE.DASHBOARD);

  const subTabComponents: any = useMemo(
    () => ({
      1: (
        <Dentist
          organizationId={organizationId}
          goToDashboard={goToDashboard}
        />
      ),
      2: (
        <Optometrist
          organizationId={organizationId}
          goToDashboard={goToDashboard}
        />
      ),
      3: (
        <TobaccoAffidavitForm
          organizationId={organizationId}
          goToDashboard={goToDashboard}
        />
      ),
    }),
    []
  );

  const tabComponents: any = useMemo(
    () => ({
      1: (
        <FormDownload
          organizationId={organizationId}
          handleTabsChange={handleTabsChange}
          healthInstructionLoading={healthInstructionLoading}
          setHealthInstructionLoading={setHealthInstructionLoading}
          healthInstructionData={healthInstructionData}
        />
      ),
      2: (
        <FormSend
          organizationId={organizationId}
          pagePath={pagePath}
          handleTabsChange={handleTabsChange}
          healthInstructionLoading={healthInstructionLoading}
          setHealthInstructionLoading={setHealthInstructionLoading}
          healthInstructionData={healthInstructionData}
        />
      ),
      3: subTabComponents[activeSubTab] ?? (
        <Physician
          organizationId={organizationId}
          goToDashboard={goToDashboard}
        />
      ),
    }),
    [healthInstructionLoading, healthInstructionData, activeTab, activeSubTab]
  );

  const activeTabItem = isActiveSubMenu && programsTabs[3];

  return (
    <PageContainer
      moduleTitle={`Form Instructions for ${
        healthInstructionData?.company?.company_name || EMPTY_STRING
      }`}
      pageTitle={programsTabs[activeTab]?.label}
      startIcon={
        <IconButtonStyled
          onClick={() =>
            router.push(
              `${BROKER_ADMIN_ROUTE.FORM_PROGRAMS}${
                tableFilter.formPrograms || EMPTY_STRING
              }`
            )
          }
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Tabs
        list={programsTabs}
        activeTab={activeTab}
        handleTabChange={handleTabsChange}
        renderChild={
          activeTabItem?.hasDropdown && (
            <Menu
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={handleMenuClose}
              sx={{
                '.MuiMenu-paper': {
                  boxShadow: '0px 4px 4px 0px #0000001A',
                },
                '.MuiMenuItem-root': {
                  paddingRight: '24px',
                  paddingLeft: '24px',
                  paddingTop: '12px',
                  paddingBottom: '12px',
                },
              }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            >
              {_map(activeTabItem?.child, (item: any, index: number) => (
                <MenuItem
                  selected={
                    isActiveSubMenu && activeTab === 3 && index === activeSubTab
                      ? true
                      : false
                  }
                  key={index}
                  onClick={() => {
                    handleChild(index);
                    handleMenuClose();
                  }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          )
        }
        Justifycontent='center'
        indicator={true}
        fullBorderBottom='1px solid #959CA9'
        mb={'0'}
        mt={'0'}
        iconPosition='end'
        tabgap='0'
      />
      {tabComponents[activeTab] ?? (
        <ManagePrograms
          organizationId={organizationId}
          healthInstructionLoading={healthInstructionLoading}
          setHealthInstructionLoading={setHealthInstructionLoading}
          healthInstructionData={healthInstructionData}
          refreshHealthInstructionData={refreshHealthInstructionData}
        />
      )}
    </PageContainer>
  );
};

export default FormInstructions;
