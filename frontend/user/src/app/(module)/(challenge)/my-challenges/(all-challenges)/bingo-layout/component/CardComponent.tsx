import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _isArray from 'lodash/isArray';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import { useTranslation } from '@/contexts/LangContext';
import Link from 'next/link';
import ChipStyled from '@/components/Chip';
import { EmptySvgs } from '@/images/module/media';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import Typography from '@mui/material/Typography';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { Fragment } from 'react';
import { NULL } from '@common/constants/defaults';

const CardComponent = ({
  currentCardData,
  onClick,
  CardWeekRelation,
  HideDayLable,
  weekStatus,
  data,
  bingo_self,
}: {
  currentCardData: any;
  onClick: any;
  CardWeekRelation: any;
  HideDayLable: any;
  weekStatus?: any;
  data: any;
  bingo_self: any;
}) => {
  const { t } = useTranslation();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  return (
    <Grid container spacing={2}>
      {CardWeekRelation && currentCardData && currentCardData?.name && (
        <Grid size={{ xs: 12 }}>
          <Box
            width='100%'
            bgcolor='var(--module-card-back-color)'
            padding={2}
            mb={2}
          >
            <Grid container>
              {currentCardData && currentCardData?.status == 2 ? (
                <Fragment>
                  <Grid size={{ xs: 4 }}></Grid>
                  <Grid size={{ xs: 4 }}>
                    <Typography
                      fontSize='1.125rem'
                      fontWeight={500}
                      mt={0}
                      mb={0}
                      textAlign='center'
                    >
                      {currentCardData && currentCardData?.name}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 4 }} className='chipstyle'>
                    {currentCardData && currentCardData?.status == 2 && (
                      <ChipStyled
                        label='Blackout Cards'
                        backgroundColor='var(--primary-button-background-color)'
                        textColor='#fff'
                      />
                    )}
                  </Grid>
                </Fragment>
              ) : (
                <Grid size={{ xs: 12 }}>
                  <Typography
                    fontSize='1.125rem'
                    fontWeight={500}
                    mt={0}
                    mb={0}
                    textAlign='center'
                  >
                    {currentCardData && currentCardData?.name}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Box>
        </Grid>
      )}

      {currentCardData && currentCardData?.square ? (
        !_isEmpty(currentCardData?.square) ? (
          _map(currentCardData?.square, (square: any, index: any) => {
            const squareStatus = square?.square_status; // e.g., 2
            const accessibility = data?.sc?.accessibility; // e.g., 1, 2, or 3
            const hasPre = data?.data?.weekinfo[0]?.pre; // Check if pre exists

            // Initialize the checked and disable variables
            let checked = '';
            let disable = false;

            // Check if square status is 2
            if (squareStatus === 2) {
              checked = 'checked';
              disable = true;
            }
            if (weekStatus !== undefined) {
              if (accessibility === 1) {
                if (weekStatus !== 1 && checked === '') {
                  disable = true;
                }
              } else if (accessibility === 2) {
                if (weekStatus !== 1 && weekStatus !== 2 && checked === '') {
                  disable = true;
                }
              } else if (accessibility === 3) {
                if (weekStatus !== 1 && weekStatus !== 0 && checked === '') {
                  disable = true;
                }
              }

              // Additional check for hasPre
              if (hasPre === 1) {
                if (checked === '') {
                  disable = true;
                }
              }
            }

            return (
              <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2.4 }} key={index}>
                <Box
                  sx={{
                    borderRadius: '10px',
                    background: 'var(--module-card-back-color)',
                    position: 'relative',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    '&:hover': {
                      background: 'var(--primary-button-back-opacity)',
                    },

                    border:
                      square?.square_status == 2
                        ? '1px solid var(--primary-button-background-color)'
                        : '1px solid var(--transparent)',
                  }}
                  onClick={() => {
                    square?.square_status !== 0 &&
                      bingo_self !== true &&
                      onClick(
                        square?.card_id,
                        square?.id,
                        square?.schedule_id,
                        square?.square_status
                      );
                  }}
                >
                  <FallBackImg
                    src={square?.logo}
                    alt='card image'
                    width={86}
                    height={86}
                    sx={{
                      width: '100%',
                      maxWidth: '5.375rem',
                      maxHeight: '5.375rem',
                    }}
                  />
                  <Box
                    display={'flex'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    mb={1.2}
                    mt={
                      square?.square_status == 2 || square?.square_status == 0
                        ? 1.2
                        : 2.45
                    }
                    sx={{
                      cursor: disable ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {square?.square_status == 2 ||
                    square?.square_status == 0 ? (
                      <CheckBoxButton
                        checked={square?.square_status == 2 ? true : false}
                        onClick={() => {
                          onClick(
                            square?.card_id,
                            square?.id,
                            square?.schedule_id,
                            square?.square_status
                          );
                        }}
                        disabled={fieldDisable || disable}
                        hasDisplayDisabled={
                          square?.square_status == 2 ? false : !!fieldDisable
                        }
                      />
                    ) : (
                      <ChipStyled
                        label='Verification Pending'
                        className='pending'
                        backgroundColor='transparent'
                        textWrap='nowrap'
                      />
                    )}
                  </Box>
                  {square?.link !== NULL || square?.link ? (
                    <Link href={square?.link} target='_blank'>
                      <Typography
                        fontSize='1rem'
                        fontWeight={400}
                        textAlign='center'
                        color='var(--link-color)'
                      >
                        {square?.name}
                      </Typography>
                    </Link>
                  ) : (
                    <Typography
                      fontSize='1rem'
                      fontWeight={400}
                      textAlign='center'
                      color={
                        square?.status === 1
                          ? 'var(--primary-button-background-color)'
                          : 'var(--placeholder-text-color)'
                      }
                    >
                      {square?.name}
                    </Typography>
                  )}
                </Box>
              </Grid>
            );
          })
        ) : (
          <Grid
            size={{ xs: 12 }}
            display={'flex'}
            alignItems={'center'}
            flexDirection='column'
            alignContent='center'
            mt={10}
          >
            <NoDataFoundSvg line1='Square Not' line2='Available' />
          </Grid>
        )
      ) : (
        <Grid
          size={{ xs: 12 }}
          display={'flex'}
          alignItems={'center'}
          flexDirection='column'
          alignContent='center'
          mt={10}
        >
          <NoDataFoundSvg
            line1={t('Bingo Card')}
            line2={t('Not Available')}
            line3={t('Yet')}
          />
        </Grid>
      )}
    </Grid>
  );
};

export default CardComponent;
