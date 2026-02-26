'use client';

import React, {
  useState,
  forwardRef,
  Fragment,
  useRef,
  useEffect,
} from 'react';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import Stack from '@mui/material/Stack';
import { usePathname } from 'next/navigation';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import NavbarMenuFilter from '../NavbarMenuFilter';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import Link from 'next/link';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import styled from '@emotion/styled';
import ListItemText from '@mui/material/ListItemText';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import _includes from 'lodash/includes';
import { checkRole } from '@common/helpers/defaults';
import { fallbackMap } from '../navdata';

interface NavBarMenuProps {
  navbarData: any[];
  containerRef: React.RefObject<HTMLDivElement>;
  hiddenItems: any[];
  maxWidth?: any;
}

interface navItemProps {
  slug?: any;
  id: any;
  path?: any;
  title: any;
  submenu?: any[];
}
const StyledStack = styled(Stack, {
  shouldForwardProp: (prop) => !['left', 'bleft'].includes(prop),
})<any>`
  display: flex;
  margin-top: 20px;
  background-color: var(--header-background-color);
  box-shadow: 0px 4px 4px 2px #0000001a;
  border-radius: 1rem;
  position: absolute;
  top: 100%;
  left: ${({ left }) => left};

  &:before {
    content: '';
    top: -10px;
    position: absolute;
    left: ${({ bleft }) => bleft || '50px'};
    width: 20px;
    height: 20px;
    transform: rotate(45deg);
    box-shadow: 0px 4px 4px 2px #0000001a;
    background-color: var(--header-background-color);
    z-index: -1;
  }
`;

const NavbarMenu = forwardRef<any, NavBarMenuProps>(
  ({ navbarData, containerRef, hiddenItems, maxWidth }, ref) => {
    const { user } = useAuth();
    const anchorRef = useRef<any>(null);
    const { userRole } = useAuth();
    const { matchedTitlesMap } = NavbarMenuFilter();
    const [subItemId, setSubItemId] = useState<number | null>(null);
    const [subSubItemId, setSubSubItemId] = useState<number | null>(null);
    const [hiddenSubItemId, setHiddenSubItemId] = useState<number | null>(null);
    const [hiddenSubSubItemId, setHiddenSubSubItemId] = useState<number | null>(
      null
    );
    const pathname = usePathname().split('/');
    const { t } = useTranslation();

    const [isViewAll, setIsViewAll] = useState(false);

    const [hiddenArrayOne, setHiddenArrayOne] = useState<any>([]);
    const [hiddenArrayTwo, setHiddenArrayTwo] = useState<any[]>([]);
    const [hiddenArrayThree, setHiddenArrayThree] = useState<any[]>([]);

    // for divide into 3 columns
    useEffect(() => {
      if (!_isEmpty(hiddenItems)) {
        const hiddenOne: any = [];
        const hiddenTwo: any = [];
        const hiddenThree: any = [];
        _forEach(hiddenItems, (item, index) => {
          if (index % 3 === 0) {
            hiddenOne.push(item);
          } else if (index % 3 === 1) {
            hiddenTwo.push(item);
          } else {
            hiddenThree.push(item);
          }
        });
        setHiddenArrayOne(hiddenOne);
        setHiddenArrayTwo(hiddenTwo);
        setHiddenArrayThree(hiddenThree);
      }
    }, [hiddenItems]);

    // for close dropdown on outside click
    useEffect(() => {
      const closeDropdownOnOutsideClick = (event: MouseEvent) => {
        if (!(event.target as any)?.closest('.viewMoreDropdown')) {
          setIsViewAll(false);
        }
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setSubItemId(null);
          setSubSubItemId(null);
        }
      };
      document.addEventListener('mousedown', closeDropdownOnOutsideClick);
      return () => {
        document.removeEventListener('mousedown', closeDropdownOnOutsideClick);
      };
    }, []);

    // for close dropdown on outside click
    const handleMenuItemClick = () => {
      setSubItemId(null);
      setSubSubItemId(null);
      setHiddenSubItemId(null);
      setHiddenSubSubItemId(null);
      setIsViewAll(false);
    };

    // for render text
    const renderText = (item: any, type?: any) => {
      const title = item?.title;
      const fallback = fallbackMap[title] || title;

      return (
        <Fragment>
          {type === 'submenu' ? (
            <ListItemText
              primary={
                checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
                  ? t(
                      `${item.title}_${user?.org_id}`,
                      matchedTitlesMap[item?.title] || fallback
                    )
                  : t(item.title)
              }
              sx={{
                my: 0,
                width: 'max-content',
              }}
              slotProps={{
                primary: {
                  sx: {
                    wordBreak: 'keep-all',
                  },
                },
              }}
            />
          ) : checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) ? (
            t(
              `${item.title}_${user?.org_id}`,
              matchedTitlesMap[item?.title] || fallback
            )
          ) : (
            t(item.title)
          )}

          {/* icon renders */}
          {item?.submenu && type === 'submenu' ? (
            subItemId === item.id ? (
              <KeyboardArrowUpIcon
                sx={{
                  width: '1.5rem',
                  height: '1.5rem',
                }}
              />
            ) : (
              <KeyboardArrowDownIcon
                sx={{
                  width: '1.5rem',
                  height: '1.5rem',
                }}
              />
            )
          ) : (item?.submenu || item?.subsubmenu) && type === 'subsubmenu' ? (
            subSubItemId === item?.id ||
            hiddenSubItemId === item?.id ||
            hiddenSubSubItemId === item?.id ? (
              <ChevronRightIcon
                sx={{
                  transform: 'rotate(270deg)',
                  width: '1.5rem',
                  height: '1.5rem',
                }}
              />
            ) : (
              <ChevronRightIcon
                sx={{
                  width: '1.5rem',
                  height: '1.5rem',
                }}
              />
            )
          ) : (
            NULL
          )}
        </Fragment>
      );
    };

    // for handle menu toggle
    const handleMenuToggle = (id: number, menuType?: string) => {
      if (menuType === 'subsubmenu') {
        setSubSubItemId((prevState) => {
          return prevState === id ? null : id;
        });
      } else if (menuType === 'hiddensubmenu') {
        setHiddenSubItemId((prevState) => {
          return prevState === id ? null : id;
        });
      } else if (menuType === 'hiddensubsubmenu') {
        setHiddenSubSubItemId((prevState) => {
          return prevState === id ? null : id;
        });
      } else {
        setIsViewAll(false);
        setSubItemId((prevState) => {
          return prevState === id ? null : id;
        });
        setSubSubItemId(null);
      }
    };
    // for check broker role
    const hasBrokerRole = checkRole(
      [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
      userRole
    );
    // for render items & subitems
    const renderItems = (
      items: any,
      type?:
        | 'subsubmenu'
        | 'hiddensubmenu'
        | 'hiddensubsubmenu'
        | 'disclist'
        | ''
    ) => {
      return _map(items, (subItem: any) => (
        <ListItem
          key={subItem.id}
          sx={{
            p: 0,
            flexDirection: 'column',
          }}
        >
          <Link
            className='width-100'
            href={
              subItem?.submenu || subItem?.subsubmenu
                ? EMPTY_STRING
                : subItem.path || EMPTY_STRING
            }
          >
            <ListItemButton
              component='div'
              onClick={() => {
                subItem?.submenu || subItem?.subsubmenu
                  ? handleMenuToggle(subItem?.id, type)
                  : handleMenuItemClick();
              }}
              sx={{
                py: 1.25,
                px: 3,
                boxShadow: 'none',
                fontWeight: 500,
                display:
                  (subItem?.slug !== 'form-customization' &&
                    type === 'disclist') ||
                  (subItem?.slug !== 'documents' &&
                    hasBrokerRole &&
                    type === 'disclist')
                    ? 'list-item'
                    : 'flex',
                justifyContent: 'space-between',
                color:
                  hiddenSubSubItemId === subItem?.id ||
                  hiddenSubItemId === subItem?.id ||
                  subItemId === subItem?.id ||
                  pathname.includes(subItem?.slug) ||
                  (subItem?.submenu &&
                    subItem?.submenu.some((subItems: any) =>
                      pathname.includes(subItems.slug)
                    ))
                    ? 'var(--primary-button-background-color)'
                    : 'var(--body-text-color)',
              }}
            >
              {renderText(subItem, 'subsubmenu')}
            </ListItemButton>
          </Link>
          {(subSubItemId === subItem?.id ||
            hiddenSubItemId === subItem?.id ||
            hiddenSubSubItemId === subItem?.id) && (
            <List
              sx={{
                width: '100%',
                listStyleType: 'disc',
                listStylePosition: 'inside',
                pl: 1.75,
                py: 0,
              }}
            >
              {renderItems(
                subItem?.submenu || subItem?.subsubmenu,
                subItem?.slug === 'programs' ||
                  (subItem?.slug === 'program-administration' && hasBrokerRole)
                  ? 'hiddensubsubmenu'
                  : type === 'subsubmenu' ||
                    type === 'hiddensubsubmenu' ||
                    type === 'hiddensubmenu'
                  ? 'disclist'
                  : ''
              )}
            </List>
          )}
        </ListItem>
      ));
    };

    return (
      <Fragment>
        <Stack
          direction='row'
          ml={'3.75rem'}
          alignItems={'center'}
          display={{ xs: 'none', sm: 'flex' }}
        >
          <List
            ref={ref}
            sx={{
              display: 'flex',
              width: '100%',
              maxWidth: maxWidth,
              py: 0,
              position: 'unset',
            }}
          >
            {_map(navbarData, (item: navItemProps) => (
              <Fragment key={item.id}>
                <ListItem
                  sx={{
                    p: 0,
                    mr: '1rem',
                    width: 'auto',
                  }}
                >
                  {item.path ? (
                    <Link href={item.path ? item.path : EMPTY_STRING}>
                      <ListItemButton
                        sx={{
                          borderRadius: 2,
                          color:
                            subItemId === item.id ||
                            pathname.includes(item.slug) ||
                            (item?.submenu &&
                              item?.submenu.some((subItem: any) =>
                                pathname.includes(subItem.slug)
                              ))
                              ? 'var(--primary-button-background-color)'
                              : 'var(--body-text-color)',
                          lineHeight: 'normal',
                        }}
                        onClick={(event) => {
                          handleMenuToggle(item.id);
                        }}
                        component='div'
                      >
                        {renderText(item, 'submenu')}
                      </ListItemButton>
                    </Link>
                  ) : (
                    <ListItemButton
                      sx={{
                        borderRadius: 2,
                        color:
                          subItemId === item.id ||
                          pathname.includes(item.slug) ||
                          (item?.submenu &&
                            item?.submenu.some((subItem: any) =>
                              pathname.includes(subItem.slug)
                            ))
                            ? 'var(--primary-button-background-color)'
                            : 'var(--body-text-color)',
                      }}
                      onClick={(event) => {
                        handleMenuToggle(item.id);
                      }}
                      component='div'
                    >
                      {renderText(item, 'submenu')}
                    </ListItemButton>
                  )}
                  {item.submenu && subItemId === item.id && (
                    <StyledStack>
                      <List
                        sx={{
                          width: 'max-content',
                          minWidth: '18.75rem',
                          zIndex: 1,
                          pt: 2,
                          pb: 0,
                        }}
                      >
                        {renderItems(item.submenu, 'subsubmenu')}
                      </List>
                    </StyledStack>
                  )}
                </ListItem>
              </Fragment>
            ))}
          </List>
        </Stack>
        {/* view more */}
        {hiddenItems.length > 0 && (
          <Fragment>
            <ListItem
              sx={{
                p: 0,
                width: 'auto',
              }}
              id={'viewMore'}
            >
              <ListItemButton
                sx={{
                  color: isViewAll
                    ? 'var(--primary-button-background-color)'
                    : 'var(--body-text-color)',
                  borderRadius: 2,
                }}
                onClick={(event) => {
                  const target = event.target as HTMLElement;
                  anchorRef.current = target.closest('#viewMore');
                  setIsViewAll(!isViewAll);
                }}
                component='div'
              >
                <ListItemText
                  primary={t('View More')}
                  sx={{
                    my: 0,
                    width: 'max-content',
                  }}
                  slotProps={{
                    primary: {
                      sx: {
                        wordBreak: 'keep-all',
                      },
                    },
                  }}
                />
                {hiddenItems.length > 0 && isViewAll ? (
                  <KeyboardArrowUpIcon
                    sx={{
                      width: '1.5rem',
                      height: '1.5rem',
                    }}
                  />
                ) : (
                  <KeyboardArrowDownIcon
                    sx={{
                      width: '1.5rem',
                      height: '1.5rem',
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
            {hiddenItems.length > 0 && isViewAll && (
              <StyledStack
                left={'0px'}
                className='viewMoreDropdown'
                bleft={
                  anchorRef.current && containerRef.current
                    ? `${anchorRef.current?.getBoundingClientRect().x - 100}px`
                    : 'calc(50% - 10px)'
                }
                sx={{
                  width: '100%',
                }}
              >
                <Grid
                  container
                  sx={{
                    py: 2.5,
                  }}
                >
                  <Grid
                    size={{ sm: 4 }}
                    sx={{
                      borderRight: '2px solid var(--border-color)',
                    }}
                  >
                    {renderItems(hiddenArrayOne, 'hiddensubmenu')}
                  </Grid>
                  <Grid
                    size={{ sm: 4 }}
                    sx={{
                      borderRight: '2px solid var(--border-color)',
                    }}
                  >
                    {renderItems(hiddenArrayTwo, 'hiddensubmenu')}
                  </Grid>
                  <Grid size={{ sm: 4 }}>
                    {renderItems(hiddenArrayThree, 'hiddensubmenu')}
                  </Grid>
                </Grid>
              </StyledStack>
            )}
          </Fragment>
        )}
      </Fragment>
    );
  }
);

export default NavbarMenu;
