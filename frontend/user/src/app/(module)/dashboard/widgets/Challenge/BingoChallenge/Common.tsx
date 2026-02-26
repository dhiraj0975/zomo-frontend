import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _isEmpty from 'lodash/isEmpty';
import _slice from 'lodash/slice';
import _findIndex from 'lodash/findIndex';
import { Fragment } from 'react';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import FallBackImg from '@/components/FallBackImage/FallBackImg';

export const TabPanel = ({
  activeTopTab,
  bingoData,
  activeWeek,
  CardWeekRelation,
}: any) => {
  if (activeTopTab === 0) {
    const isArray = (value: unknown): value is any[] => Array.isArray(value);

    return (
      <Fragment>
        {CardWeekRelation ? (
          <CardComponent currentCardData={activeWeek?.carddata?.[0]} />
        ) : (
          'cards' in bingoData?.data &&
          isArray(bingoData?.data?.cards) && (
            <CardComponent currentCardData={bingoData?.data?.cards?.[0]} />
          )
        )}
      </Fragment>
    );
  }

  return (
    <Fragment>
      {CardWeekRelation ? (
        <CardComponent currentCardData={activeWeek?.carddata?.[0]} />
      ) : (
        <CardComponent currentCardData={bingoData?.data?.completedcard} />
      )}
    </Fragment>
  );
};

export const CardComponent = ({ currentCardData }: any) => {
  const { t } = useTranslation();
  return (
    <>
      {currentCardData && currentCardData?.square ? (
        !_isEmpty(currentCardData?.square) ? (
          _map(currentCardData?.square, (square: any, index: any) => {
            return (
              <Grid size={{ xs: 6, sm: 2.4, md: 4, lg: 2.4 }} key={square?.id}>
                <Box
                  sx={{
                    borderRadius: '10px',
                    background: 'var(--module-card-back-color)',
                    position: 'relative',
                    padding: '16px',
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
                >
                  <FallBackImg
                    src={square?.logo}
                    alt='Hotspot Image'
                    width={60}
                    height={60}
                    sx={{
                      width: '100%',
                      maxWidth: '60px',
                      maxHeight: '60px',
                    }}
                  />

                  <Typography
                    fontSize='0.875rem'
                    fontWeight={400}
                    mt={1}
                    textAlign='center'
                    color={
                      square?.square_status == 2
                        ? 'var(--theme-color)'
                        : 'var(--placeholder-text-color)'
                    }
                  >
                    {square?.name}
                  </Typography>
                </Box>
              </Grid>
            );
          })
        ) : (
          <Typography>
            {t('Bingo Card Not Available Yet or Square Not Available Yet')}
          </Typography>
        )
      ) : (
        <Typography>{t('Bingo Card Not Available Yet')}</Typography>
      )}
    </>
  );
};
