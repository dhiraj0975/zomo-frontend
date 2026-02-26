// Libraries
import styled from '@emotion/styled';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import clsx from 'clsx';
import _map from 'lodash/map';
import _get from 'lodash/get';

// Icons
import CircleIcon from '@mui/icons-material/Circle';

const TabStyled: any = styled(Tabs, {
  shouldForwardProp: (prop) => !['marginTop', 'marginBottom'].includes(prop),
})`
  margin-top: ${({ marginTop }: any) => marginTop || 0}px;
  margin-bottom: ${({ marginBottom }: any) => marginBottom || 0}px;

  &&.box-shadow {
    padding: 18px 0;
    box-shadow: var(--shadow-tab);
  }

  .MuiButtonBase-root.MuiTab-root {
    font-size: 14px;
    font-weight: 600;
    color: var(--color-tab-text);
    text-transform: capitalize;
    font-family: unset;
    min-height: 48px;
  }

  .MuiButtonBase-root.MuiTab-root.Mui-selected {
    border-radius: 6px;
    background-color: var(--color-tab-active-background);
    color: var(--color-tab-active-text);
  }

  .error-text {
    color: var(--color-text-error) !important;
  }

  .MuiTabs-indicator {
    display: none;
  }

  .MuiTabs-flexContainer {
    flex-wrap: wrap;
  }

  svg {
    width: 10px;
    height: 10px;
    fill: var(--color-text-error);
  }
`;

const TabsWrapper = ({
  list,
  marginTop,
  marginBottom,
  activeTab,
  handleTabChange,
  className,
}: {
  list: any;
  marginTop?: number;
  marginBottom?: number;
  activeTab: number | string;
  handleTabChange: (value: number | any) => void;
  className?: string;
}) => {
  return (
    <TabStyled
      className={clsx(className)}
      value={activeTab}
      onChange={(event: any, newValue: number) => handleTabChange(newValue)}
      marginTop={marginTop}
      marginBottom={marginBottom}
    >
      {_map(list, (items, index) => (
        <Tab key={index} value={items?.value} label={items?.label} />
      ))}
    </TabStyled>
  );
};

export default TabsWrapper;
