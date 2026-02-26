// Libraries
import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import _includes from 'lodash/includes';
import _split from 'lodash/split';
import _filter from 'lodash/filter';
import _map from 'lodash/map';

// Utils
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const CardStyled = styled(Box)`
  background-color: var(--color-white);
  padding: 20px;
`;

const Cards = ({
  key,
  title,
  data,
  gridSize,
}: {
  key: number;
  title: string;
  data: any;
  gridSize: number;
}) => {
  return (
    <Grid size={{ xs: 12, sm: 12, md: 6, lg: gridSize }} key={key}>
      <CardStyled>
        <Typography variant='h2' fontSize={18}>
          {title}
        </Typography>
        {_map(data, (list: any, index: any) => (
          <Stack direction='row' spacing={2} marginTop={2} key={index}>
            <Box flexGrow={1}>
              <Typography
                fontWeight={500}
                color={
                  index === 0
                    ? 'var(--color-common-text)'
                    : 'var(--color-table-body-text)'
                }
              >
                {list?.title}
              </Typography>
            </Box>
            <Box minWidth={90}>
              <Typography
                fontWeight={500}
                whiteSpace='nowrap'
                color={
                  index === 0
                    ? 'var(--color-common-text)'
                    : 'var(--color-table-body-text)'
                }
              >
                {list?.value}
              </Typography>
            </Box>
          </Stack>
        ))}
      </CardStyled>
    </Grid>
  );
};

const FormsTable = ({ organizationId, loading, biometricDetails }: any) => {
  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [showCards, setShowCards] = useState<any>({
    1: true,
    2: true,
    3: true,
  });

  const getUserDetails = async () => {
    try {
      const response: any = await getOneQuery(
        '/health-checkup/form-instructions/get-one',
        {
          company_id: organizationId,
        }
      );
      if (response?.data?.success) {
        const program = _split(response?.data?.data?.program_selection, ',');
        return setShowCards({
          1: _includes(program, '4s'),
          2: _includes(program, '2s'),
          3: _includes(program, '3s'),
        });
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (organizationId) {
      getUserDetails();
    }
  }, []);

  const visibleCount = _filter(showCards, Boolean).length;
  const gridSize = visibleCount === 1 ? 12 : visibleCount === 2 ? 6 : 4;

  const formsList = [
    {
      id: 1,
      title: 'Tobacco Affidavit',
      data: biometricDetails?.tobaccoAffidavit,
    },
    {
      id: 2,
      title: 'Preventive Dental Care',
      data: biometricDetails?.preventiveDentalCare,
    },
    {
      id: 3,
      title: 'Preventative Eye Care',
      data: biometricDetails?.preventativeEyeCare,
    },
  ];

  return (
    <Grid container spacing={3.7} marginTop={5}>
      {loading
        ? _map(Array(3), (_, index) => (
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }} key={index}>
              <Skeleton variant='rectangular' width='100%' height='180px' />
            </Grid>
          ))
        : _map(
            formsList,
            (form, index) =>
              showCards[form?.id] && (
                <Cards
                  key={index}
                  title={form?.title}
                  data={form?.data}
                  gridSize={gridSize}
                />
              )
          )}
    </Grid>
  );
};

export default FormsTable;
