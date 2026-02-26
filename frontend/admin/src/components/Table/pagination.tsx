// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Pagination from '@mui/material/Pagination';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';

// Utils
import { pageLimitList } from '@common/mocks/defaults';
import { numberFormatter } from '@common/helpers/setCurrency';

const GridStyled = styled(Grid)`
  .MuiButtonBase-root.MuiPaginationItem-root {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-table-pagination-text);
    font-family: unset;

    &:hover {
      border-radius: 6px;
      background-color: var(--color-table-pagination-hover-background);
      color: var(--color-table-pagination-hover-text);
    }
  }

  .MuiButtonBase-root.MuiPaginationItem-root.Mui-selected {
    background-color: var(--color-table-pagination-active-background);
    font-size: 14px;
    font-weight: 500;
    color: var(--color-white);
    border-radius: 6px;
    font-family: unset;
  }

  .MuiPaginationItem-previousNext {
    background-color: var(--color-white);
  }

  svg {
    fill: var(--color-breadcrumbs-menu);
  }

  .flex-end-align {
    flex-wrap: wrap;

    @media (max-width: 900px) {
      justify-content: flex-start;
    }

    .MuiInputBase-root.MuiOutlinedInput-root {
      padding: 7px 10px;
      padding-top: 7px;
    }
  }
`;

const PaginationWrapper = ({
  pages,
  page,
  total,
  limit,
  handlePageChange,
}: any) => {
  const [initialValues] = useState<any>({
    limit: pageLimitList[0],
  });

  useEffect(() => {
    const getLimit: any = limit;
    formik.setFieldValue(
      'limit',
      _find(pageLimitList, { id: parseInt(getLimit) }) || pageLimitList[0]
    );
  }, [limit]);

  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });

  // Calculate start and end indices
  const startIndex = (page - 1) * limit + 1;
  const endIndex = Math.min(startIndex + limit - 1, total);

  return (
    total >= 1 && (
      <GridStyled container alignItems='center' spacing={2}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }} gap={1.3}>
          <Typography lineHeight={'22px'} color='var(--color-common-text)'>
            {`Showing ${startIndex} to ${endIndex} of ${numberFormatter(
              total
            )} ${total > 1 ? 'entries' : 'entry'}`}
          </Typography>
        </Grid>
        {(pages > 1 || limit !== 10) && (
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            className='flex-end-align'
          >
            <Box display='flex' alignItems='center' gap={1.3}>
              <Typography lineHeight={'22px'} color='var(--color-common-text)'>
                Rows per page :
              </Typography>
              <SelectBox
                list={pageLimitList}
                formik={formik}
                name='limit'
                optionKey='name'
                onChange={(value: any) => handlePageChange(page, value?.id)}
                height={33}
                width={80}
                disableClearable
              />
            </Box>
            <Pagination
              count={pages}
              page={page}
              onChange={(event: any, value: number) =>
                handlePageChange(value, limit)
              }
              shape='rounded'
            />
          </Grid>
        )}
      </GridStyled>
    )
  );
};

export default PaginationWrapper;
