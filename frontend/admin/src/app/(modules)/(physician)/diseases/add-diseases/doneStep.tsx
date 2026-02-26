// Libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _map from 'lodash/map';

// Common Components
import TableContainer from '@/components/Table';

// Utils
import { EMPTY_FIELD, DATE_FORMATE } from '@common/constants/defaults';

const stackRowStyle = {
  '&:last-child': { marginBottom: 0 },
};

const DoneStep = ({ formik, diseaseFormsTitle }: any) => {
  const commonFormList = [
    {
      title: 'Healthcare Provider Name',
      value: `${formik?.values?.firstName} ${formik?.values?.lastName}`,
    },
    {
      title: 'Office Phone',
      value: formik?.values?.officePhone || EMPTY_FIELD,
    },
    {
      title: 'Email',
      value: formik?.values?.email,
    },
    {
      title: 'Signature',
      value: formik?.values?.signature || EMPTY_FIELD,
    },
  ];

  return (
    <Box>
      <Box
        marginBottom={3.8}
        paddingBottom={3.8}
        borderBottom='1px solid var(--color-input-text-border)'
      >
        <Typography fontSize={22} fontWeight={600} marginBottom={2.5}>
          Confirm Biometric
        </Typography>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {_map(commonFormList, (item: any, index: number) => (
            <Stack
              direction='row'
              spacing={2}
              key={index}
              marginBottom={2}
              sx={stackRowStyle}
            >
              <Box minWidth={{ md: 300, sm: 200, xs: 150 }}>
                <Typography fontSize={16} fontWeight={600}>
                  {item?.title}
                </Typography>
              </Box>
              <Typography
                fontSize={16}
                fontWeight={400}
                color='var(--color-common-text)'
              >
                {item?.value}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Box>
      <Box>
        <Typography fontSize={22} fontWeight={600} marginBottom={2.5}>
          Disease Forms
        </Typography>
        <Typography fontSize={16} fontWeight={600} marginBottom={2.5}>
          {diseaseFormsTitle}
        </Typography>
        <TableContainer marginTop={15}>
          <TableHead>
            <TableRow>
              <TableCell width='40%'>Standard Of Care</TableCell>
              <TableCell width='60%'>Completion/Verification Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {_map(formik?.values?.exercise, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.title}</TableCell>
                <TableCell>
                  {moment(list?.completionVerificationDate).format(
                    DATE_FORMATE.MM_DD_YYYY
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default DoneStep;
