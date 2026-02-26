// Libraries
import { useState, useEffect, Fragment } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import HTMLText from '@/components/HTMLText';
import Results from './results';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { StatusSectionStyled } from '@/styles/common';

// API
import { useApiQueries } from '@/api';

const CustomCardStyled = styled(Box)`
  @media print {
    .displaythispart {
      display: block; /* Force display: block during printing */
    }
    .hideThisPart {
      display: none; /* Force display: block during printing */
    }
    /* .hiddenBorder {
      border: 1px solid #ddd;
    } */
    .borderBottom {
      border-bottom: 1px solid #ddd;
    }
    .cardboxShadow {
      box-shadow: none !important;
      color: '#000';
    }
    .mainHeading {
      color: #000;
      font-size: 1.5rem;
      font-weight: 600;
      padding-left: 24px;
      margin-top: 24px;
      /* text-align: center ; */
    }

    .nameColor {
      color: #000;
    }

    .removePadding {
      padding: 0;
      box-shadow: none;
    }
    .custom-grid-print1 {
      width: 75%;
      flex-basis: 75%;
      max-width: 75%;
      padding: 0;
      box-sizing: border-box;
    }
    .custom-grid-print2 {
      width: 20%;
      flex-basis: 20%;
      max-width: 20%;
      padding: 0;
      box-sizing: border-box;
      justify-content: center;
      align-items: center;
    }
    .flexClass {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
    }
    .riskBar {
      display: none;
    }
    .circlerChart {
      display: block; /* Force display: block during printing */
    }
  }

  @media screen {
    .displaythispart {
      display: none;
    }
    .hideThisPart {
      display: block;
    }
    .hiddenBorder {
      border: none;
    }
    .borderBottom {
      border-bottom: none;
    }
    .cardboxShadow {
      border: 1px solid transparent !important;
      color: var(--card-text-color);
    }
    .circlerChart {
      display: none;
    }
  }
`;

const EHRResults = ({ organizationId, userId }: any) => {
  const { getListQuery, getOneQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [userDetails, setUserDetails] = useState<any>(NULL);
  const [listingLoading, setListingLoading] = useState<boolean | string>(false);
  const [datesList, setDatesList] = useState<any[]>(EMPTY_ARRAY);
  const [selectedReportDate, setSelectedReportDate] = useState<any>(NULL);
  const [assessmentSettingDetails, setAssessmentSettingDetails] =
    useState<any>(NULL);
  const [assessmentReportList, setAssessmentReportList] =
    useState<any[]>(EMPTY_ARRAY);
  const [screeningReportList, setScreeningReportList] =
    useState<any[]>(EMPTY_ARRAY);

  const getDateList = async () => {
    setListingLoading('reportDate');
    try {
      const response: any = await getListQuery(
        '/health-assessment/assessments/results-date',
        {
          user_id: userId,
          status: 1,
        }
      );
      if (response?.data?.success) {
        setDatesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getResultDetails = async (date?: any, isDateSelected?: boolean) => {
    if (isDateSelected) {
      setListingLoading('report-loading');
    } else {
      setLoading(true);
    }
    try {
      const response: any = await getListQuery(
        '/health-assessment/assessments/results',
        {
          org_id: organizationId,
          user_id: userId,
          status: 1,
          assess_date: date?.asses || date?.created || UNDEFINED,
          bio_id: date?.bio_id || UNDEFINED,
        }
      );
      if (response?.data?.success) {
        setAssessmentReportList(response?.data?.data?.assessment_results);
        setScreeningReportList(response?.data?.data?.screening_results);
        setListingLoading(false);
        return setLoading(false);
      }
      setListingLoading(false);
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUserDetails = async () => {
    try {
      const response: any = await getOneQuery('/user/get-one', {
        id: userId,
      });
      if (response?.data?.success) {
        return setUserDetails(response?.data?.data);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getAssessmentSettings = async () => {
    try {
      const response: any = await getOneQuery(
        '/health-assessment/settings/get-one',
        {
          organization_id: organizationId,
          flag: 1,
        }
      );
      if (response?.data?.success) {
        return setAssessmentSettingDetails(response?.data?.data);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    getUserDetails();
    getAssessmentSettings();
    getResultDetails();
  }, []);

  const assessmentReportListSize = _size(assessmentReportList) !== 0;
  const screeningReportListSize = _size(screeningReportList) !== 0;

  if (loading)
    return (
      <Fragment>
        <Skeleton
          variant='rounded'
          width='100%'
          height='20px'
          sx={{ marginBottom: 2 }}
        />
        <Skeleton
          variant='rounded'
          width='100%'
          height='100px'
          sx={{ marginBottom: 2 }}
        />
        <Skeleton
          variant='rounded'
          width='100%'
          height='100px'
          sx={{ marginBottom: 4 }}
        />
        <Grid container spacing={3}>
          {_map(Array(2), (_, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} key={index}>
              <Skeleton
                variant='rounded'
                width='50%'
                height='20px'
                sx={{ marginBottom: 3 }}
              />
              <Skeleton
                variant='rounded'
                width='100%'
                height='120px'
                sx={{ marginBottom: 3 }}
              />
              <Skeleton variant='rounded' width='100%' height='120px' />
            </Grid>
          ))}
        </Grid>
      </Fragment>
    );

  return (
    <CustomCardStyled>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Results</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Box>
            <SelectBox
              list={datesList}
              name='reportDate'
              placeHolder='-Select Report Date-'
              value={selectedReportDate}
              onDropdownOpen={() => getDateList()}
              onChange={(value: any) => {
                setSelectedReportDate(value);
                getResultDetails(value, true);
              }}
              optionKey='created'
              loading={listingLoading === 'reportDate'}
              width={225}
            />
          </Box>
          {/* <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Print'
              onClick={() => window.print()}
              endIcon={<PrintIcon />}
              width={100}
            />
          </Box> */}
        </Grid>
      </Grid>
      <HTMLText text={assessmentSettingDetails?.result_top_decscription} />
      <HTMLText text={assessmentSettingDetails?.result_bottom_decscription} />
      <Grid container columnSpacing={3} className='print-this' marginTop={3}>
        {_map(
          [
            {
              data: assessmentReportList,
              sizeCheck: assessmentReportListSize,
              title: 'Health Assessment Results',
              colSize: screeningReportListSize ? 6 : 12,
              isAssessment: true,
            },
            {
              data: screeningReportList,
              sizeCheck: screeningReportListSize,
              title: 'Screening Results',
              colSize: assessmentReportListSize ? 6 : 12,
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
                <Typography fontSize={20} fontWeight={600}>
                  {title}
                </Typography>
                {_map(data, (item, index) => (
                  <Results
                    isAssessment={isAssessment}
                    userDetails={userDetails}
                    assessmentSettingDetails={assessmentSettingDetails}
                    listingLoading={listingLoading}
                    item={item}
                    key={index}
                  />
                ))}
              </Grid>
            )
        )}
      </Grid>
    </CustomCardStyled>
  );
};

export default EHRResults;
