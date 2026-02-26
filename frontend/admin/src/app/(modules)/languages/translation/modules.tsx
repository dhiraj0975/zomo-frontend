// Libraries
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import clsx from 'clsx';

// Common Components
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';
import { customSearchByKeyPath } from '@common/helpers/defaults';

// Icons
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

const BoxStyled = styled(Box)`
  width: 300px;
  min-width: 300px;
  max-width: 300px;

  .content {
    border: 1px solid var(--color-input-text-placeholder);
    border-top: 0;
    padding: 20px 0;
    height: 730px;
    overflow: auto;

    .item {
      padding: 12px 16px;
      border-left: 3px solid var(--color-white);
      cursor: pointer;
    }

    .active.item {
      border-radius: 3px 0 0 3px;
      border-color: var(--color-button-background-alt);
      background-color: var(--color-button-background-secondary);
    }
  }

  .content.height {
    height: 730px;
    overflow-y: auto;
  }

  @media (max-width: 1400px) {
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    margin-bottom: 24px;
  }
`;

const Modules = ({
  loading,
  modulesList,
  activeModule,
  handelRoleChange,
}: any) => {
  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
  });

  const formik = useFormik({
    initialValues,
    onSubmit: () => {},
  });

  const filteredList = customSearchByKeyPath(
    modulesList,
    formik?.values?.search,
    'menu'
  );

  return (
    <BoxStyled>
      <Input
        formik={formik}
        type='text'
        name='search'
        placeHolder='Search...'
        showStartIcon={<SearchOutlinedIcon />}
        radius={0.1}
        borderColor='var(--color-input-text-placeholder)'
      />
      {loading ? (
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
        <Box className='content height'>
          {_map(filteredList, (list, index) => (
            <Box
              className={clsx(
                'item user-select',
                activeModule === list?.id && 'active'
              )}
              key={index}
              onClick={() => handelRoleChange(list)}
            >
              <Typography
                fontWeight={600}
                color='var(--color-button-text-secondary)'
              >
                {list?.menu === 'Api' ? 'Mobile App' : list?.menu}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </BoxStyled>
  );
};

export default Modules;
