'use client';

import React, { forwardRef, Fragment } from 'react';
import styled from '@emotion/styled';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import ModuleNameTitle from '../ModuleNameTitle';
import { useTranslation } from '@/contexts/LangContext';
import { WaitingSvgFile } from '@/images/common/waitingSvgFile';
import { getSingularPluralLabel } from '@common/helpers/defaults';

interface CardWrapperProps {
  className?: string;
  height?: string | number | undefined;
  minHeight?: string | number | undefined;
  maxHeight?: string | number | undefined;
  ModelTitle?: any;
  width?: string | number | undefined;
  mb?: string | number | undefined;
  IncardTitleColor?: string | undefined;
  backgroundColor?: string | undefined;
  borderColor?: string | undefined;
  textColor?: string | undefined;
  filterHere?: any;
  ChallengeFilter?: any;
  radius?: number | string | undefined;
  border?: any;
  fontSize?: number | undefined;
  marginLeft?: string | number | undefined;
  marginTop?: string | number | undefined;
  ml?: string | number | undefined;
  p?: string | number | undefined;
  pt?: string | number | undefined;
  pb?: string | number | undefined;
  pl?: string | number | undefined;
  pr?: string | number | undefined;
  boxShadow?: any;
  overflow?: any;
  testAlign?: any;
  scrollbar?: any;
  responseData?: any;
  usedFor?: any;
  setMaxHeightCondition?: boolean;
  innerMaxHeight?: any;
  innerOverflow?: any;
  IncardTitle?: any;
  bordercolor?: any;
  loading?: boolean;
  startIcon?: any;
  children?: any;
  IncardTitleXS?: number;
  id?: any;
  ChallengeFilterMD?: number;
  IncardTitlemd?: number;
  display?: string | undefined;
}

const CardWrapper = styled(Card, {
  shouldForwardProp: (prop) =>
    ![
      'ModelTitle',
      'minHeight',
      'marginLeft',
      'backgroundColor',
      'borderColor',
      'textColor',
      'boxShadow',
      'testAlign',
      'maxHeight',
      'marginTop',
    ].includes(prop),
})<CardWrapperProps>`
  &&.MuiCard-root {
    height: ${({ height }: any) => height || '100%'};
    min-height: ${({ minHeight }: any) => minHeight};
    max-height: ${({ maxHeight }: any) => maxHeight};
    width: ${({ width }: any) => width || '100%'};
    margin-bottom: ${({ mb }: any) => mb || 24}px;
    background-color: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--card-background-color)'};
    border-color: ${({ borderColor }: any) => borderColor || 'none'};
    color: ${({ textColor }: any) => textColor || 'var(--card-text-color)'};
    border-radius: ${({ radius }: any) => radius || 12}px;
    // font-size: ${({ fontSize }: any) => fontSize || 18}px !important;
    margin-top: ${({ marginTop }: any) => marginTop || 0}px;
    margin-left: ${({ ml }: any) => ml || 0}px;
    box-shadow: ${({ boxShadow }: any) => boxShadow || 'none'};
    padding: ${({ p }: any) => p || '1.5rem'};
    padding-top: ${({ pt }: any) => pt}px;
    padding-bottom: ${({ pb }: any) => pb}px;
    padding-left: ${({ pl }: any) => pl}px;
    padding-right: ${({ pr }: any) => pr}px;
    border: ${({ border }: any) => border || 'none'};
    text-align: ${({ testAlign }: any) => testAlign || 'left'};
    overflow: ${({ overflow }: any) => overflow};

    ::-webkit-scrollbar {
      display: ${({ scrollbar }: any) => scrollbar || 'none'};
    }
  }
`;

const CardStyled = forwardRef<any, CardWrapperProps>(
  (
    {
      className,
      minHeight,
      height,
      ModelTitle,
      IncardTitle,
      IncardTitleColor,
      width,
      maxHeight,
      border,
      testAlign,
      filterHere,
      ChallengeFilter,
      marginLeft,
      backgroundColor,
      bordercolor,
      textColor,
      radius,
      loading,
      startIcon,
      fontSize,
      boxShadow,
      overflow,
      marginTop,
      mb,
      ml,
      p,
      pt,
      pb,
      pl,
      pr,
      children,
      scrollbar,
      responseData,
      usedFor,
      setMaxHeightCondition = false,
      innerMaxHeight,
      innerOverflow,
      IncardTitleXS = 12,
      IncardTitlemd,
      id,
      ChallengeFilterMD = 8,
      display,
    },
    ref
  ) => {
    const { t } = useTranslation();
    return (
      <Fragment>
        {ModelTitle && <ModuleNameTitle title={ModelTitle} />}

        <CardWrapper
          ref={ref}
          className={className ?? ''}
          height={height || 'auto'}
          ModelTitle={ModelTitle}
          width={width}
          minHeight={minHeight}
          marginLeft={marginLeft}
          backgroundColor={backgroundColor}
          borderColor={bordercolor}
          textColor={textColor}
          radius={radius}
          border={border}
          fontSize={fontSize}
          boxShadow={boxShadow}
          overflow={maxHeight && overflow}
          maxHeight={maxHeight}
          testAlign={testAlign}
          marginTop={marginTop}
          scrollbar={scrollbar}
          ml={ml}
          p={p}
          pt={pt}
          pb={pb}
          pl={pl}
          pr={pr}
          mb={mb}
          id={id}
          sx={{ display: display || 'block' }}
        >
          {loading ? (
            <CircularProgress size={20} color='inherit' />
          ) : (
            <Fragment>
              {startIcon || IncardTitle || filterHere || ChallengeFilter ? (
                <Grid
                  container
                  spacing={{ xs: 1, md: 0 }}
                  justifyContent='space-between'
                >
                  {startIcon}
                  {IncardTitle && (
                    <Grid
                      size={{
                        xs: IncardTitleXS,
                        sm: 12,
                        md: IncardTitlemd || 4,
                      }}
                      mb={setMaxHeightCondition ? 3 : 0}
                    >
                      <Typography
                        variant='h3'
                        fontWeight={500}
                        whiteSpace={
                          !filterHere && !ChallengeFilter ? 'nowrap' : 'normal'
                        }
                        color={IncardTitleColor || 'var(--theme-color)'}
                      >
                        {t(IncardTitle)}
                      </Typography>
                    </Grid>
                  )}
                  {filterHere && (
                    <Grid
                      container
                      size={{ xs: 12, sm: 12, md: 8 }}
                      justifyContent='end'
                      padding={0}
                    >
                      {filterHere}
                    </Grid>
                  )}
                  {ChallengeFilter && (
                    <Grid size={{ xs: 12, sm: 12, md: ChallengeFilterMD }}>
                      <Box
                        display={'flex'}
                        justifyContent={'flex-end'}
                        alignItems={'center'}
                        padding={0}
                      >
                        {ChallengeFilter}
                      </Box>
                    </Grid>
                  )}
                </Grid>
              ) : null}

              {usedFor === 'challenge' &&
              responseData?.challengeDetails?.xdayremain > 0 ? (
                <Grid
                  size={{ xs: 12 }}
                  display={'flex'}
                  alignItems={'center'}
                  flexDirection='column'
                  alignContent='center'
                >
                  <WaitingSvgFile
                    width='24rem'
                    height='24rem'
                    line1={`${getSingularPluralLabel(
                      responseData?.challengeDetails?.xdayremain,
                      t('Days Left'),
                      t('Day Left'),
                      true
                    )}`}
                  />
                </Grid>
              ) : setMaxHeightCondition ? (
                <Box
                  sx={{
                    maxHeight: innerMaxHeight,
                    overflow: innerOverflow,
                  }}
                >
                  {children}
                </Box>
              ) : (
                children
              )}
            </Fragment>
          )}
        </CardWrapper>
      </Fragment>
    );
  }
);
export default CardStyled;
