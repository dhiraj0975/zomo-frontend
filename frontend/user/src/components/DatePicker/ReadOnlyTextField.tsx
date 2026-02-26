import {
  CalendarIcon,
  DatePickerFieldProps,
  useParsedFormat,
  usePickerContext,
  useSplitFieldProps,
  useValidation,
  validateDate,
} from '@mui/x-date-pickers';
import TextField from '@mui/material/TextField';

function ReadOnlyDateField(props: DatePickerFieldProps) {
  const { internalProps, forwardedProps } = useSplitFieldProps(props, 'date');

  const pickerContext = usePickerContext();
  const parsedFormat = useParsedFormat();
  const { hasValidationError } = useValidation({
    validator: validateDate,
    value: pickerContext.value,
    timezone: pickerContext.timezone,
    props: internalProps,
  });

  return (
    <TextField
      {...forwardedProps}
      value={
        pickerContext.value == null
          ? ''
          : pickerContext.value.format(pickerContext.fieldFormat)
      }
      placeholder={parsedFormat}
      slotProps={{
        input: {
          ref: pickerContext.triggerRef,
          readOnly: true,
          endAdornment: <CalendarIcon color='action' />,
          sx: { cursor: 'pointer', '& *': { cursor: 'inherit' } },
        },
      }}
      error={hasValidationError}
      focused={pickerContext.open}
      onClick={() => pickerContext.setOpen((prev) => !prev)}
      className={pickerContext.rootClassName ?? ''}
      sx={pickerContext.rootSx ?? {}}
      ref={pickerContext.rootRef}
      name={pickerContext.name ?? ''}
      label={pickerContext.label}
    />
  );
}

export default ReadOnlyDateField;
