'use client';

// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import useMediaQuery from '@mui/material/useMediaQuery';
import clsx from 'clsx';

// Common Components
import Breadcrumb from '@/components/Breadcrumbs';
import Drawer from '@/components/Sidebar/drawer';

// Utils
import { SCREEN_SOLUTION } from '@common/constants/defaults';

// Icons
import MenuIcon from '@mui/icons-material/Menu';

// Redux
import { useSelector, RootState } from '@/redux/store';

const MenuIconStyled = styled(MenuIcon)`
  fill: var(--color-common-text);
`;

const HeaderStyled = styled.header`
  width: calc(100% - var(--width-sidebar));
  position: fixed;
  top: 0px;
  right: 0px;
  background: var(--color-body-background);
  box-shadow: var(--shadow-header);
  height: var(--height-header);
  padding: 0 40px;
  display: flex;
  align-items: center;

  &&.mobile-view {
    width: 100%;
  }

  &&.desktop-view {
    padding: 0 20px;
  }
`;

const Header = () => {
  const isMobileToLaptop = useMediaQuery(SCREEN_SOLUTION.MOBILE_TO_LAPTOP);
  const isLargeDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const { breadcrumb } = useSelector((state: RootState) => state.commonReducer);

  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <HeaderStyled
      className={clsx(
        'header-section',
        isMobileToLaptop && 'mobile-view',
        !isLargeDesktop && 'desktop-view'
      )}
    >
      <Box className={clsx(!isMobileToLaptop && 'display-none')}>
        <IconButton
          color='inherit'
          aria-label='open drawer'
          onClick={() => setOpenDrawer(!openDrawer)}
          edge='start'
        >
          <MenuIconStyled />
        </IconButton>
        <Drawer openDrawer={openDrawer} setOpenDrawer={setOpenDrawer} />
      </Box>
      <Box marginLeft={{ xs: 2.5, sm: 2.5, md: 2.5, lg: 0 }}>
        <Typography
          variant='h1'
          color='var(--color-breadcrumbs-title)'
          marginBottom={0.625}
        >
          {breadcrumb?.title}
        </Typography>
        <Breadcrumb breadcrumbList={breadcrumb?.list} />
      </Box>
    </HeaderStyled>
  );
};

export default Header;
