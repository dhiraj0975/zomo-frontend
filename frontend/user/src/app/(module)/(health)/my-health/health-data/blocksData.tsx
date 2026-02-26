import ChipStyled from '@/components/Chip';
import { useTranslation } from '@/contexts/LangContext';
import { RootState, useSelector } from '@/redux/store';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _split from 'lodash/split';
import React from 'react';

interface ThreeblocksDataProps {
  threeblocksData: {
    dentists_date_from: string;
    dentists_status: string;
    optometrist_date_from: string;
    optometrist_status: string;
    preventative_date: string;
    preventive_date: string;
    tobacco_date_from: string;
    tobacco_expiration_date: string;
    tobacco_status: string;
    tobacco_user: string;
  };
}
const defaultThreeblocksData = {
  dentists_date_from: '',
  dentists_status: '',
  optometrist_date_from: '',
  optometrist_status: '',
  preventative_date: '',
  preventive_date: '',
  tobacco_date_from: '',
  tobacco_expiration_date: '',
  tobacco_status: '',
  tobacco_user: '',
};

type DataKeys = keyof typeof defaultThreeblocksData;

const ThreeblocksData: React.FC<ThreeblocksDataProps> = ({
  threeblocksData,
}) => {
  const { t } = useTranslation();
  const data = threeblocksData || defaultThreeblocksData;
  const { healthFormData } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const programSelections = _split(healthFormData?.program_selection, ',');

  const renderBlock = (
    title: string,
    { requirements }: { requirements: { name: string; value: DataKeys }[] }
  ) => (
    <Grid size={{ xs: 4 }}>
      <Box bgcolor='var(--body-background-color)' p='24px' height='100%'>
        <Typography
          fontSize='1.125rem'
          fontWeight={500}
          color='var(--theme-color)'
        >
          {t(title)}
        </Typography>

        <Box>
          <Stack
            alignItems='center'
            direction='row'
            justifyContent='space-between'
          >
            <Typography
              fontSize='1.125rem'
              fontWeight={500}
              color='var(--body-text-color)'
              mt={1.5}
            >
              {t('Requirements')}
            </Typography>
            <Typography
              fontSize='1.125rem'
              fontWeight={600}
              color='var(--body-text-color)'
              mt={1.5}
            >
              {t('Status')}
            </Typography>
          </Stack>
          {_map(requirements, (item) => (
            <Stack
              alignItems='center'
              direction='row'
              justifyContent='space-between'
              key={item?.value} // Use a unique key based on the value
            >
              <Typography
                fontSize='1rem'
                fontWeight={500}
                color='var(--body-text-color)'
                mt={1.5}
              >
                {t(item?.name)}
              </Typography>
              <Typography
                component='span'
                fontSize='1rem'
                fontWeight={500}
                color='var(--body-text-color)'
                mt={1.5}
              >
                {item?.value.includes('status') ||
                item?.value.includes('user') ? (
                  <ChipStyled
                    label={data[item?.value]}
                    className={
                      (data[item?.value] == 'Not Complete' ||
                        item?.value == 'tobacco_user') &&
                      'optional'
                    }
                  />
                ) : (
                  data[item?.value]
                )}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Box>
    </Grid>
  );

  return (
    <Grid
      container
      spacing={2}
      columns={{ xs: 4, sm: 8, md: 12 }}
      marginTop={2}
    >
      {_includes(programSelections, '4s') &&
        renderBlock('Tobacco Affidavit', {
          requirements: [
            { name: 'Tobacco Status', value: 'tobacco_status' },
            { name: 'Date Form Received', value: 'tobacco_date_from' },
            { name: 'Tobacco User', value: 'tobacco_user' },
            { name: 'Expiration Date', value: 'tobacco_expiration_date' },
          ],
        })}
      {_includes(programSelections, '2s') &&
        renderBlock('Preventive Dental Care', {
          requirements: [
            { name: 'Visit Status', value: 'dentists_status' },
            { name: 'Date Form Received', value: 'dentists_date_from' },
            { name: 'Expiration Date', value: 'preventative_date' },
          ],
        })}
      {_includes(programSelections, '3s') &&
        renderBlock('Preventative Eye Care', {
          requirements: [
            { name: 'Visit Status', value: 'optometrist_status' },
            { name: 'Date Form Received', value: 'optometrist_date_from' },
            { name: 'Expiration Date', value: 'preventative_date' },
          ],
        })}
    </Grid>
  );
};
export default ThreeblocksData;
