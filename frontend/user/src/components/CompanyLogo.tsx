import { useState } from 'react';
import FallBackImg from './FallBackImage/FallBackImg';
import { RootState, useSelector } from '@/redux/store';
import useAuth from '@/contexts/useAuth';
import Skeleton from '@mui/material/Skeleton';

const CompanyLogo = () => {
  const { theme, championSettings, championSettingsLoading } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const { user } = useAuth();
  const [logoLoading, setLogoLoading] = useState(true);
  const logo =
    theme === 'light'
      ? championSettings?.company_logo || user?.company?.company_logo
      : championSettings?.company_logo_dark ||
        championSettings?.company_logo ||
        user?.company?.company_logo_dark ||
        user?.company?.company_logo;

  return championSettingsLoading ? (
    <Skeleton variant='rounded' width={'11.25rem'} height={'2.5rem'} />
  ) : (
    <FallBackImg
      key={logo}
      src={logo}
      fallbackSrc={
        theme === 'light'
          ? '/images/zomo-health-logo-dark.png'
          : '/images/zomo-health-logo.png'
      }
      fallbackSrcSize={{ width: 180, height: 40 }}
      sx={{
        width: '11.25rem',
        height: '2.5rem',
        objectFit: 'contain',
      }}
      height={40}
      width={180}
      alt='ZomoHealth'
      loading={logoLoading}
      setLoading={setLogoLoading}
    />
  );
};

export default CompanyLogo;
