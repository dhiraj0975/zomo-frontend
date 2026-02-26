import React, { Fragment } from 'react';
import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLText from '@/components/HTMLText';
import { RootState, useSelector } from '@/redux/store';
import { lightenHexColor } from '@common/helpers/colors';
import ChipStyled from '@/components/Chip';
import { BiometricCard, RiskBar } from './Component/common';
import moment from 'moment';
import { Recommendations } from './Component/Recommendations';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const Biometricresult = ({ widgetLoading, data }: any) => {
  const { t } = useTranslation();
  const { theme } = useSelector((state: RootState) => state.commonSlice);

  return (
    <CardStyled width='100%' height='100%'>
      <ToolBar currentTitle='Healthy Biometrics Program' isViewall={false} />

      <Box>
        {(data?.widgetbioTop || !_isEmpty(data?.widgetbioheader)) && (
          <Box
            p={2}
            borderRadius='8px'
            bgcolor='#F8FFF2'
            mb={3}
            display={'flex'}
            gap={1.2}
          >
            <CheckCircleOutlineIcon fontSize='small' color='success' />
            <Box flexGrow={1}>
              <Typography color='#4CAF50' component={'div'}>
                <RenderHTMLText text={data?.widgetbioTop} />
              </Typography>
              {!_isEmpty(data?.widgetbioheader) && (
                <Grid container mt={'0.8rem'}>
                  {_map(data.widgetbioheader, (item, index) => (
                    <Grid
                      size={{
                        xs: 12,
                        sm: 12,
                        md: 4,
                        lg: 4,
                        xl: 3,
                      }}
                      display={'flex'}
                      alignItems='center'
                      gap={1}
                      key={index}
                    >
                      <CheckCircleOutlineIcon
                        fontSize='small'
                        sx={{ color: '#00161e' }}
                      />{' '}
                      <Typography
                        fontWeight={400}
                        textAlign='left'
                        fontSize={'1rem'}
                        color='#00161e'
                      >
                        {item?.Status}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Box>
        )}
        {!_isEmpty(data?.widgetbio) && (
          <Grid container rowSpacing={2} columnSpacing={1.5}>
            {_map(data?.widgetbio, (item, index) => {
              const hasSub = !_isEmpty(item?.Sub);
              const isOptionalType = item?.is_optional_type;

              return (
                <Fragment key={index}>
                  {/* Main Biometric Card */}
                  <Grid
                    size={{
                      xs: 12,
                      sm: 12,
                      md: hasSub ? 5.7 : 12,
                      lg: hasSub ? 5.7 : 12,
                    }}
                  >
                    <BiometricCard
                      data={data}
                      item={item}
                      isSub={hasSub ? true : false}
                    />
                  </Grid>
                  {/* AND/OR Condition Label */}
                  {hasSub && (
                    <Grid
                      size={{
                        xs: 12,
                        sm: 12,
                        md: 0.6,
                        lg: 0.6,
                      }}
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Typography fontSize='1.25rem' fontWeight={700}>
                        {isOptionalType === 1 ? t('AND') : t('OR')}
                      </Typography>
                    </Grid>
                  )}
                  {hasSub && (
                    <Grid
                      size={{
                        xs: 12,
                        sm: 12,
                        md: 5.7,
                        lg: 5.7,
                      }}
                    >
                      <BiometricCard data={data} item={item?.Sub} isSub />
                    </Grid>
                  )}
                </Fragment>
              );
            })}
          </Grid>
        )}

        {data?.widgetbiosetting && (
          <Recommendations widgetbiosetting={data.widgetbiosetting} />
        )}
      </Box>
    </CardStyled>
  );
};

export default Biometricresult;
