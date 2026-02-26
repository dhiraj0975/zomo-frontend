'use client';

// components/ActivityCard.tsx
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _some from 'lodash/some';

import RenderDayFields from './renderDayFields';
import ChipStyled from '@/components/Chip';

// Styling Libraries
import styled from '@emotion/styled';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  border-radius: 30px;
  background-color: var(--body-background-color);
  padding: 24px;
  min-height: 180px;
  height: 100%;
  width: 100%;
  position: relative;
  transform-style: preserve-3d; /* Enables 3D transforms */
  transition: transform 0.6s;
  cursor: pointer;

  &.disbledCard {
    :before {
      content: '';
      background-color: #000000b2;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: 12px;
      z-index: 3;
    }
  }
`;

const FrontContent = styled.div`
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* Hides the back side when flipped */
`;

const BackContent = styled.div`
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* Hides the front side when flipped */
  transform: rotateY(180deg); /* Flips the back side */
`;

interface ActivityCardProps {
  day: any; // Replace `any` with a proper type for `day`
  index: number;
  flippedCards: number[];
  mockCompleteStatus: Record<number, number>;
  mockFlipStatus: Record<number, number>;
  handleFlip: ({ day, side }: { day: any; side?: string }) => void;
  disableCard: (id: number) => void;
  flipLoading?: boolean;
  data: any; // Replace `any` with a proper type for `data`
  section: any; // Replace `any` with a proper type for `section`
  refreshList: () => void;
  fieldDisable?: boolean; // Optional prop to disable fields
}

const ActivityCard: React.FC<ActivityCardProps> = ({
  day,
  index,
  flippedCards,
  section,
  mockCompleteStatus,
  mockFlipStatus,
  handleFlip,
  disableCard,
  refreshList,
  data,
  fieldDisable,
}) => {
  const { t } = useTranslation();
  const [cardCompleteStatus, setCardCompleteStatus] = React.useState<number>(0);
  const processedDesc = day?.days?.manual_desc?.replace(
    /<a\s+([^>]*href=['"][^'"]+['"][^>]*)>/gi,
    '<a $1 target="_blank" rel="noopener noreferrer">'
  );

  return (
    <StyledBox
      className={
        flippedCards.includes(day?.id)
          ? 'flipped'
          : day?.status === 1 ||
            cardCompleteStatus === 1 ||
            day?.complete === true ||
            mockCompleteStatus[section?.id] === 1
          ? 'disbledCard'
          : fieldDisable
          ? 'disbledCard'
          : ''
      }
      sx={{
        transform: flippedCards.includes(day?.id)
          ? 'rotateY(180deg)'
          : 'rotateY(0deg)',
      }}
    >
      <Box
        component='span'
        sx={{
          cursor: 'pointer',
          position: 'absolute',
          top: '0',
          right: flippedCards.includes(day?.id) ? 'unset' : '-1px',
          left: flippedCards.includes(day?.id) ? '1px' : 'unset',
          zIndex: 3,
        }}
        onClick={(event: any) => {
          event?.preventDefault();
          event?.stopPropagation(); // Prevent parent click event
          if (fieldDisable) return;
          handleFlip({ day, side: 'front' });
        }}
      >
        <ChipStyled
          height='100%'
          minheight='26px'
          backgroundColor='var(--flip-card-chip-bgcolor)'
          textColor='#111827'
          label={
            flippedCards.includes(day?.id)
              ? 'Back to Activity'
              : 'Flip to Learn More'
          }
          fontSize={10}
          weight='500'
          sx={{
            borderRadius: '0px !important',
            borderTopRightRadius: '12px !important',
            transform: flippedCards.includes(day?.id)
              ? 'rotateY(180deg)'
              : 'rotateY(0deg)',
          }}
        />
      </Box>
      {!flippedCards.includes(day?.id) ? (
        <FrontContent>
          <Box
            display='flex'
            flexDirection='column'
            gap={2}
            justifyContent={'space-between'}
            height='100%'
          >
            <Box>
              {day?.days?.logofile && (
                <FallBackImg
                  src={day?.days?.logofile}
                  fallbackSrcSize={{ width: 500, height: 500 }}
                  alt='Logo'
                  width={50}
                  height={50}
                  sx={{
                    width: '100%',
                    height: '147px',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    background: 'var(--card-background-color)',
                    borderRadius: '8px',
                    marginBottom: '10px',
                  }}
                />
              )}
              {data?.sc?.is_hide_daylabel === 0 && (
                <Typography variant='body2' fontWeight={500}>
                  {data?.sc?.is_nolimit === 0 ? t('Day') : t('Activity')}{' '}
                  {index + 1}
                </Typography>
              )}
              <Typography
                fontWeight={400}
                color='var(--body-text-color)'
                mt={3}
              >
                {day?.days?.manual_activity}
              </Typography>
            </Box>

            <RenderDayFields
              fieldDisable={fieldDisable}
              section={day}
              data={data}
              mockFlipStatus={mockFlipStatus}
              disableCard={() => disableCard(day?.days?.id)}
              cardCompleteStatus={mockCompleteStatus[section?.id] === 1}
              getCardCompleteStatus={(id: any) => setCardCompleteStatus(id)}
              refreshList={refreshList}
            />
          </Box>
        </FrontContent>
      ) : (
        <BackContent>
          <Box mt={3}>
            <Typography
              fontSize={16}
              fontWeight={500}
              mb={2}
              color='var(--body-text-color)'
              dangerouslySetInnerHTML={{ __html: processedDesc }}
            />
          </Box>
        </BackContent>
      )}
    </StyledBox>
  );
};

export default ActivityCard;
