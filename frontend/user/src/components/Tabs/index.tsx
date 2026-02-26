import styled from '@emotion/styled';
import React, { Fragment } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab'; // Import TabProps
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
import clsx from 'clsx';

export interface TabItem {
  label: string;
  icon?: (React.ReactElement & any) | undefined;
  hasDropdown?: boolean;
  dropDownOpen?: any;
  child?: any[];
  key?: any;
  iconsOnly?: boolean;
  value?: any;
}
interface TabsWrapperProps {
  className?: string;
  list: (string | TabItem)[];
  mb?: number | any;
  maxWidth?: string;
  mainbackgroundColor?: string;
  minheight?: number;
  activeTab: any;
  Width?: string;
  alignItems?: string;
  backgroundColor?: string;
  borderBottom?: any;
  Justifycontent?: string;
  borderRadius?: string;
  fullBorderBottom?: any;
  mt?: string | number;
  fontWeight?: string;
  handleTabChange: (newValue: number | any) => any;
  renderChild?: React.ReactNode;
  textAlign?: string;
  orientation?: 'horizontal' | 'vertical';
  indicator?: boolean;
  gap?: string;
  error?: any;
  scrollButtons?: any;
  iconPosition?: 'bottom' | 'top' | 'start' | 'end' | undefined;
  minWidth?: string;
  iconsOnly?: boolean;
  sx?: any;
  inPadding?: string;
  onClick?: any;
  tabgap?: string;
  labelColor?: string;
  marginRight?: string;
  allowScrollButtonsMobile?: boolean;
  tabClassName?: string;
  hoverEffect?: boolean;
}

interface TabStyledProps {
  mb?: number | string;
  maxWidth?: string;
  Width?: string;
  mainbackgroundColor?: string;
  textAlign?: string;
  borderRadius?: string;
  alignItems?: string;
  icon?: string;
  fontWeight?: string;
  mt?: string | number;
  backgroundColor?: string;
  fullBorderBottom?: any;
  borderBottom?: any;
  Justifycontent?: string;
  minheight?: number;
  indicator?: boolean;
  scrollButtons?: any;
  gap?: string;
  iconPosition?: 'bottom' | 'top' | 'start' | 'end' | undefined;
  minWidth?: string;
  iconsOnly?: boolean;
  inPadding?: string;
  onClick?: any;
  tabgap?: string;
  labelColor?: string;
  marginRight?: string;
  allowScrollButtonsMobile?: boolean;
  tabClassName?: string;
}

const TabStyled: any = styled(Tabs, {
  shouldForwardProp: (prop) =>
    ![
      'maxWidth',
      'mainbackgroundColor',
      'backgroundColor',
      'borderBottom',
      'fullBorderBottom',
      'alignItems',
      'Justifycontent',
      'borderRadius',
      'Width',
      'minWidth',
      'inPadding',
      'labelColor',
      'indicator',
      'textAlign',
      'marginRight',
    ].includes(prop),
})<TabStyledProps>`
  min-height: auto;
  margin-bottom: ${({ mb }) => mb || '24px'} !important;
  margin-top: ${({ mt }) => mt || '10px'};
  gap: ${({ gap }) => gap};
  border-bottom: ${({ fullBorderBottom }: any) => fullBorderBottom || 'none'};
  background-color: ${({ mainbackgroundColor }) => mainbackgroundColor};

  .MuiTabs-vertical {
    .MuiButtonBase-root.MuiTab-root {
      &::before,
      ::after {
        content: none;
      }
    }
  }

  .MuiButtonBase-root.MuiTab-root {
    max-width: ${({ maxWidth }: any) => maxWidth};
    width: ${({ Width }: any) => Width};
    min-width: ${({ minWidth }: any) => minWidth || 'auto'}!important;
    font-size: 1rem;
    font-weight: ${({ fontWeight }: any) => fontWeight || '400'};
    text-align: ${({ textAlign }) => textAlign || 'center'};
    display: flex;
    flex-direction: row;
    justify-content: ${({ Justifycontent }: any) =>
      Justifycontent || 'flex-start'};
    align-items: ${({ alignItems }) => alignItems || 'center'};
    min-height: ${({ minheight }) => minheight || 40}px;
    padding: ${({ inPadding }: any) => inPadding};
    gap: ${({ tabgap }: any) => tabgap || '1em'};
    color: var(--body-text-color);
    text-transform: none;

    &.button-hover {
      &::before,
      ::after {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        height: 3px;
        background: var(--primary-button-background-color);
        content: '';
        -webkit-transition: -webkit-transform 0.3s;
        -moz-transition: -moz-transform 0.3s;
        transition: transform 0.3s;
        -webkit-transform: scale(0.85);
        -moz-transform: scale(0.85);
        transform: scale(0.85);
      }

      &::after {
        opacity: 0;
        -webkit-transition: top 0.3s, opacity 0.3s, -webkit-transform 0.3s;
        -moz-transition: top 0.3s, opacity 0.3s, -moz-transform 0.3s;
        transition: top 0.3s, opacity 0.3s, transform 0.3s;
      }

      :hover::before,
      :hover::after {
        -webkit-transform: scale(1);
        -moz-transform: scale(1);
        transform: scale(1);
        top: 95%;
      }

      :hover::after {
        top: 0%;
        opacity: 1;
      }
    }

    &:hover {
      color: var(--primary-button-background-color);
      transition: top 0.3s, opacity 0.3s, transform 0.3s;
    }
  }
  .MuiTabs-scroller {
    margin-right: ${({ marginRight }: any) => marginRight || '0rem'};
  }

  .MuiTabScrollButton-root.Mui-disabled {
    display: none;
  }

  .MuiTabs-flexContainer {
    gap: ${({ gap }) => gap};
    height: 100%;
  }

  .Mui-selected {
    border-radius: ${({ borderRadius }: any) => borderRadius || '0px'};
    background-color: ${({ backgroundColor }: any) => backgroundColor};
    color: ${({ labelColor }: any) =>
      labelColor || 'var(--primary-button-background-color)'} !important;
    border-bottom: ${({ borderBottom }: any) => borderBottom || 'none'};
    font-weight: 600 !important;
  }

  .Mui-Error {
    color: var(--error-text-color) !important;
  }

  .MuiTabs-indicator {
    ${({ indicator }) =>
      indicator
        ? 'background-color: var(--primary-button-background-color) !important;'
        : 'display: none;'}
  }
`;

const TabsWrapper: React.FC<TabsWrapperProps> = ({
  className,
  list,
  mb,
  mt,
  activeTab,
  maxWidth,
  borderBottom,
  fullBorderBottom,
  backgroundColor,
  alignItems,
  Justifycontent,
  minheight,
  Width,
  minWidth,
  fontWeight,
  handleTabChange,
  renderChild,
  textAlign,
  orientation,
  mainbackgroundColor,
  borderRadius,
  indicator = false,
  gap,
  error,
  iconPosition,
  scrollButtons = 'auto',
  iconsOnly,
  sx,
  inPadding,
  onClick,
  labelColor,
  tabgap,
  marginRight,
  allowScrollButtonsMobile = true,
  tabClassName,
  hoverEffect = true,
}) => {
  const { t } = useTranslation();

  const renderIcon = (item: any, index: any) => {
    if (error?.[index])
      return (
        <Stack
          sx={{
            background: 'red',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
          }}
        ></Stack>
      );

    if (typeof item !== 'string' && item?.icon)
      return React.cloneElement(item?.icon, {
        ...(item?.icon?.props?.fillColor && {
          fillColor:
            activeTab === index
              ? labelColor || 'var(--primary-button-background-color)'
              : 'var(--placeholder-text-color)',
        }),
      });
    if (typeof item !== 'string' && item?.hasDropdown)
      return <KeyboardArrowDownOutlinedIcon />;
  };

  return (
    <Fragment>
      <TabStyled
        className={className}
        value={activeTab}
        maxWidth={maxWidth}
        mainbackgroundColor={mainbackgroundColor}
        backgroundColor={backgroundColor}
        textAlign={textAlign}
        borderBottom={borderBottom}
        fullBorderBottom={fullBorderBottom}
        alignItems={alignItems}
        orientation={orientation}
        fontWeight={fontWeight}
        Justifycontent={Justifycontent}
        borderRadius={iconsOnly ? '8px !important' : borderRadius}
        minheight={minheight}
        Width={Width}
        minWidth={minWidth}
        onClick={onClick}
        onChange={(event: any, newValue: any) => handleTabChange(newValue)}
        marginRight={marginRight}
        mb={mb}
        mt={mt}
        indicator={indicator}
        scrollButtons={scrollButtons || false}
        allowScrollButtonsMobile={allowScrollButtonsMobile || false}
        gap={gap}
        variant='scrollable'
        sx={sx}
        tabgap={tabgap}
        inPadding={iconsOnly ? '10px' : inPadding}
        labelColor={labelColor}
      >
        {_map(list, (item: any, index: number) => {
          return (
            <Tab
              value={item?.value || index}
              className={clsx(
                tabClassName,
                typeof item !== 'string' && item?.key && item?.key === activeTab
                  ? 'Mui-selected'
                  : item?.status === 1
                  ? 'completed'
                  : '',
                hoverEffect && 'button-hover'
              )}
              key={typeof item !== 'string' && item?.key ? item?.key : index}
              iconPosition={iconPosition ?? 'start'}
              onClick={(event: any) => {
                if (typeof item !== 'string' && item?.hasDropdown) {
                  // Handle dropdown logic
                  if (item?.dropDownOpen) item?.dropDownOpen(event); // Call dropdown open function if exists
                }
                if (typeof item !== 'string' && item?.key) {
                  handleTabChange(item); // Call handleTabChange with the item's key
                }
              }}
              label={
                iconsOnly
                  ? ''
                  : typeof item === 'string'
                  ? t(item)
                  : t(item?.label)
              }
              icon={renderIcon(item, index) ?? ''}
            />
          );
        })}
      </TabStyled>
      {renderChild}
    </Fragment>
  );
};

export default TabsWrapper;
