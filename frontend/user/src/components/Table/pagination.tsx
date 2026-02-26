// Libraries
import Pagination from '@mui/material/Pagination';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';

// Common Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SelectBox from '@/components/SelectBox';
import { useFormik } from 'formik';
import { pageLimitList } from '@common/mocks/defaults';
import { Fragment, useEffect } from 'react';
import _find from 'lodash/find';
import { useTranslation } from '@/contexts/LangContext';
import { numberFormatter } from '@common/helpers/setCurrency';

const GridStyled = styled(Grid)`
  margin-top: 24px !important;

  .MuiButtonBase-root.MuiPaginationItem-root {
    font-size: 0.875rem;
    font-weight: 500;
  }

  .MuiButtonBase-root.MuiPaginationItem-root.Mui-selected {
    background-color: var(--primary-button-back-opacity);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 20px;
    color: var(--primary-button-background-color);
  }
`;

const PaginationWrapper = ({
  pages = 1,
  page = 1,
  total,
  limit,
  handlePageChange,
}: any) => {
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      limit: pageLimitList[0],
    },
    onSubmit: (values) => {},
  });

  useEffect(() => {
    const getLimit: any = limit;
    formik.setFieldValue(
      'limit',
      _find(pageLimitList, (list: any) => list.id === parseInt(getLimit)) ||
        pageLimitList[0]
    );
  }, [limit]);

  // Calculate start and end indices
  const startIndex = (page - 1) * limit + 1;
  const endIndex = Math.min(startIndex + limit - 1, total);

  return (
    total >= 1 && (
      <Fragment>
        <GridStyled container alignItems='center' spacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 3, lg: 4 }}>
            <Typography
              fontWeight={700}
              variant='caption'
              color='var(--input-text-color)'
            >
              {`${t('Showing')} ${startIndex} ${t('to')} ${endIndex} ${t(
                'of'
              )} ${numberFormatter(total)} ${t(
                total > 1 ? 'entries' : 'entry'
              )}`}
            </Typography>
          </Grid>
          {(pages > 1 || limit !== 10) && (
            <Grid
              size={{
                xs: 12,
                sm: 12,
                md: 9,
                lg: 8,
              }}
              gap={1.3}
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                flexWrap: 'wrap',
                '@media (max-width: 900px)': {
                  justifyContent: 'flex-start',
                },
              }}
            >
              <Box
                display='flex'
                alignItems='center'
                gap={1.3}
                sx={{
                  '.MuiInputBase-root.MuiOutlinedInput-root': {
                    padding: '7px 10px',
                    paddingTop: '7px',
                  },
                }}
              >
                <Typography variant='caption' color='var(--input-text-color)'>
                  {t('Rows per page')}:
                </Typography>
                <SelectBox
                  list={pageLimitList}
                  formik={formik}
                  name='limit'
                  placeHolder='-Select Limit-'
                  optionKey='name'
                  onChange={(value: any) => handlePageChange(1, value?.id)}
                  pt={12}
                  height={33}
                  width={80}
                  mb={'0'}
                  disableClearable
                />
              </Box>
              <Pagination
                count={pages}
                page={page}
                variant='outlined'
                onChange={(event: any, value: number) =>
                  handlePageChange(value, limit)
                }
                color='primary'
                sx={{
                  '&& .MuiPaginationItem-root': {
                    color: 'inherit',
                    borderColor: 'inherit',
                    lineHeight: '20px',
                  },
                }}
                showFirstButton
                showLastButton
              />
            </Grid>
          )}
        </GridStyled>
      </Fragment>
    )
  );
};

export default PaginationWrapper;
