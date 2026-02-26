// Libraries
import styled from '@emotion/styled';
import moment from 'moment';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import clsx from 'clsx';

// Utils
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const FooterStyled = styled.footer`
  background: var(--color-footer-background);
  height: var(--height-footer);
  display: flex;
  align-items: center;
  grid-gap: 5px;
  padding: 0 40px;

  &&.max-desktop-view {
    padding: 0 20px;
  }
`;

const Footer = () => {
  const currentYear = moment().year();
  const isLargeDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  return (
    <FooterStyled className={clsx(!isLargeDesktop && 'max-desktop-view')}>
      <Typography fontSize={14} color='var(--color-breadcrumbs-menu)'>
        ©{currentYear}
      </Typography>
      <Typography fontSize={14} color='var(--color-input-text-with-border)'>
        Zomo Health, LLC
      </Typography>
    </FooterStyled>
  );
};

export default Footer;
