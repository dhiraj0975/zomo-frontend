'use client';

import { HelmetProvider } from 'react-helmet-async';

const Helmet = ({ children }: { children: React.ReactNode }) => {
  return <HelmetProvider>{children}</HelmetProvider>;
};

export default Helmet;
