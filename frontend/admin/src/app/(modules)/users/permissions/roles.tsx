'use client';

// Libraries
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import clsx from 'clsx';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';
import { customSearchByKeyPath } from '@common/helpers/defaults';

// Icons
import { SearchIcon } from '@/images/icons';

const BoxStyled = styled(Box)`
  width: 373px;
  min-width: 373px;
  max-width: 373px;

  .content {
    border: 1px solid var(--color-input-text-placeholder);
    border-top: 0;
    padding: 20px 0;

    .item {
      padding: 12px 16px;
      border-left: 3px solid var(--color-white);
      cursor: pointer;

      &:hover {
        border-radius: 3px 0 0 3px;
        border-color: var(--color-button-background-alt);
        background-color: var(--color-button-background-secondary);
      }
    }

    .active.item {
      border-radius: 3px 0 0 3px;
      border-color: var(--color-button-background-alt);
      background-color: var(--color-button-background-secondary);
    }
  }

  @media (max-width: 1024px) {
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    margin-bottom: 24px;
  }
`;

const Roles = ({ isLoading, rolesList, roleId, handelRoleChange }: any) => {
  const [initialValues] = useState<any>({
    searchRole: EMPTY_STRING,
  });

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      //
    },
  });

  const filteredList = customSearchByKeyPath(
    rolesList,
    formik?.values?.searchRole,
    'title'
  );

  return (
    <BoxStyled>
      <Input
        formik={formik}
        type='text'
        name='searchRole'
        placeHolder='Search...'
        showEndIcon={<SearchIcon />}
        radius={0.1}
        borderColor='var(--color-input-text-placeholder)'
      />
      {isLoading ? (
        <Box className='content'>
          <Box className='item'>
            <Typography
              fontSize={18}
              fontWeight={600}
              color='var(--color-button-text-secondary)'
              className='loading-text'
            >
              Loading
            </Typography>
          </Box>
        </Box>
      ) : (
        <Box className='content'>
          {_map(filteredList, (list, index) => (
            <Box
              className={clsx(
                'item user-select',
                roleId === list.id && 'active'
              )}
              key={index}
              onClick={() => handelRoleChange(list.id)}
            >
              <Typography
                fontWeight={600}
                color='var(--color-button-text-secondary)'
              >
                {list.title}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </BoxStyled>
  );
};

export default Roles;
