// Libraries
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import HTMLText from '@/components/HTMLText';
import SingleButton from '@/components/RadioButton/singleButton';

// Utils
import { DATA_MANAGER_FORM_STEP_TYPE } from '@common/constants/form';

const PhysicianVerification = ({
  formik,
  setStepType,
  tobaccoContent,
  tobaccoList,
}: any) => {
  useEffect(() => {
    setStepType(DATA_MANAGER_FORM_STEP_TYPE[3]);
  }, []);

  return (
    <Box>
      <Typography fontSize={18} fontWeight={600} marginBottom={1.25}>
        {tobaccoContent?.title}
      </Typography>
      <HTMLText text={tobaccoContent?.formText} />
      <Stack
        direction='row'
        flexWrap='wrap'
        alignItems='center'
        gap={2}
        marginTop={2}
        marginBottom={2}
      >
        {_map(tobaccoList, (item: any, index: number) => (
          <Box key={index}>
            <SingleButton
              title={item?.value}
              checked={formik?.values?.physicianVerification === item?.id}
              onClick={() =>
                formik.setFieldValue('physicianVerification', item?.id)
              }
            />
          </Box>
        ))}
      </Stack>
      <HTMLText text={tobaccoContent?.formText2} />
    </Box>
  );
};

export default PhysicianVerification;
