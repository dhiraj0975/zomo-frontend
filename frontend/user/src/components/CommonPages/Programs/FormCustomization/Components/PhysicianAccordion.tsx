// Libraries
import React, { Fragment, useCallback } from 'react';
import styled from '@emotion/styled';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import SortableCard, { SortableItem } from '@/components/Sortable';
import { RootState, useSelector } from '@/redux/store';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _findIndex from 'lodash/findIndex';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import CheckBoxGroup, {
  CheckBoxList,
} from '@/components/CheckBox/groupButtons';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import Grid from '@mui/material/Grid';
import ActionButton from '@/components/Table/actionButton';
import SelectBox from '@/components/SelectBox';
import DynamicTextEditor from './DynamicTextEditor';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';

interface PhysicianAccordionsProps {
  list: any;
  formik: any;
  name: string;
  loading?: boolean;
}

const StyledAccordion = styled(Accordion)`
  padding: 12px 20px;
  background-color: var(--module-card-back-color) !important;
  color: var(--card-text-color) !important;
  box-shadow: none !important;
  border-radius: 8px !important;

  .MuiAccordionSummary-root {
    justify-content: space-between;
    .MuiAccordionSummary-content {
      max-width: 400px;
    }
  }

  &:before {
    display: none;
  }

  &.Mui-expanded {
    margin: 0 !important;
  }
`;

const PhysicianAccordion = ({
  formik,
  name,
  list,
  loading,
}: PhysicianAccordionsProps) => {
  const { companySettings } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const { t } = useTranslation();

  const [expanded, setExpanded] = React.useState<string | number | null>();

  const handleChange = (event: React.SyntheticEvent, key: any) => {
    event.stopPropagation();
    let newList: CheckBoxList[] = [...list];
    let index = _findIndex(newList, (item) => item.key === key);
    if (index !== -1 && newList[index]) {
      newList[index].isCheck = newList[index].isCheck === 0 ? 1 : 0;
    }
    formik.setFieldValue(name, newList);
  };

  const handleAccordionChange = (
    event: React.SyntheticEvent,
    isExpanded: boolean,
    panel: string | number
  ) => {
    const target = event.target as HTMLInputElement;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'SPAN' ||
        target.tagName === 'LABEL')
    ) {
      return;
    }
    setExpanded(isExpanded ? panel : null);
  };

  // Memoized handleChange to prevent re-creating the function on every render
  const handleAasProgChange = useCallback(
    (key: number) => {
      const values = formik.values?.aas_form_prog || [];
      const newValues = _includes(values, key)
        ? values.filter((v: number) => v !== key)
        : [...values, key];

      formik.setFieldValue('aas_form_prog', newValues);
    },
    [formik]
  );

  const handleErrorBorder = (row: any) => {
    if (name === 'optionalpage') {
      if (row.type === 2) {
        return formik.touched?.bio_data_field && formik.errors?.bio_data_field
          ? '1px solid var(--error-text-color)'
          : 'none';
      }
      if (row.type === 3) {
        return formik.touched?.preventativeCareList &&
          formik.errors?.preventativeCareList
          ? '1px solid var(--error-text-color)'
          : 'none';
      }
    }
  };

  if (loading) {
    return <Skeleton variant='rectangular' height={'300px'} />;
  }

  return (
    <SortableCard
      setReordering={(data: any) => formik.setFieldValue(name, data)}
      list={list}
      draggable={companySettings?.editable_pdf === 1}
      bodyChildren={
        <Fragment>
          {_map(list, (row, index: any) => (
            <SortableItem row={row} key={index}>
              {({ listeners, setNodeRef, attributes, style }: any) => (
                <StyledAccordion
                  ref={setNodeRef}
                  {...attributes}
                  expanded={expanded === row.key}
                  sx={{
                    ...style,
                    border: handleErrorBorder(row),
                  }}
                  onChange={(event, expanded) => {
                    if (name === 'optionalpage') {
                      if (companySettings?.editable_pdf === 1) {
                        handleAccordionChange(event, expanded, row.key);
                      } else {
                        row.type !== 1 &&
                          row.type !== 4 &&
                          handleAccordionChange(event, expanded, row.key);
                      }
                    } else {
                      companySettings?.editable_pdf === 1 &&
                        handleAccordionChange(event, expanded, row.key);
                    }
                  }}
                >
                  <AccordionSummary
                    sx={{ padding: '0px' }}
                    expandIcon={
                      name !== 'optionalpage' &&
                      companySettings?.editable_pdf !== 1 ? (
                        <Stack></Stack>
                      ) : name === 'optionalpage' &&
                        companySettings?.editable_pdf !== 1 &&
                        (row.type === 1 || row.type === 4) ? (
                        <Stack></Stack>
                      ) : expanded === row.key ? (
                        <RemoveIcon
                          sx={{
                            fill: 'var(--card-text-color)',
                          }}
                        />
                      ) : (
                        <AddIcon
                          sx={{
                            fill: 'var(--card-text-color)',
                          }}
                        />
                      )
                    }
                    aria-controls={`${row.key}bh-content`}
                    id={`${row.key}bh-header`}
                  >
                    <Stack direction={'row'} gap={'14px'} alignItems={'center'}>
                      {companySettings?.editable_pdf === 1 && (
                        <Stack {...listeners}>
                          <ActionButton
                            icon={<DragIndicatorIcon />}
                            cursor='grab'
                            mr='0px'
                            title='Arrange'
                          />
                        </Stack>
                      )}
                      <CheckBoxButton
                        checked={row.isCheck}
                        onClick={(event: React.SyntheticEvent) => {
                          handleChange(event, row.key);
                        }}
                      />
                      <Stack
                        onClick={(event: React.SyntheticEvent) => {
                          handleChange(event, row.key);
                        }}
                      >
                        <Typography fontWeight={500}>{row.name}</Typography>
                      </Stack>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      padding: '0px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                    }}
                  >
                    {name === 'submition_option' && (
                      <Fragment>
                        {row.type === 4 && (
                          <Input
                            formik={formik}
                            name={`${name}.[${index}].text`}
                            value={row?.text}
                            label='User Submitted Title'
                            onChange={(value: string) => {
                              formik.setFieldValue(
                                `${name}.[${index}].text`,
                                value
                              );
                            }}
                          />
                        )}
                        {row.type === 5 && (
                          <Input
                            formik={formik}
                            name={`${name}.[${index}].text`}
                            value={row?.text}
                            label='Physician Submitted Title'
                            onChange={(value: string) => {
                              formik.setFieldValue(
                                `${name}.[${index}].text`,
                                value
                              );
                            }}
                          />
                        )}
                        {(row.type === 0 ||
                          row.type === 1 ||
                          row.type === 2 ||
                          row.type === 3) && (
                          <DynamicTextEditor
                            newIndex={index}
                            formik={formik}
                            name={`${name}.[${index}].text`}
                            value={row?.text}
                          />
                        )}
                      </Fragment>
                    )}
                    {name === 'optionalpage' && (
                      <Fragment>
                        {companySettings?.editable_pdf === 1 && (
                          <DynamicTextEditor
                            newIndex={index}
                            formik={formik}
                            name={`${name}.[${index}].text`}
                            value={row?.text}
                          />
                        )}
                        {row.type === 2 && (
                          <Fragment>
                            <RadioButton
                              formik={formik}
                              list={
                                healthCheckupProgramCheckList.biometricsRadio
                              }
                              name='bio_option'
                              label={'Biometrics Option'}
                              size={'small'}
                            />
                            <Stack direction={'column'} gap={'14px'}>
                              <Typography
                                color={'var(--placeholder-text-color)'}
                              >
                                {t('Biometrics')}
                              </Typography>
                              <CheckBoxGroup
                                list={formik.values?.bio_data_field || []}
                                onClick={(newList: any) => {
                                  formik.setFieldValue(
                                    'bio_data_field',
                                    newList
                                  );
                                }}
                                gap={'8px'}
                                error={
                                  formik.touched?.bio_data_field &&
                                  formik.errors?.bio_data_field
                                }
                              />
                            </Stack>
                          </Fragment>
                        )}
                        {row.type === 3 && (
                          <Fragment>
                            <RadioButton
                              formik={formik}
                              list={
                                healthCheckupProgramCheckList.preventOptionsRadio
                              }
                              name='prevent_option'
                              label={'Age/Gender Preventive Care From'}
                              size={'small'}
                              row={false}
                            />
                            {(formik.values?.prevent_option == 1 ||
                              formik.values?.prevent_option == 2) && (
                              <Fragment>
                                <Input
                                  formik={formik}
                                  name='age_gender_title'
                                  label='Custom Form Name For Age/Gender Form'
                                />
                                <DynamicTextEditor
                                  newIndex={index}
                                  formik={formik}
                                  name={`age_gender_text`}
                                  value={formik.values?.age_gender_text}
                                  label='Custom Description For Age/Gender Form'
                                  placeholder='Custom Description For Age/Gender Form'
                                />
                              </Fragment>
                            )}
                            <Grid
                              container
                              spacing={{ xs: 2, md: 3 }}
                              columns={{ xs: 4, sm: 8, md: 12 }}
                            >
                              {_map(
                                formik.values?.preventativeCareList,
                                (row) => (
                                  <Grid
                                    key={row?.group_id}
                                    size={{ xs: 12, sm: 12, md: 4 }}
                                  >
                                    <Stack
                                      borderRadius='8px'
                                      bgcolor='var(--card-background-color)'
                                      p='24px'
                                      gap='24px'
                                      height='100%'
                                    >
                                      <Typography
                                        variant='body2'
                                        color='var(--placeholder-text-color)'
                                        textAlign='center'
                                      >
                                        {row.group_type_title}
                                      </Typography>
                                      {_map(row.activity_list, (ageRow) => {
                                        const isChecked = _includes(
                                          formik.values?.aas_form_prog,
                                          ageRow.age_activity_id
                                        );
                                        return (
                                          <Stack
                                            key={ageRow.id}
                                            direction='row'
                                            alignItems='center'
                                            sx={{
                                              cursor: 'pointer',
                                              gap: 0.5,
                                            }}
                                            onClick={() =>
                                              handleAasProgChange(
                                                ageRow.age_activity_id
                                              )
                                            }
                                          >
                                            <CheckBoxButton
                                              checked={isChecked}
                                            />
                                            <Stack>
                                              <Typography
                                                fontWeight={500}
                                                color='var(--placeholder-text-color)'
                                              >
                                                {ageRow.title}
                                              </Typography>
                                            </Stack>
                                          </Stack>
                                        );
                                      })}
                                    </Stack>
                                  </Grid>
                                )
                              )}
                            </Grid>
                            {formik.touched?.preventativeCareList &&
                              formik.errors?.preventativeCareList && (
                                <Typography
                                  variant='caption'
                                  mb={0.4}
                                  color='var(--error-text-color)'
                                >
                                  {t(formik.errors?.preventativeCareList || '')}
                                </Typography>
                              )}
                            {companySettings?.editable_pdf === 1 && (
                              <Fragment>
                                <DynamicTextEditor
                                  newIndex={index}
                                  formik={formik}
                                  name={'phq_text'}
                                  value={formik.values?.phq_text}
                                  label='PHQ-9'
                                  placeholder='Custom Text'
                                />
                                <DynamicTextEditor
                                  newIndex={index}
                                  formik={formik}
                                  name={'gad_text'}
                                  value={formik.values?.gad_text}
                                  label='GAD-7'
                                  placeholder='Custom Text'
                                />
                              </Fragment>
                            )}
                          </Fragment>
                        )}
                        {row.type === 5 && (
                          <SelectBox
                            list={formik.values.diseaseList}
                            formik={formik}
                            name={`disease_ids`}
                            value={formik?.values?.disease_ids}
                            label='Diseases'
                            optionKey='title'
                            mb={'0'}
                            multiple
                          />
                        )}
                      </Fragment>
                    )}
                  </AccordionDetails>
                </StyledAccordion>
              )}
            </SortableItem>
          ))}
        </Fragment>
      }
    />
  );
};

export default PhysicianAccordion;
