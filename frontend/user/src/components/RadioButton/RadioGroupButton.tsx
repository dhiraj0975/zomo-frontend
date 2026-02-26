// Libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';

const RadioGroupButton = ({
  label,
  list,
  checked,
  formik,
  gridGap,
  lableWeight,
  mb,
  onClick,
  flexDirection,
  fontSize,
  loading,
  disabled = false,
}: any) => {
  const { t } = useTranslation();
  return (
    <FormControl
      sx={{
        gap: '5px',
      }}
    >
      <FormLabel
        sx={{
          fontSize: '1rem !important',
          fontWeight: lableWeight || '400 !important',
          color: 'var(--body-text-color)',

          '&.Mui-focused': {
            color: 'var(--primary-button-background-color)',
          },
        }}
      >
        {t(label)}
      </FormLabel>
      <Stack
        direction={flexDirection ? 'column' : 'row'}
        alignItems={flexDirection ? 'flex-start' : 'center'}
        sx={{
          flexWrap: 'wrap',
          gridGap: gridGap ?? (flexDirection ? 12 : 16),
        }}
        marginBottom={mb || 0}
      >
        {_map(list, (items: any, index: number) => {
          if (items?.disabled === true) {
            return null;
          }
          return (
            <Box key={index}>
              <Stack
                direction='row'
                alignItems='center'
                onClick={() => {
                  if (!disabled) onClick(items);
                }}
                className='cursor-pointer user-select'
                sx={{
                  alignItems: 'center',
                  opacity: disabled ? 0.5 : 1,
                  pointerEvents: disabled ? 'none' : 'auto',
                  svg: {
                    fontSize: 20,
                  },
                }}
              >
                {loading ? (
                  <CircularProgress
                    size={20}
                    sx={{
                      color: 'var(--primary-button-background-color)',
                      marginRight: '15px',
                    }}
                  />
                ) : checked?.value === items?.value ? (
                  <IconButton
                    disabled={disabled}
                    sx={{
                      padding: '7px',
                      color: 'var(--primary-button-background-color)',
                    }}
                  >
                    <RadioButtonCheckedOutlinedIcon />
                  </IconButton>
                ) : (
                  <IconButton
                    disabled={disabled}
                    sx={{
                      padding: '7px',
                      color: 'var(--primary-button-background-color)',
                    }}
                  >
                    <RadioButtonUncheckedOutlinedIcon />
                  </IconButton>
                )}
                <Typography
                  variant='subtitle1'
                  fontSize={fontSize}
                  fontWeight={400}
                  color={
                    checked?.value === items?.value
                      ? 'var(--primary-button-background-color)'
                      : 'inherit'
                  }
                >
                  {t(items?.name)}
                </Typography>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </FormControl>
  );
};

export default RadioGroupButton;
