import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import { useTranslation } from '@/contexts/LangContext';
import Link from 'next/link';
import { EmptySvgs } from '@/images/module/media';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ActionButton from '@/components/Table/actionButton';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import ChipStyled from '@/components/Chip';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { NULL } from '@common/constants/defaults';

const BackOutCard = ({ cards, onClick, data }: any) => {
  const { t } = useTranslation();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  return (
    <div>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Box
            width='100%'
            bgcolor='var(--module-card-back-color)'
            padding={2}
            mb={2}
          >
            <Typography variant='h2' fontWeight={500} textAlign='center'>
              {cards.name}
            </Typography>
          </Box>
        </Grid>
        {cards && cards?.square ? (
          !_isEmpty(cards?.square) ? (
            _map(cards?.square, (square: any, index: any) => {
              let disabled = true;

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
                      pointerEvents:
                        square?.square_status == 2 || square?.square_status == 1
                          ? 'none'
                          : 'auto',
                      border:
                        square?.square_status == 2
                          ? '1px solid var(--primary-button-background-color)'
                          : '1px solid var(--transparent)',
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
                        pointerEvents: disabled ? 'none' : 'auto',
                      }}
                    >
                      {data?.sc?.card_week_relation == 1 ? (
                        square?.square_status == 2 ||
                        square?.square_status == 0 ? (
                          <CheckBoxButton
                            disabled={fieldDisable || disabled}
                            checked={square?.square_status == 2 ? true : false}
                            onClick={() => {
                              onClick(
                                square?.card_id,
                                square?.id,
                                square?.schedule_id
                              );
                            }}
                            hasDisplayDisabled={
                              square?.square_status == 2
                                ? false
                                : !!fieldDisable
                            }
                          />
                        ) : (
                          <ChipStyled
                            label='Verification Pending'
                            className='pending'
                            backgroundColor='transparent'
                            textWrap='nowrap'
                          />
                        )
                      ) : (
                        <CheckBoxButton
                          disabled={fieldDisable || disabled}
                          checked={true}
                          onClick={() => {
                            onClick(
                              square?.card_id,
                              square?.id,
                              square?.schedule_id
                            );
                          }}
                          hasDisplayDisabled={false}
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
    </div>
  );
};

export default BackOutCard;
