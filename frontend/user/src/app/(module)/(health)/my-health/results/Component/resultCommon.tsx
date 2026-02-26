'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import styled from '@emotion/styled';

// Third-Party Utilities
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _replace from 'lodash/replace';
import _round from 'lodash/round';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _every from 'lodash/every';
import _some from 'lodash/some';

// Custom Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import SelectBox from '@/components/SelectBox';
import RenderHTMLText from '@/components/HTMLText';
import ViewMore from '@/components/ViewMore';
import ChipStyled from '@/components/Chip';
import StyledToggleButton from '@/components/Button/ToggleButton';

// Icons & Images
import { PrintIcon } from '@/images/icons/PrintIcon';

// API & Redux
import { RootState, useSelector } from '@/redux/store';

// Utils & Constants
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { isInvalidNumber } from '@common/helpers/defaults';
import { lightenHexColor } from '@common/helpers/colors';
import Skeleton from '@mui/material/Skeleton';
import ZomoLoadingScreen from '@/components/Zomo_Loading';

const StyledViewMore = styled(ViewMore)`
  /* & p {
    margin: 0 0 10px !important;
  } */

  & strong {
    font-weight: 400;
  }
`;

export const renderCircularChart = (item: any) => (
  <Box className='circlerChart'>
    {item?.label_name && (
      <Typography
        fontSize='1.5rem'
        color={item?.label_color}
        whiteSpace='nowrap'
      >
        {item?.label_name}
      </Typography>
    )}
  </Box>
);

export const RiskBar = ({ item, assSettingListData }: any) => {
  const parsedScore = _round(item?.label_status, 0);
  const validScore = !isInvalidNumber(parsedScore);

  const markerLeft: number = validScore
    ? Math.max(0, Math.min(100, item?.label_status))
    : 0;
  const allZero = _every(item?.label, (opt) => !opt?.percent);
  const hasActiveSegment = _some(item?.label, (opt) => opt?.svg_status > 0);

  return (
    <Box width='100%' className='riskBar'>
      {item?.label && (
        <>
          <Box
            display='flex'
            width='100%'
            className='riskBar'
            position='relative'
          >
            {_map(item?.label, (opt, index) => {
              const isActive = opt?.svg_status > 0;
              const percent = allZero
                ? 100 / _size(item?.label)
                : opt?.percent || 0;
              const isFirst = index === 0;
              const isLast = index === _size(item?.label) - 1;

              const labelColor =
                opt?.color === '#F0F0F0' ? '#c7c7c7' : opt?.color;
              const segmentBox = {
                flexBasis: `${percent}%`,
                position: 'relative',
                textAlign: 'center',
              };

              const colorSegment = {
                height: isActive ? 12 : 8,
                marginTop: isActive ? '-2px' : 0,
                backgroundImage:
                  '-webkit-linear-gradient(top, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.2))',
                backgroundColor: opt?.color || 'transparent',
                borderTopLeftRadius: isFirst ? '100px' : 0,
                borderBottomLeftRadius: isFirst ? '100px' : 0,
                borderTopRightRadius: isLast ? '100px' : 0,
                borderBottomRightRadius: isLast ? '100px' : 0,
              };

              const labelDot = {
                width: '1px',
                height: '0.5em',
                borderRadius: '50%',
                // backgroundColor: labelColor || 'transparent',
                display: 'block',
                margin: '0 auto',
              };
              return (
                <Box key={index} sx={segmentBox}>
                  {/* Color Segment */}
                  <Box sx={colorSegment} />
                  {/* Label */}
                  {opt?.label && opt?.percent !== 0 && (
                    <Box textAlign='center'>
                      <span style={labelDot} />
                      <Typography
                        fontSize='0.75rem'
                        fontWeight={isActive ? 600 : 400}
                        whiteSpace={
                          assSettingListData?.status !== 1 ? 'nowrap' : 'normal'
                        }
                        color={labelColor || 'inherit'}
                      >
                        {opt?.label}
                      </Typography>
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </>
      )}
    </Box>
  );
};

export const FilterComponent = ({
  formik,
  dateLoading,
  assessmentDateList,
  getDateList,
  assSettingListData,
}: {
  formik: any;
  dateLoading: boolean;
  assessmentDateList: any[];
  getDateList: (status: number) => void;
  assSettingListData: any;
}) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  return (
    <>
      <Stack
        direction={'row'}
        gap={1}
        width='100%'
        alignItems={isMobile ? 'stretch' : 'center'}
      >
        <SelectBox
          loading={dateLoading}
          list={assessmentDateList}
          placeHolder='Select Report Date'
          optionKey='created'
          mb={1}
          onChange={(value: any) => {
            formik.setFieldValue('asses', value);
          }}
          disableClearable
          name='asses'
          formik={formik}
          onDropdownOpen={() => {
            getDateList(assSettingListData?.status);
          }}
          width='100%'
          height={40}
        />

        <Button
          height={40}
          width={'30%'}
          className='outline-primary'
          text='Print'
          onClick={() => window.print()}
          startIcon={<PrintIcon />}
        />
      </Stack>
    </>
  );
};

export const ResultContentWrapper = ({
  loading,
  assessmentReportList,
  screeningReportList,
  assSettingListData,
}: {
  loading: boolean;
  assessmentReportList: any[];
  screeningReportList: any[];
  assSettingListData: any;
}) => {
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  const [selectedResultTab, setSelectedResultTab] = useState<number>(0);

  const assessmentReportListsize = _size(assessmentReportList) !== 0;
  const screeningReportListsize = _size(screeningReportList) !== 0;
  const toggleOptions: any[] = [];
  if (assessmentReportListsize) {
    toggleOptions.push({
      label: t('Health Assessment Results'),
      value: 0,
    });
  }
  if (screeningReportListsize) {
    toggleOptions.push({
      label: t('Screening Results'),
      value: assessmentReportListsize ? 1 : 0,
    });
  }
  const getActiveData = () => {
    if (selectedResultTab === 0 && assessmentReportListsize) {
      return {
        data: assessmentReportList,
        isAssessment: true,
        label: t('Health Assessment Results'),
      };
    }
    if (selectedResultTab === 1 && screeningReportListsize) {
      return {
        data: screeningReportList,
        isAssessment: false,
        label: t('Screening Results'),
      };
    }
    // Fallback
    if (assessmentReportListsize) {
      return {
        data: assessmentReportList,
        isAssessment: true,
        label: t('Health Assessment Results'),
      };
    }
    return {
      data: screeningReportList,
      isAssessment: false,
      label: t('Screening Results'),
    };
  };

  const activeTabData = getActiveData();

  // Toggle button change handler
  const handleToggleChange = (
    event: React.MouseEvent<HTMLElement>,
    newValue: number | null
  ) => {
    if (newValue !== null) {
      setSelectedResultTab(newValue);
    }
  };

  // Card rendering logic
  const renderResultCard = (
    item: any,
    index: number,
    isAssessment: boolean
  ) => {
    const labelColor = item?.label_color || '#eee';
    const lighterColor =
      labelColor === '#ccc' || labelColor === '#eee'
        ? '#f5f5f5'
        : lightenHexColor(labelColor, theme === 'dark' ? 70 : 92);

    const lightColorForChip =
      labelColor === '#ccc' || labelColor === '#eee'
        ? '#e0e0e0'
        : lightenHexColor(labelColor, 70);

    // Gender-specific skip logic
    if (
      !isAssessment &&
      ((item?.screening_name === 'H D L Cholesterol Men' &&
        user?.gender === 'female') ||
        (item?.screening_name === 'H D L Cholesterol Women' &&
          user?.gender === 'male'))
    ) {
      return null;
    }

    const showRiskBar = isAssessment
      ? assSettingListData?.status === 0 ||
        !assSettingListData?.status ||
        (assSettingListData?.status === 1 && item?.label_block === 1)
      : true;

    const titleText = isAssessment
      ? assSettingListData?.status === 1
        ? item?.title
        : item?.name
      : item?.name;

    const chart = isAssessment
      ? showRiskBar && renderCircularChart(item)
      : renderCircularChart(item);

    return (
      <Box
        key={index}
        sx={{
          background: `linear-gradient(
            255.32deg,
            ${lighterColor} -50%,
            var(--fitness-cards-background-color) 90%
          )`,
          backdropFilter: 'blur(20px)',
        }}
        mb={3}
        border={`1px solid ${item?.label_color}`}
        borderColor={item?.label_color}
        borderRadius={1}
      >
        <CardStyled
          width='100%'
          height='auto'
          mb={0.5}
          className='cardboxShadow'
          backgroundColor='transparent'
          radius={8}
          textColor='inherit'
        >
          <Stack flexDirection='row' justifyContent='space-between' mb={2}>
            <Typography
              fontSize='1.375rem'
              fontWeight='500'
              color='var(--table-text-color)'
              className='nameColor'
            >
              {titleText}
            </Typography>
            {item?.label_name && (
              <Box className='hideThisPart'>
                <ChipStyled
                  height={'30px'}
                  label={item?.label_name}
                  className={'optional '}
                  backgroundColor={lightColorForChip}
                  textColor={labelColor}
                />
              </Box>
            )}
          </Stack>
          <Grid
            container
            spacing={!_isEmpty(item?.label) ? 2 : 0}
            className='flexClass'
          >
            <Grid
              className='custom-grid-print1'
              size={{
                xs: showRiskBar
                  ? assSettingListData?.status !== 1
                    ? 12
                    : 12
                  : 12,
                sm: showRiskBar
                  ? assSettingListData?.status !== 1
                    ? 12
                    : 6
                  : 12,
              }}
            >
              <StyledViewMore
                {...(!isAssessment ? { additionalText: item?.learn_more } : {})}
                className='hideThisPart'
                description={item?.label_value}
                maxChar={
                  !screeningReportListsize
                    ? 400
                    : showRiskBar
                    ? assSettingListData?.status !== 1
                      ? 200
                      : 120
                    : 350
                }
                title={titleText}
                headerBackgroundColor={item?.label_color}
                isResult={true}
                titleColor='#fff'
                isDisplayReadMore={!isAssessment && item?.label_status > 0}
              />
              {item?.learn_more && (
                <Box className='displaythispart' sx={{ color: '#000' }}>
                  <RenderHTMLText color='#000' text={item?.learn_more} />
                </Box>
              )}
              <Box className='displaythispart' mt={1} sx={{ color: '#000' }}>
                <RenderHTMLText color='#000' text={item?.label_value} />
              </Box>
            </Grid>

            <Grid
              size={{
                xs: 12,
                sm: assSettingListData?.status !== 1 ? 12 : 6,
              }}
              display='flex'
              alignItems='flex-end'
              className='custom-grid-print2'
            >
              <RiskBar item={item} assSettingListData={assSettingListData} />
              {chart}
            </Grid>
          </Grid>
        </CardStyled>
      </Box>
    );
  };

  if (loading) {
    return (
      <Box>
        <ZomoLoadingScreen />
      </Box>
    );
  }

  if (isMobile || isTablet) {
    return (
      <Box className='print-this'>
        <Box className='hideThisPart'>
          {toggleOptions.length > 1 && (
            <StyledToggleButton
              value={selectedResultTab}
              onChange={handleToggleChange}
              options={toggleOptions}
              width='100%'
              height='40px'
              mb='24px'
            />
          )}
        </Box>

        {activeTabData && (
          <Box>
            <Typography
              variant='h6'
              mb={3}
              sx={{
                fontSize: '1.125rem',
                fontWeight: 600,
                color: 'var(--table-text-color)',
              }}
            >
              {t(activeTabData.label)}
            </Typography>

            {_map(activeTabData.data, (item, index) =>
              renderResultCard(item, index, activeTabData.isAssessment)
            )}
          </Box>
        )}
      </Box>
    );
  }

  // **DESKTOP VIEW: Original Grid**
  return (
    <Grid container spacing={3} className='print-this'>
      {_map(
        [
          {
            data: assessmentReportList,
            sizeCheck: assessmentReportListsize,
            title: t('Health Assessment Results'),
            colSize: screeningReportListsize ? 6 : 12,
            isAssessment: true,
          },
          {
            data: screeningReportList,
            sizeCheck: screeningReportListsize,
            title: t('Screening Results'),
            colSize: assessmentReportListsize ? 6 : 12,
            isAssessment: false,
          },
        ],
        ({ data, sizeCheck, title, colSize, isAssessment }, listIndex) =>
          sizeCheck && (
            <Grid
              key={listIndex}
              size={{
                xs: 12,
                sm: 12,
                md: colSize,
                xl: colSize,
              }}
              className='hiddenBorder'
            >
              <Typography
                variant='h6'
                mb={3}
                className='mainHeading'
                mt={
                  assSettingListData?.status !== 1 && !(isMobile || isTablet)
                    ? 3
                    : 0
                }
              >
                {title}
              </Typography>

              {_map(data, (item, index) =>
                renderResultCard(item, index, isAssessment)
              )}
            </Grid>
          )
      )}
    </Grid>
  );
};
