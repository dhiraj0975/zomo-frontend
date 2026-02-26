'use client';

import React, { useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, usePathname, useRouter } from 'next/navigation';
import Tabs from '@/components/Tabs';
import useLangTranslation from '@/contexts/useLangTranslation';
import PageContainer from '@/components/Container/pageContainer';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const CovidLayout = ({ children }: { children: React.ReactNode }) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Covid'],
    },
  });
  const { t } = useTranslation();
  const { companySettings } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const { surveyId, viewId } = useParams<any>();
  const pathname = usePathname().split('/');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuOpen = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
    setMenuOpen(true);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuOpen(false);
  };

  const activityTabs = [
    { label: 'COVID-19 Settings' },
    { label: 'COVID-19 Questions' },
    { label: 'COVID-19 Answers' },
    { label: 'COVID-19 Survey Users' },
    {
      label: 'COVID-19 Vaccination Types',
      hasDropdown: true,
      dropDownOpen: handleMenuOpen,
      child: [
        {
          label: "My Organization's Vaccination Types",
          link: ORG_ROUTE.COVID_19_VT_ORG,
          active: pathname.includes('org-vaccination-type'),
        },
        {
          label: 'Global Vaccination Types',
          link: ORG_ROUTE.COVID_19_VT_GLOBAL,
          active: pathname.includes('global-vaccination-type'),
        },
      ],
    },
    ...(companySettings.passport_menu === 1
      ? [{ label: 'COVID-19 Passport' }]
      : []),
  ];
  useEffect(() => {
    if (pathname.includes('covid-19-questions')) {
      setActiveTab(1);
    } else if (pathname.includes('covid-19-answers')) {
      setActiveTab(2);
    } else if (pathname.includes('covid-19-survey-users')) {
      setActiveTab(3);
    } else if (
      pathname.includes('org-vaccination-type') ||
      pathname.includes('global-vaccination-type')
    ) {
      setActiveTab(4);
    } else if (pathname.includes('covid-19-passport')) {
      setActiveTab(5);
    } else {
      setActiveTab(0);
    }
  }, []);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    switch (newValue) {
      case 1:
        router.push(ORG_ROUTE.COVID_19_QUESTIONS);
        break;
      case 2:
        router.push(ORG_ROUTE.COVID_19_ANSWERS);
        break;
      case 3:
        router.push(ORG_ROUTE.COVID_19_SURVEY_USERS);
        break;
      case 5:
        router.push(ORG_ROUTE.COVID_19_PASSPORT);
        break;
      case 0:
        router.push(ORG_ROUTE.COVID_19_SETTINGS);
        break;
    }
  };

  const pageTitle = (activeTab: number) => {
    if (
      companySettings.covid_menu === 0 &&
      companySettings.passport_menu === 1
    ) {
      return 'COVID-19 Passport';
    } else {
      switch (activeTab) {
        case 1:
          return 'COVID-19 Questions';
        case 2:
          return 'COVID-19 Answers';
        case 3:
          return 'COVID-19 Survey Users';
        case 4:
          return 'COVID-19 Vaccination Types';
        case 5:
          return 'COVID-19 Passport';
        default:
          return 'COVID-19 Settings';
      }
    }
  };

  const handleChild = (newValue: any) => {
    router.push(newValue.link);
  };
  const activeTabItem = activityTabs[activeTab];

  return surveyId || viewId ? (
    children
  ) : (
    <PageContainer
      moduleTitle='COVID-19'
      pageTitle={pageTitle(activeTab)}
      plugin='Covid'
    >
      {((companySettings.covid_menu === 1 &&
        companySettings.passport_menu === 1) ||
        companySettings.covid_menu === 1) && (
        <Tabs
          list={activityTabs}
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
                {_map(activeTabItem?.child, (item, index) => (
                  <MenuItem
                    selected={item.active}
                    key={item.link}
                    onClick={() => {
                      handleChild(item);
                      handleMenuClose();
                    }}
                  >
                    {t(item.label)}
                  </MenuItem>
                ))}
              </Menu>
            )
          }
          Justifycontent='center'
          indicator={true}
          fullBorderBottom={'1px solid #959CA9'}
          mb={'0'}
          mt={'0'}
          iconPosition='end'
          tabgap='0'
        />
      )}
      {children}
    </PageContainer>
  );
};

export default WithRole(CovidLayout, modulesAccess.covid);
