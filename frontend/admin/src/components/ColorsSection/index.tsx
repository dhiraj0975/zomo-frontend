// Libraries
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Icons
import CheckIcon from '@mui/icons-material/Check';
import Label from '@/components/Input/label';

const BoxStyled: any = styled(Box)`
  position: relative;
  width: 100px;
  min-width: 100px;
  height: 100px;

  svg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 50px;
    fill: var(--color-white);
  }
`;

const GroupButtons = ({ formik, name, label, list, required }: any) => {
  const showError = formik.touched[name] && formik.errors[name];
  return (
    <Box>
      {label && <Label labelName={label} required={required} />}
      <Stack
        direction='row'
        alignItems='center'
        flexWrap='wrap'
        gap={2.5}
        marginBottom={showError ? 1 : 3.8}
      >
        {_map(list, (item: string, index: number) => {
          let boxColor = {
            backgroundColor: item,
          };
          return (
            <BoxStyled
              key={index}
              className='cursor-pointer'
              onClick={() => formik.setFieldValue(name, item)}
            >
              <Box width='100%' height='100%' borderRadius={3} sx={boxColor} />
              {formik?.values[name] === item && <CheckIcon />}
            </BoxStyled>
          );
        })}
      </Stack>
      {showError && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {formik.errors[name]}
        </Typography>
      )}
    </Box>
  );
};

export default GroupButtons;
