// Libraries
import * as Yup from 'yup';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import moment from 'moment';

const getSelected = (list: any, key: number) => {
  return list?.find((item: any) => item.key == key)?.isCheck;
};

export const validationSchema = Yup.object().shape({
  date_range: Yup.mixed().required('Date Range is required'),
  program_selection: Yup.mixed().test(
    'is-Empty',
    'Please select at least one program selection option.',
    (value) => {
      const checked = _filter(value, (o: any) => o.isCheck === 1);
      if (_size(checked) > 0) {
        return true;
      }
      return false;
    }
  ),
  start_date: Yup.date().when(
    ['date_range', 'activeTab'],
    (condition, schema) =>
      condition[0] == 2 && !condition[1]
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { end_date } = context.parent;
                if (end_date && value) {
                  return moment(value).isSameOrBefore(moment(end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  end_date: Yup.date().when(['date_range', 'activeTab'], (condition, schema) =>
    condition[0] == 2 && !condition[1]
      ? schema
          .required('Please select end date')
          .test(
            'is-after-startDate',
            'End date must be after beginning date',
            (value, context) => {
              const { start_date } = context.parent;
              if (start_date && value) {
                return moment(value).isSameOrAfter(moment(start_date));
              }
              return true;
            }
          )
      : schema.notRequired()
  ),
  fax_date: Yup.date().when(['date_range', 'activeTab'], (condition, schema) =>
    condition[0] == 2 && !condition[1]
      ? schema
          .required('Please select fax date')
          .test(
            'is-after-endDate',
            'Fax date must be after end date',
            (value, context) => {
              const { end_date } = context.parent;
              if (end_date && value) {
                return moment(value).isSameOrAfter(moment(end_date));
              }
              return true;
            }
          )
      : schema.notRequired()
  ),
  pf_start_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { pf_end_date } = context.parent;
                if (pf_end_date && value) {
                  return moment(value).isSameOrBefore(moment(pf_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  pf_end_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { pf_start_date } = context.parent;
                if (pf_start_date && value) {
                  return moment(value).isSameOrAfter(moment(pf_start_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  pf_fax_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { pf_end_date } = context.parent;
                if (pf_end_date && value) {
                  return moment(value).isSameOrAfter(moment(pf_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  dvf_start_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { dvf_end_date } = context.parent;
                if (dvf_end_date && value) {
                  return moment(value).isSameOrBefore(moment(dvf_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  dvf_end_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { dvf_start_date } = context.parent;
                if (dvf_start_date && value) {
                  return moment(value).isSameOrAfter(moment(dvf_start_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  dvf_fax_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-startDate',
              'Fax date must be after end date',
              (value, context) => {
                const { dvf_end_date } = context.parent;
                if (dvf_end_date && value) {
                  return moment(value).isSameOrAfter(moment(dvf_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ovf_start_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { ovf_end_date } = context.parent;
                if (ovf_end_date && value) {
                  return moment(value).isSameOrBefore(moment(ovf_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ovf_end_date: Yup.date().when(
    ['program_selection', 'date_range', 'ovf_start_date'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { ovf_start_date } = context.parent;
                if (ovf_start_date && value) {
                  return moment(value).isSameOrAfter(moment(ovf_start_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ovf_fax_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { ovf_end_date } = context.parent;
                if (ovf_end_date && value) {
                  return moment(value).isSameOrAfter(moment(ovf_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ta_start_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { ta_end_date } = context.parent;
                if (ta_end_date && value) {
                  return moment(value).isSameOrBefore(moment(ta_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ta_end_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { ta_start_date } = context.parent;
                if (ta_start_date && value) {
                  return moment(value).isSameOrAfter(moment(ta_start_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ta_fax_date: Yup.date().when(
    ['program_selection', 'date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 && condition[1] == 1 && !condition[2]
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { ta_end_date } = context.parent;
                if (ta_end_date && value) {
                  return moment(value).isSameOrAfter(moment(ta_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_pf_start_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { feture_pf_end_date } = context.parent;
                if (feture_pf_end_date && value) {
                  return moment(value).isSameOrBefore(
                    moment(feture_pf_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_pf_end_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_pf_start_date } = context.parent;
                if (feture_pf_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_pf_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_pf_fax_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_pf_end_date } = context.parent;
                if (feture_pf_end_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_pf_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_dvf_start_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { feture_dvf_end_date } = context.parent;
                if (feture_dvf_end_date && value) {
                  return moment(value).isSameOrBefore(
                    moment(feture_dvf_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_dvf_end_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_dvf_start_date } = context.parent;
                if (feture_dvf_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_dvf_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_dvf_fax_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_dvf_end_date } = context.parent;
                if (feture_dvf_end_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_dvf_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_ovf_start_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { feture_ovf_end_date } = context.parent;
                if (feture_ovf_end_date && value) {
                  return moment(value).isSameOrBefore(
                    moment(feture_ovf_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_ovf_end_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_ovf_start_date } = context.parent;
                if (feture_ovf_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_ovf_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_ovf_fax_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_ovf_end_date } = context.parent;
                if (feture_ovf_end_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_ovf_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_ta_start_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { feture_ta_end_date } = context.parent;
                if (feture_ta_end_date && value) {
                  return moment(value).isSameOrBefore(
                    moment(feture_ta_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_ta_end_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_ta_start_date } = context.parent;
                if (feture_ta_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_ta_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feture_ta_fax_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feture_ta_end_date } = context.parent;
                if (feture_ta_end_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_ta_end_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  pf_reset_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 1) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select reset date')
            .test(
              'is-after-startDate',
              'Reset date must be after beginning date',
              (value, context) => {
                const { feture_pf_start_date } = context.parent;
                if (feture_pf_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_pf_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  dvf_reset_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 2) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select reset date')
            .test(
              'is-after-startDate',
              'Reset date must be after beginning date',
              (value, context) => {
                const { feture_dvf_start_date } = context.parent;
                if (feture_dvf_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_dvf_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ovf_reset_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 3) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select reset date')
            .test(
              'is-after-startDate',
              'Reset date must be after beginning date',
              (value, context) => {
                const { feture_ovf_start_date } = context.parent;
                if (feture_ovf_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_ovf_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  ta_reset_date: Yup.date().when(
    ['program_selection', 'reset_date_range', 'activeTab'],
    (condition, schema) =>
      getSelected(condition[0], 4) === 1 &&
      condition[1] == 1 &&
      condition[2] == 1
        ? schema
            .required('Please select reset date')
            .test(
              'is-after-startDate',
              'Reset date must be after beginning date',
              (value, context) => {
                const { feture_ta_start_date } = context.parent;
                if (feture_ta_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feture_ta_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feature_start_date: Yup.date().when(
    ['reset_date_range', 'activeTab'],
    (condition, schema) =>
      condition[0] == 2 && condition[1] == 1
        ? schema
            .required('Please select beginning date')
            .test(
              'is-before-EndDate',
              'Beginning date must be before end date',
              (value, context) => {
                const { feature_end_date } = context.parent;
                if (feature_end_date && value) {
                  return moment(value).isSameOrBefore(moment(feature_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feature_end_date: Yup.date().when(
    ['reset_date_range', 'activeTab'],
    (condition, schema) =>
      condition[0] == 2 && condition[1] == 1
        ? schema
            .required('Please select end date')
            .test(
              'is-after-startDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feature_start_date } = context.parent;
                if (feature_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feature_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  feature_fax_date: Yup.date().when(
    ['reset_date_range', 'activeTab'],
    (condition, schema) =>
      condition[0] == 2 && condition[1] == 1
        ? schema
            .required('Please select fax date')
            .test(
              'is-after-endDate',
              'End date must be after beginning date',
              (value, context) => {
                const { feature_end_date } = context.parent;
                if (feature_end_date && value) {
                  return moment(value).isSameOrAfter(moment(feature_end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
  reset_date: Yup.date().when(
    ['reset_date_range', 'activeTab'],
    (condition, schema) =>
      condition[0] == 2 && condition[1] == 1
        ? schema
            .required('Please select reset date')
            .test(
              'is-after-startDate',
              'Reset date must be after beginning date',
              (value, context) => {
                const { feature_start_date } = context.parent;
                if (feature_start_date && value) {
                  return moment(value).isSameOrAfter(
                    moment(feature_start_date)
                  );
                }
                return true;
              }
            )
        : schema.notRequired()
  ),
});
