// Libraries
import { useEffect, Fragment } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import moment from 'moment';
import clsx from 'clsx';
import _map from 'lodash/map';
import _orderBy from 'lodash/orderBy';
import _partition from 'lodash/partition';
import _isNil from 'lodash/isNil';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import TableContainer from '@/components/Table';
import DatePicker from '@/components/DatePicker';
import { CustomTableCell } from '@/styles/common';

// Utils
import { useServerToast } from '@/utils/serverError';
import { setDatePickerFormat } from '@common/helpers/date';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { campaignActivityDatesColumns } from '@/utils/tableColumns';

// API
import { useApiQueries } from '@/api';

const Dates = ({ formik, campaignId, rewardId }: any) => {
  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [nonEmptyOrder, emptyOrder] = _partition(
    formik?.values?.activities,
    (activity) => !_isNil(activity.order) && activity.order !== EMPTY_STRING
  );

  const setDefaultValue = async () => {
    try {
      const response: any = await getOneQuery('/incentive/campaign/get-one', {
        id: campaignId,
        getType: 'date',
      });
      if (response?.data?.success) {
        return formik.setFieldValue(
          'activities',
          _map(formik?.values?.activities, (item: any) => {
            return {
              ...item,
              pointStartDate: item?.pointStartDate
                ? item?.pointStartDate
                : setDatePickerFormat(response?.data?.data?.start_date),
              pointDeadlineDate: item?.pointDeadlineDate
                ? item?.pointDeadlineDate
                : setDatePickerFormat(response?.data?.data?.end_date),
              submissionPointDeadlineDate: item?.submissionPointDeadlineDate
                ? item?.submissionPointDeadlineDate
                : setDatePickerFormat(response?.data?.data?.end_date),
            };
          })
        );
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const isEmpty = _find(formik?.values?.activities, (activity) => {
      return activity?.pointStartDate === NULL;
    });
    if (isEmpty) {
      setDefaultValue();
    }
  }, []);

  const handleDateChange = (
    date: any,
    index: number,
    pointDeadlineDate: any,
    submissionPointDeadlineDate: any,
    afterDeadlineDate: any
  ) => {
    if (
      pointDeadlineDate &&
      !moment(pointDeadlineDate).isSameOrAfter(moment(date))
    ) {
      formik.setFieldValue(`activities[${index}].pointDeadlineDate`, date);
    }
    if (
      submissionPointDeadlineDate &&
      !moment(submissionPointDeadlineDate).isSameOrAfter(moment(date))
    ) {
      formik.setFieldValue(
        `activities[${index}].submissionPointDeadlineDate`,
        date
      );
    }
    if (
      afterDeadlineDate &&
      !moment(afterDeadlineDate).isSameOrAfter(moment(date))
    ) {
      formik.setFieldValue(`activities[${index}].afterDeadlineDate`, date);
    }
  };

  const renderTableRows = () => {
    const activities = [
      ..._orderBy(nonEmptyOrder, ['order'], ['asc']),
      ...emptyOrder,
    ];
    return _map(activities, (activity, index) => {
      const backgroundColor =
        (index + 1) % 2 === 0
          ? 'expand-table-bg-white'
          : 'expand-table-bg-gray';
      return (
        <Fragment key={index}>
          <TableRow className={clsx(backgroundColor)}>
            <TableCell>
              {activity?.title}{' '}
              {activity?.customName ? `(${activity.customName})` : EMPTY_STRING}
            </TableCell>
            <TableCell>
              <DatePicker
                formik={formik}
                name={`activities[${index}].pointStartDate`}
                value={formik?.values?.activities[index]?.pointStartDate}
                onChange={(date: any) =>
                  handleDateChange(
                    date,
                    index,
                    formik?.values?.activities[index]?.pointDeadlineDate,
                    formik?.values?.activities[index]
                      ?.submissionPointDeadlineDate,
                    formik?.values?.activities[index]?.afterDeadlineDate
                  )
                }
                height={40}
                disableClearable
              />
            </TableCell>
            <TableCell>
              <DatePicker
                formik={formik}
                name={`activities[${index}].pointDeadlineDate`}
                value={formik?.values?.activities[index]?.pointDeadlineDate}
                height={40}
                fieldTouched={
                  !_isEmpty(formik?.touched) &&
                  _get(
                    formik?.touched?.activities,
                    `[${index}].pointDeadlineDate`
                  )
                }
                fieldError={
                  !_isEmpty(formik?.errors) &&
                  _get(
                    formik?.errors?.activities,
                    `[${index}].pointDeadlineDate`
                  )
                }
                minDate={setDatePickerFormat(
                  formik?.values?.activities[index]?.pointStartDate
                )}
                disableClearable
                hideErrorMessage
                required
              />
            </TableCell>
            <TableCell>
              <DatePicker
                formik={formik}
                name={`activities[${index}].submissionPointDeadlineDate`}
                value={
                  formik?.values?.activities[index]?.submissionPointDeadlineDate
                }
                height={40}
                fieldTouched={
                  !_isEmpty(formik?.touched) &&
                  _get(
                    formik?.touched?.activities,
                    `[${index}].submissionPointDeadlineDate`
                  )
                }
                fieldError={
                  !_isEmpty(formik?.errors) &&
                  _get(
                    formik?.errors?.activities,
                    `[${index}].submissionPointDeadlineDate`
                  )
                }
                minDate={setDatePickerFormat(
                  formik?.values?.activities[index]?.pointStartDate
                )}
                hideErrorMessage
                required
              />
            </TableCell>
            <TableCell>
              <DatePicker
                formik={formik}
                name={`activities[${index}].afterDeadlineDate`}
                value={formik?.values?.activities[index]?.afterDeadlineDate}
                height={40}
                fieldTouched={
                  !_isEmpty(formik?.touched) &&
                  _get(
                    formik?.touched?.activities,
                    `[${index}].afterDeadlineDate`
                  )
                }
                fieldError={
                  !_isEmpty(formik?.errors) &&
                  _get(
                    formik?.errors?.activities,
                    `[${index}].afterDeadlineDate`
                  )
                }
                minDate={setDatePickerFormat(
                  formik?.values?.activities[index]?.pointStartDate
                )}
                hideErrorMessage
                required
              />
            </TableCell>
          </TableRow>
          <TableRow className={clsx(backgroundColor)}>
            <TableCell colSpan={5}>
              <Box className='flex-justify-flex-end'>
                <SingleButton
                  title='Consider after deadline'
                  checked={
                    formik?.values?.activities[index]?.considerAfterDeadline
                  }
                  onClick={() =>
                    formik.setFieldValue(
                      `activities[${index}].considerAfterDeadline`,
                      !formik?.values?.activities[index]?.considerAfterDeadline
                    )
                  }
                />
              </Box>
            </TableCell>
          </TableRow>
        </Fragment>
      );
    });
  };

  return (
    <Box>
      <TableContainer marginTop={15}>
        <TableHead>
          <TableRow>
            {_map(
              campaignActivityDatesColumns,
              (column: any, index: number) => (
                <CustomTableCell
                  key={index}
                  align={column?.align}
                  columnMinWidth={column?.minWidth}
                >
                  {column.title}
                </CustomTableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>{renderTableRows()}</TableBody>
      </TableContainer>
    </Box>
  );
};

export default Dates;
