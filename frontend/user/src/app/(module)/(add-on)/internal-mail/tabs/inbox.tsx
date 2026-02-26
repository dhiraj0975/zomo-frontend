'use client';
// React and State Management
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';

// Components
import ControlledCheckbox from '@/components/CheckBox';
import IconButtonStyled from '@/components/IconButton';

// Material-UI
import Box from '@mui/material/Box';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import LabelRoundedIcon from '@mui/icons-material/LabelRounded';
import StarOutlinedIcon from '@mui/icons-material/StarOutlined';
import AttachFileOutlinedIcon from '@mui/icons-material/AttachFileOutlined';
import ArchiveIcon from '@mui/icons-material/Archive';
import DeleteIcon from '@mui/icons-material/Delete';
import EmailIcon from '@mui/icons-material/Email';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

// Utilities
import _map from 'lodash/map';
import _slice from 'lodash/slice';

// Constants
import { DATA_NOT_FOUND, NULL } from '@common/constants/defaults';

// CSS-in-JS
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';

const StyledCardContent = styled(CardContent)`
  padding: 7px 24px !important;
  border-bottom: 1px solid var(--box-input-border-color);
  cursor: pointer;
  &:hover {
    background-color: var(--primary-button-back-opacity);
    box-shadow: 0px 0px 10px 0px var(--primary-button-back-opacity);
    .rightIcons {
      transform: translateX(0);
    }
    p,
    .rightIcons svg {
      color: var(--primary-button-background-color) !important;
    }
    .rightIcons {
      position: absolute;
      right: 0;
      transform: translateX(-35%) translateY(0%);
      opacity: 1;
      transition: transform 0.5s ease, opacity 0.5s ease;
      display: flex;
      align-items: center;
    }
  }
`;

const InternalMailinbox = ({ listing, getallSelectedAs, setMailOpen }: any) => {
  const [hover, setHover] = useState<any>(NULL);
  const { t } = useTranslation();
  const listofCheckId: any = _map(listing, (item: any) => item?.id);

  const formik = useFormik({
    initialValues: listofCheckId.reduce((acc: any, item: any) => {
      acc[`checked_${item}`] = false;
      return acc;
    }, {}),
    onSubmit: (values) => {
      // Handle form submission logic here
    },
  });

  const InternalMailRightHoverIcon = [
    { id: 1, icon: <ArchiveIcon />, title: 'Archive' },
    { id: 2, icon: <DeleteIcon />, title: 'Delete' },
    { id: 3, icon: <EmailIcon />, title: 'Forword' },
    { id: 4, icon: <InfoOutlinedIcon />, title: 'Info' },
  ];

  const handleHovering = (id: any) => {
    id != NULL ? setHover(id) : setHover(NULL);
  };

  useEffect(() => {
    if (getallSelectedAs) {
      formik.setValues(
        listofCheckId.reduce((acc: any, item: any) => {
          acc[`checked_${item}`] = getallSelectedAs;
          return acc;
        }, {})
      );
    } else {
      formik.setValues(
        listofCheckId.reduce((acc: any, item: any) => {
          acc[`checked_${item}`] = false;
          return acc;
        }, {})
      );
    }
  }, [getallSelectedAs]);

  const handleMailOpen = (item: any) => {
    setMailOpen(item);
  };

  return (
    <div>
      <Box>
        <Grid container>
          {!listing
            ? t('DATA_NOT_FOUND', DATA_NOT_FOUND)
            : _map(listing, (item: any, index: number) => {
                return (
                  <Grid size={{ xs: 12 }} key={item?.id}>
                    <StyledCardContent
                      onMouseEnter={() => handleHovering(item?.id)}
                      onMouseLeave={() => handleHovering(NULL)}
                    >
                      <Grid container alignItems='center' spacing={2}>
                        <Grid size={{ xs: 3, sm: 3, md: 0.4 }}>
                          <ControlledCheckbox
                            formik={formik}
                            name={`checked_${item?.id}`}
                            tooltip={false}
                          />
                        </Grid>
                        <Grid size={{ xs: 4, sm: 3, md: 0.5 }}>
                          <IconButtonStyled mt='0px'>
                            {item?.started == 1 ? (
                              <StarOutlinedIcon
                                fontSize='medium'
                                sx={{
                                  cursor: 'pointer',
                                  color: 'orange',
                                }}
                              />
                            ) : (
                              <StarOutlineIcon
                                fontSize='medium'
                                sx={{
                                  cursor: 'pointer',
                                  color: 'orange',
                                }}
                              />
                            )}
                          </IconButtonStyled>
                        </Grid>
                        <Grid size={{ xs: 5, sm: 6, md: 0.6 }}>
                          <Avatar
                            alt='Sender'
                            src={item?.logo}
                            sx={{ width: 36, height: 36 }}
                          />
                        </Grid>
                        <Grid
                          size={{ xs: 12, sm: 3, md: 1 }}
                          onClick={() => handleMailOpen(item)}
                        >
                          <Typography variant='caption'>
                            {item?.name}
                          </Typography>
                        </Grid>
                        <Grid
                          size={{ xs: 12, sm: 3, md: 7 }}
                          onClick={() => handleMailOpen(item)}
                        >
                          <Typography variant='caption'>
                            {_slice(item?.discription, 0, 50)} .....{' '}
                            {item?.attachment == 1 && (
                              <span>
                                <AttachFileOutlinedIcon
                                  sx={{ fontSize: '17px' }}
                                />
                              </span>
                            )}
                          </Typography>
                        </Grid>

                        <Grid
                          size={{
                            xs: 12,
                            sm: 3,
                            md: 2,
                          }}
                          textAlign='right'
                          className='rightIcons'
                        >
                          {hover !== item.id ? (
                            <Box
                              display='flex'
                              alignItems='center'
                              justifyContent='flex-end'
                              gap={2}
                            >
                              <Box
                                sx={{
                                  width: 24,
                                  height: 24,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: '50%',
                                  background: item?.lableColor, // Gradient background
                                }}
                              >
                                <LabelRoundedIcon
                                  sx={{ color: '#fff', fontSize: 20 }}
                                />
                              </Box>{' '}
                              <Typography variant='caption' textAlign='right'>
                                {item?.time}
                              </Typography>
                            </Box>
                          ) : (
                            <Box
                              display='flex'
                              justifyContent='flex-end'
                              gap={1}
                            >
                              {_map(
                                InternalMailRightHoverIcon,
                                (iconItems: any) => (
                                  <Tooltip
                                    key={iconItems?.id}
                                    title={iconItems?.title}
                                    arrow
                                    placement='top'
                                  >
                                    <IconButtonStyled mt='0px'>
                                      {iconItems?.icon}
                                    </IconButtonStyled>
                                  </Tooltip>
                                )
                              )}
                            </Box>
                          )}
                        </Grid>
                      </Grid>
                    </StyledCardContent>
                  </Grid>
                );
              })}
        </Grid>
      </Box>
    </div>
  );
};

export default InternalMailinbox;
