// Libraries
import Breadcrumbs from '@mui/material/Breadcrumbs';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Redux
import { useSelector, RootState } from '@/redux/store';

const BreadcrumbsStyling: any = styled(Breadcrumbs, {
  shouldForwardProp: (prop) => !['marginBottom'].includes(prop),
})`
  &&.MuiTypography-root.MuiBreadcrumbs-root {
    font-family: unset;
  }

  a {
    text-decoration: none;
  }
`;

const Breadcrumb = ({ breadcrumbList, marginBottom }: any) => {
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const getColor = (isActive: boolean) => {
    return isActive
      ? 'var(--color-breadcrumbs-title)'
      : 'var(--color-breadcrumbs-menu)';
  };

  return (
    <BreadcrumbsStyling aria-label='breadcrumb' marginBottom={marginBottom}>
      {_map(breadcrumbList, (list: any, index: number) => (
        <Link
          href={
            tableFilter[list?.filterKey]
              ? `${list.path}${tableFilter[list?.filterKey]}`
              : list.path
          }
          key={index}
          aria-label={list.title}
        >
          <Typography fontSize={13} color={getColor(list.isActive)}>
            {list.title}
          </Typography>
        </Link>
      ))}
    </BreadcrumbsStyling>
  );
};

export default Breadcrumb;
