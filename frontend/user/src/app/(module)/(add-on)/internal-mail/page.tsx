'use client';
// React and Next.js
import { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Components
import CardStyled from '@/components/Card';
import Tab from '@/components/Tabs';
import IconButtonStyled from '@/components/IconButton';
import Button from '@/components/Button';
import ModalStyled from '@/components/Modal';
import ControlledCheckbox from '@/components/CheckBox';
import SearchInput from '@/components/Input/searchInput';

// Material-UI
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';

import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';

// Utilities
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { useFormik } from 'formik';
import { isInvalidNumber } from '@common/helpers/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';

// Constants
import ActionButton from '@/components/Table/actionButton';

import { BUTTON_TYPE } from '@common/constants/defaults';

// Styles
import { slideInFromLeft, slideInFromRight } from '@/styles/common';

// Components (Internal Mail)
import InternalMailinbox from './tabs/inbox';
import InternalMailsent from './tabs/sent';
import InternalMaildraft from './tabs/draft';
import InternalMailtrash from './tabs/trash';
import InternalMailreportAsAbuse from './tabs/reportAsAbuse';
import ComposeMailForm from './component/composeMail';
import ReadInboxMail from './component/readInboxMail';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import Typography from '@mui/material/Typography';
import {
  DraftSvg,
  InboxSvg,
  ReportSvg,
  SentSvg,
  TrashSvg,
} from '@/images/module/internalMail';
import UserContainer from '@/components/Container/userContainer';

const LeftMenu = styled(Grid)`
  animation: ${slideInFromLeft} 0.5s ease-out forwards;
`;
const RightCard = styled(Grid)`
  animation: ${slideInFromRight} 0.5s ease-out forwards;
`;

const ButtonStyled: any = styled(Button)`
  &&.MuiButtonBase-root {
    &:hover {
      background: var(--primary-button-background-color) !important;
      color: var(--primary-button-text-color) !important;
      border: 1px solid var(--primary-button-background-color) !important;
    }
  }
`;

const StyledTab = styled(Tab)`
  .MuiButtonBase-root.MuiTab-root {
    padding: 0px 0px 0px 25px;
  }
  .MuiTab-textColorPrimary > svg > path {
    fill: var(--light-icon-color);
  }
  .MuiTab-textColorPrimary.Mui-selected {
    border-radius: 0px 100px 100px 0px;
    background-color: var(--primary-button-back-opacity);
  }
  .Mui-selected > svg > path {
    fill: var(--primary-button-background-color) !important;
  }
`;

const options = [
  'Mark as all read',
  'Mark as all unread',
  'Mark as all important',
  'Mark as all not important',
];

const INTERNAL_MAIL_TABS = [
  {
    label: 'Inbox',
    icon: <InboxSvg index={0} />,
  },
  {
    label: 'Sent',
    icon: <SentSvg index={1} />,
  },
  {
    label: 'Draft',
    icon: <DraftSvg index={2} />,
  },
  {
    label: 'Trash',
    icon: <TrashSvg index={3} />,
  },
  {
    label: 'Report as Abuse',
    icon: <ReportSvg index={4} />,
  },
];

const InternalMailSentData = [
  {
    id: 1,
    logo: `/images/logo/company/avtar.png`,
    name: 'John Doe',
    discription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '25th Oct 2021',
    time: '10:00 AM',
    started: 1,
    attachment: 1,
    email: 'j@gmail.com',
    lableColor: 'linear-gradient(90deg, #50cd89 0%, #00c292 100%)',
  },
  {
    id: 2,
    logo: `/images/logo/company/avtar.png`,
    name: 'Rim Doe',
    discription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '35th Oct 2021',
    time: '11:00 AM',
    started: 1,
    attachment: 1,
    email: 'r@gmail.com',
    lableColor: 'linear-gradient(90deg, #FFB848 0%, #FFA500 100%)',
  },
  {
    id: 3,
    logo: `/images/logo/company/avtar.png`,
    name: 'Tom Doe',
    discription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '45th Oct 2021',
    time: '12:00 PM',
    started: 0,
    attachment: 0,
    email: 't@gmail.com',
    lableColor: 'linear-gradient(90deg, #FFB848 0%, #FFD700 100%)',
  },
  {
    id: 4,
    logo: `/images/logo/company/avtar.png`,
    name: 'Sam Doe',
    discription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '55th Oct 2021',
    time: '01:00 PM',
    started: 0,
    attachment: 0,
    email: 's@gmail.com',
    lableColor: 'linear-gradient(90deg, #FF0000 0%, #ff4d4d 100%)',
  },
  {
    id: 5,
    logo: `/images/logo/company/avtar.png`,
    name: 'Jim Doe',
    discription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '65th Oct 2021',
    time: '02:00 PM',
    started: 1,
    attachment: 1,
    email: 'j@gmail.com',
    lableColor: 'linear-gradient(90deg, #50cd89 0%, #28a745 100%)',
  },
  {
    id: 6,
    logo: `/images/logo/company/avtar.png`,
    name: 'John Doe',
    discription: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '75th Oct 2021',
    time: '03:00 PM',
    started: 1,
    attachment: 1,
    email: 'j@gmail.com',
    lableColor: 'linear-gradient(90deg, #FF0000 0%, #cc0000 100%)',
  },
];

const InternalMail = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  useLangTranslation();
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const { matchedTitlesMap } = NavbarMenuFilter();

  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [allSelectedAs, setAllSelectedAs] = useState<any>(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const [readMailDrawer, setReadMailDrawer] = useState<any>(false);
  const [selectedMailId, setSelectedMailId] = useState<any>();

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (
        !isInvalidNumber(tab) &&
        tab >= 0 &&
        tab < INTERNAL_MAIL_TABS.length
      ) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  const handleTabChange = (value: React.SetStateAction<number>) => {
    setActiveTab(value);
    router.push(`/internal-mail/?tab=${value}`);
  };

  const handleReadMail = (item: any) => {
    setReadMailDrawer(true);
    setSelectedMailId(item);
  };

  const handleBack = () => {
    setReadMailDrawer(false);
  };

  const ListingData = InternalMailSentData;

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return <InternalMailsent />;
      case 2:
        return <InternalMaildraft />;
      case 3:
        return <InternalMailtrash />;
      case 4:
        return <InternalMailreportAsAbuse />;
      default:
        return (
          <InternalMailinbox
            listing={ListingData}
            getallSelectedAs={allSelectedAs}
            setMailOpen={(item: any) => handleReadMail(item)}
          />
        );
    }
  };

  const formik = useFormik({
    initialValues: {
      is_nolimit: false,
    },
    onSubmit: async (values) => {
      // Handle form submission here
    },
  });

  const menuOpen = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <UserContainer pageTitle={'Internalmail'} plugin={'Internalmail'}>
      <ModalStyled
        open={open}
        onClose={() => setOpen(false)}
        title='Compose Mail'
        closeButton
        width={800}
      >
        <ComposeMailForm onClose={() => setOpen(false)} />
      </ModalStyled>
      <CardStyled marginTop={40}>
        <Typography
          variant='h2'
          fontWeight={500}
          mb={1.75}
          color='var(--card-text-color)'
        >
          {isDesktop ? (
            <div>
              <ActionButton
                icon={<MenuIcon />}
                title='Delete'
                onClick={toggleDrawer(true)}
              />
              {matchedTitlesMap[t('Internalmail')] || t('Internalmail')}
              <Drawer open={open} onClose={toggleDrawer(false)}>
                <Box
                  sx={{ width: 250 }}
                  role='presentation'
                  onClick={toggleDrawer(false)}
                >
                  <List>
                    {_map(INTERNAL_MAIL_TABS, (item: any, index: any) => (
                      <ListItem
                        key={item?.label}
                        onClick={() => handleTabChange(index)}
                      >
                        <ListItemButton>
                          <ListItemIcon sx={{ minWidth: '34px' }}>
                            {item?.icon}
                          </ListItemIcon>
                          <ListItemText primary={item?.label} />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Drawer>
            </div>
          ) : (
            matchedTitlesMap[t('Internalmail')]
          )}
        </Typography>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 3, lg: 2.5 }}>
            {!isDesktop && (
              <LeftMenu>
                <CardStyled
                  p='0px 30px 24px 0px'
                  boxShadow='0px 4px 8px 0px #00000014'
                  backgroundColor='var(--module-card-back-color)'
                  mb='0'
                >
                  <Box p={2}>
                    <ButtonStyled
                      type={BUTTON_TYPE.SUBMIT}
                      className='outline-primary'
                      loading={loading}
                      onClick={() => {
                        setOpen(true);
                      }}
                      text={
                        <Fragment>
                          <AddIcon />
                          Compose
                        </Fragment>
                      }
                      width={150}
                      fontSize={16}
                      weight={500}
                      radius={30}
                      mt={14}
                      height={46}
                    />
                  </Box>
                  <StyledTab
                    className='tabicon'
                    list={INTERNAL_MAIL_TABS}
                    activeTab={activeTab}
                    alignItems='center'
                    orientation='vertical'
                    handleTabChange={handleTabChange}
                  />
                </CardStyled>
              </LeftMenu>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 9, lg: 9.5 }}>
            {/* Header of right card */}
            <RightCard>
              <CardStyled
                boxShadow='0px 4px 8px 0px #00000014'
                backgroundColor='var(--module-card-back-color)'
                mb='0'
                p='0px'
                minHeight='500px'
              >
                {readMailDrawer ? (
                  <RightCard p='20px'>
                    <ReadInboxMail
                      backButton={handleBack}
                      data={selectedMailId}
                    />
                  </RightCard>
                ) : (
                  <Fragment>
                    <Box
                      p='8px 20px'
                      borderBottom='1px solid var(--box-input-border-color)'
                    >
                      <Grid
                        container
                        alignItems='center'
                        columns={{ xs: 4, sm: 8, md: 12 }}
                        spacing={2}
                      >
                        <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                          <div>
                            <Tooltip title='Select All' arrow>
                              <ControlledCheckbox
                                formik={formik}
                                name='checkAll'
                                tooltip={false}
                                onClick={(event: any) =>
                                  setAllSelectedAs(event.target.checked)
                                }
                              />
                            </Tooltip>
                          </div>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 5 }}>
                          <SearchInput
                            placeholder='Search'
                            onChange={(e) => alert(e)}
                            width='100%'
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
                          <Tooltip title='More' placement='top'>
                            <IconButtonStyled onClick={handleClick}>
                              <MoreVertIcon />
                            </IconButtonStyled>
                          </Tooltip>
                          <Menu
                            id='long-menu'
                            MenuListProps={{
                              'aria-labelledby': 'long-button',
                            }}
                            anchorEl={anchorEl}
                            open={menuOpen}
                            onClose={handleClose}
                          >
                            {options.map((option) => (
                              <MenuItem
                                key={option}
                                selected={option === 'Pyxis'}
                                onClick={handleClose}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </Menu>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
                          <Box
                            display='flex'
                            justifyContent='flex-end'
                            alignItems='center'
                          >
                            <IconButtonStyled>
                              <KeyboardArrowLeftIcon />
                            </IconButtonStyled>
                            <Typography
                              variant='body2'
                              fontWeight={500}
                              color='var(--card-text-color)'
                              mx={'2px'}
                            >
                              1-11 of 11
                            </Typography>
                            <IconButtonStyled>
                              <KeyboardArrowRightIcon />
                            </IconButtonStyled>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                    {tabPanel()}
                  </Fragment>
                )}
              </CardStyled>
            </RightCard>
          </Grid>
        </Grid>
      </CardStyled>
    </UserContainer>
  );
};

export default InternalMail;
