// Libraries
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';

// Common Components
import DatePicker from '@/components/DatePicker';
import TableContainer from '@/components/Table';
import SingleButton from '@/components/CheckBox/singleButton';

const Exercise = ({ formik }: any) => {
  return (
    <Box>
      <Typography fontSize={18} fontWeight={600} marginBottom={1.25}>
        Exercise
      </Typography>
      <Typography marginBottom={2.5}>
        Please mark any of the following standards of care checkbox as complete
        if done within physician recommended guidelines.
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            <TableCell width='40%'>Standard Of Care</TableCell>
            <TableCell width='40%'>Completion/Verification Date</TableCell>
            <TableCell width='20%'>Not Recommended</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {_map(formik?.values?.exercise, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.title}</TableCell>
              <TableCell>
                <DatePicker
                  formik={formik}
                  name={`exercise[${index}].completionVerificationDate`}
                  value={
                    formik?.values?.exercise[index]?.completionVerificationDate
                  }
                  fieldTouched={
                    !_isEmpty(formik?.touched) &&
                    _get(
                      formik?.touched?.exercise,
                      `[${index}].completionVerificationDate`
                    )
                  }
                  fieldError={
                    !_isEmpty(formik?.errors) &&
                    _get(
                      formik?.errors?.exercise,
                      `[${index}].completionVerificationDate`
                    )
                  }
                  width={200}
                  disableFuture
                  hideErrorMessage
                  required
                />
              </TableCell>
              <TableCell>
                <SingleButton
                  checked={formik?.values?.exercise[index]?.notRecommended}
                  onClick={() =>
                    formik.setFieldValue(
                      `exercise[${index}].notRecommended`,
                      !formik?.values?.exercise[index]?.notRecommended
                    )
                  }
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Exercise;
