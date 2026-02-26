'use client';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import styled from '@emotion/styled';
import { useRef, useState } from 'react';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import {
  AccessoriesColorSvg,
  HairColorSvg,
  SkinToneSvg,
  T_ShirtColorSvg,
  BackgroundColorSvg,
} from './zomoAvatarSvgs';
import { StatciData } from './ColorPaletsMockdata';
import _slice from 'lodash/slice';
import ColorPicker from '@/components/ColorPicker';
import { useFormik } from 'formik';
import { NULL } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const StyledColorBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'selected' && prop !== 'colorCode',
})<{
  selected?: boolean;
  colorCode?: string;
}>`
  background-color: ${(props: any) => props.colorCode};
  height: 64px;
  width: 100%;
  max-width: 70px;
  margin-bottom: 1.5rem;
  border-radius: 8px;
  box-shadow: 2px 3px 4px 0px var(--skeletan-color);
  margin-top: 12px;
  border: ${({ selected }) => (selected ? '1px solid ' : '')};

  scale: ${({ selected }) => (selected ? '1.1 ' : '')};

  &.picker {
    background: conic-gradient(
      from 90deg,
      violet,
      indigo,
      blue,
      green,
      yellow,
      orange,
      red,
      violet
    );
    opacity: 0.75;
  }
  &:hover {
    box-shadow: 2px 3px 4px 0px var(--skeletan-color);
    cursor: pointer;
    scale: 1.1;
    transition: 0.3s;
  }
  &&.border-set {
    input {
      border: 1px solid #e4e4e4;
    }
  }
  input[type='color'] {
    max-width: 70px;
    width: 100%;
    height: 100%;
    border-radius: 8px;
    cursor: pointer;
    -webkit-appearance: none;
    background: transparent;
    text-transform: uppercase;
  }

  input[type='color']::-webkit-color-swatch-wrapper {
    padding: 0;
    border-radius: 8px;
  }

  input[type='color']::-webkit-color-swatch {
    border: none;
    border-radius: 8px;
  }
`;

const AvatarsBox = styled(Box)<{ selected: boolean }>`
  border-radius: 8px;
  max-height: 44px;
  min-height: 44px;
  height: 100%;
  width: 100%;
  margin-top: 1.25rem;
  cursor: pointer;
  border: 1px solid #d8d8d8;
  background-color: ${({ selected }) =>
    selected ? 'var(--primary-button-back-opacity)' : ''};
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover {
    scale: 1.02;
    transition: 0.2s;
    background-color: var(--primary-button-back-opacity);
  }
`;

const avatarOptions = {
  SkinToneSvg,
  HairColorSvg,
  T_ShirtColorSvg,
  AccessoriesColorSvg,
  BackgroundColorSvg,
};

const RightLayout = ({
  expandedSectionId,
  handleSeeAll,
  handleSeeLess,
  handleCardClick,
  selectedCards,
}: any) => {
  const { t } = useTranslation();
  const [selectedCateCards, setSelectedCards] = useState<any>('');
  const [selectedCardsIcon, setSelectedCardsIcon] = useState<any>('');
  const colorInput: any = useRef(NULL);

  const onClickColorPicker = () => {
    colorInput.current.click();
  };

  const handleCategClick = (id: any, IconSvgComponent: any) => {
    setSelectedCardsIcon(IconSvgComponent);
    setSelectedCards(id);
  };

  return (
    <Box borderLeft={'1px solid #D8D8D8'} width={'100%'}>
      <Box padding='1.25rem'>
        <Stack
          direction='row'
          justifyContent='space-between'
          alignItems='center'
          spacing={2}
        >
          <Typography variant='caption' fontWeight={500}>
            {t('Customize')}
          </Typography>

          <Typography
            variant='caption'
            fontWeight={400}
            color='var(--link-color)'
            onClick={() => setSelectedCards('')}
            sx={{ cursor: 'pointer' }}
          >
            {selectedCateCards !== '' && t('Reset')}
          </Typography>
        </Stack>

        <Grid container spacing={2} justifyContent={'space-between'}>
          {_map(
            Object.values(avatarOptions),
            (IconSvgComponent, index: any) => (
              <Grid size={{ xs: 2 }} key={index}>
                <AvatarsBox
                  selected={selectedCateCards === index}
                  onClick={() => handleCategClick(index, IconSvgComponent)}
                >
                  <IconSvgComponent />
                </AvatarsBox>
              </Grid>
            )
          )}
        </Grid>
      </Box>
      <Divider
        sx={{
          backgroundColor: 'var(--divider-color)',
          marginBottom: '1.25rem',
        }}
      />
      <Box padding='0 1.25rem'>
        {selectedCateCards === '' ? (
          _map(StatciData, (staticData: any, index: any) => {
            return (
              <Grid size={{ xs: 12 }} key={index}>
                <Box
                  display='flex'
                  flexDirection='row'
                  alignItems='center'
                  gap={2}
                >
                  <staticData.icon />
                  <Typography variant='caption' fontWeight={400}>
                    {t(staticData?.title)}
                  </Typography>
                </Box>
                <Grid container spacing={2}>
                  {_map(_slice(staticData?.cards, 0, 4), (card: any) => (
                    <Grid size={{ xs: 3 }} key={card?.id} paddingTop={0}>
                      <StyledColorBox
                        colorCode={card?.colorCode}
                        selected={selectedCards[index] === card?.id}
                        onClick={() =>
                          handleCardClick(index, card?.id, card?.colorCode)
                        }
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            );
          })
        ) : (
          <Grid size={{ xs: 12 }}>
            <Box display='flex' flexDirection='row' alignItems='center' gap={2}>
              {selectedCardsIcon}
              <Typography variant='caption' fontWeight={400}>
                {t(StatciData[selectedCateCards]?.title)}
              </Typography>
            </Box>
            <Grid container spacing={2}>
              {_map(
                StatciData[selectedCateCards]?.cards,
                (card: any, index: any) => (
                  <Grid
                    size={{ xs: 3, sm: 3, md: 3, lg: 3 }}
                    key={card?.id}
                    paddingTop={0}
                  >
                    <StyledColorBox
                      colorCode={card?.colorCode}
                      selected={selectedCards[card?.id] === card?.id}
                      onClick={() =>
                        handleCardClick(
                          selectedCateCards,
                          card?.id,
                          card?.colorCode
                        )
                      }
                      sx={{
                        marginBottom: '0px !important',
                      }}
                    />
                  </Grid>
                )
              )}
              <Grid size={{ xs: 6, sm: 4, md: 4, lg: 3 }} paddingTop={0}>
                <StyledColorBox className='picker' onClick={onClickColorPicker}>
                  <input
                    type='color'
                    ref={colorInput}
                    style={{
                      opacity: 0,
                    }}
                    name={'button_color'}
                    onChange={(e) =>
                      handleCardClick(
                        selectedCateCards,
                        'button_color',
                        e.target.value
                      )
                    }
                  />
                </StyledColorBox>
              </Grid>
            </Grid>
          </Grid>
        )}
      </Box>
    </Box>
  );
};

export default RightLayout;
