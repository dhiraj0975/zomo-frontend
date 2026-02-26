// Libraries
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _findIndex from 'lodash/findIndex';

// Common Components
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Fragment } from 'react';
import { useTranslation } from '@/contexts/LangContext';

interface CheckBoxProps {
  label?: string;
  list: CheckBoxList[];
  mb?: any;
  onClick: (list: any[]) => void;
  direction?: 'row' | 'column';
  required?: boolean;
  width?: string;
  fontWeight?: string;
  fontSize?: string;
  gap?: string;
  labelDirection?: 'row' | 'column';
  error?: any;
  name?: string;
  loading?: boolean;
  padding?: any;
  rowGap?: any;
  columnGap?: any;
}

export interface CheckBoxList {
  key: any;
  name: string;
  isCheck: number;
  disabled?: boolean;
}

const CheckBoxGroup = ({
  label,
  list,
  mb,
  onClick,
  name,
  direction = 'column',
  required,
  width,
  fontWeight,
  fontSize,
  gap = '16px',
  labelDirection,
  error,
  loading,
  padding = '7px',
  rowGap,
  columnGap,
}: CheckBoxProps) => {
  const { t } = useTranslation();
  const handleChange = (key: string) => {
    let newList: CheckBoxList[] = [...list];
    let index = _findIndex(newList, (item) => item.key === key);
    if (index !== -1 && newList[index]) {
      newList[index].isCheck = newList[index].isCheck === 0 ? 1 : 0;
    }
    onClick(newList);
  };

  if (loading) {
    return <Skeleton variant='rectangular' height={60} />;
  }
  return (
    <Fragment>
      <Stack
        flexDirection={labelDirection || 'row'}
        flexWrap={{ xs: 'wrap', lg: 'unset' }}
        alignItems={
          !labelDirection || labelDirection === 'row' ? 'center' : 'flex-start'
        }
        gap={!labelDirection || labelDirection === 'row' ? '24px' : '8px'}
      >
        {label && (
          <Box sx={{ display: 'inline-flex' }}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t(label)}
            </Typography>
            <Typography ml={'2px'} color='var(--error-text-color)'>
              {required && '*'}
            </Typography>
          </Box>
        )}
        <Stack
          direction={direction}
          flexWrap={'wrap'}
          marginBottom={mb || 0}
          gap={gap}
          rowGap={rowGap}
          columnGap={columnGap}
          sx={{
            '.MuiFormControlLabel-root': {
              marginLeft: '-8px !important',
            },
          }}
        >
          {_map(list, (items: any, index: number) => (
            <Fragment key={index}>
              <FormControlLabel
                onChange={() => handleChange(items?.key)}
                checked={items?.isCheck}
                disabled={items?.disabled || false}
                name={items?.key}
                sx={{
                  width: width || 'fit-content',
                  mr: gap,
                  '.MuiCheckbox-root': {
                    padding: padding || '7px',
                  },
                  '.MuiFormControlLabel-label': {
                    color: 'var(--placeholder-text-color)',
                    fontSize: fontSize || '1rem',
                    fontWeight: fontWeight || '500',
                  },
                }}
                control={
                  <Checkbox
                    name={name ?? ''}
                    sx={{
                      '&.Mui-checked': {
                        color: 'var(--primary-button-background-color)',
                      },
                      svg: {
                        fill: 'var(--primary-button-background-color)',
                      },
                      '&.Mui-disabled': {
                        opacity: 0.5,
                      },
                    }}
                  />
                }
                label={t(items?.name)}
              />
            </Fragment>
          ))}
        </Stack>
      </Stack>
      {error && (
        <Typography variant='caption' mb={0.4} color='var(--error-text-color)'>
          {t(error)}
        </Typography>
      )}
    </Fragment>
  );
};

export default CheckBoxGroup;
