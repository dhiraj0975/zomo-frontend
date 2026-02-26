import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import { Vector } from './svgs';
import Link from 'next/link';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _find from 'lodash/find';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import _filter from 'lodash/filter';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const WidgetCards = ({
  data,
  handleBillboardClick,
}: {
  data: any;
  handleBillboardClick: (card: any, index: number) => void;
}) => {
  const { t } = useTranslation();
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <Box sx={{ width: '100%' }} marginBottom='24px'>
      <Grid container spacing={isTablet || isMobile ? 1.75 : 3}>
        {_map(data, (card, index) => {
          return (
            <Grid size={{ xs: 6, sm: 3 }} key={index}>
              <Box
                position='relative'
                borderRadius='12px'
                sx={{
                  backgroundColor: 'var(--card-background-color)',
                }}
              >
                <Link
                  href={card?.square_img_link}
                  target='_blank'
                  className='display-flex'
                  onClick={() => handleBillboardClick(card, index)}
                >
                  <FallbackImage
                    src={isMobile ? card?.mob_square_img : card?.square_img}
                    alt='image'
                    width={382}
                    height={156}
                    sx={{
                      borderRadius: '12px',
                      width: '100% !important',
                      maxWidth: '23.875rem',
                      height: 'auto !important',
                      maxHeight: '9.75rem',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: { xs: '8px', md: '14px' },
                      right: { xs: '8px', md: '14px' },
                      width: { xs: '12px', md: '20px' },
                      height: { xs: '12px', md: '20px' },
                      cursor: 'pointer',
                      svg: {
                        width: '100%',
                        height: '100%',
                      },
                    }}
                  >
                    <Vector fillColor='#000000' />
                  </Box>
                </Link>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default WidgetCards;
