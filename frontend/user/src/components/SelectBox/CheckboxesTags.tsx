'use client';
import * as React from 'react';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import styled from '@emotion/styled';
import { SelectBoxStyled } from '@/styles/common';
import { NULL } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const icon = <CheckBoxOutlineBlankIcon fontSize='small' />;
const checkedIcon = <CheckBoxIcon fontSize='small' />;

const StyledCheckboxesAutocomplete: any = styled(Autocomplete, {
  shouldForwardProp: (prop) =>
    ![
      'basePadding',
      'borderColor',
      'backgroundColor',
      'textColor',
      'error',
      'iconColor',
      'mb',
    ].includes(prop),
})`
  ${(props) => SelectBoxStyled(props)};
`;

export default function CheckboxesTags({
  optionKey,
  name,
  value,
  label,
  formik,
  placeholder,
  backgroundColor,
  width = '100%',
  basePadding,
  borderColor,
  textColor,
  error,
  iconColor,
  list,
  mb = '0',
  id,
  disableListWrap,
  showSelected = false,
}: any) {
  const { t } = useTranslation();
  const [selectedValues, setSelectedValues] = React.useState<any[]>([]);
  return (
    <StyledCheckboxesAutocomplete
      {...formik?.getFieldProps(name)}
      value={formik?.values[name] || []}
      onChange={(_: any, newValue: any) => {
        formik?.setFieldValue(name, newValue);
        if (typeof formik?.handleCustomChange === 'function') {
          formik.handleCustomChange(name, newValue);
        }
      }}
      multiple
      id={id}
      options={list}
      onClick={formik?.handleClick}
      disableCloseOnSelect
      basePadding={basePadding}
      borderColor={borderColor}
      textColor={textColor}
      disableListWrap={disableListWrap}
      mb={mb}
      backgroundColor={backgroundColor}
      getOptionLabel={(option: any) => option[optionKey] || option?.title || ''}
      renderOption={(props: any, option: any, { selected }: any) => {
        const { key, ...optionProps } = props;
        return (
          <li key={key} {...optionProps}>
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 8 }}
              checked={selected}
              sx={
                {
                  color: 'var(--theme-color)',
                  '&.Mui-checked': {
                    color: 'var(--theme-color)',
                  },
                } as any
              }
            />
            {option[optionKey] || option?.title}
          </li>
        );
      }}
      renderTags={(value: any[]) =>
        showSelected
          ? value.map((option: any) => option[optionKey] || option?.title)
          : [`${value.length} ${t('selected')}`]
      }
      style={{ width: width }}
      renderInput={(params: any) => (
        <TextField
          {...params}
          label={t(label)}
          placeholder={t(placeholder)}
          sx={{
            '& .MuiOutlinedInput-root': {
              border:
                selectedValues.length > 0 ? '2px solid #1976d2' : undefined,
              borderRadius: '4px',
            },
          }}
        />
      )}
    />
  );
}
