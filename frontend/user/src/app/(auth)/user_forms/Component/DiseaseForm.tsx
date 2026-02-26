import React, { useEffect } from 'react';
import { Fragment } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { renderCard } from './common';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import { NULL } from '@common/constants/defaults';

const DiseaseForm = ({ diseaseData, formik }: any) => {
  useEffect(() => {
    if (
      !_isEmpty(diseaseData?.diseases) &&
      formik?.values?.selected_disease === NULL
    ) {
      const allDiseaseIds = _map(diseaseData?.diseases, 'id') || [];
      formik.setFieldValue('selected_disease', allDiseaseIds);
    }
  }, [diseaseData?.diseases]);

  return (
    <>
      {renderCard(
        diseaseData?.title,
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <Typography variant='body2' color='#6B7280' fontWeight={400} mt={0}>
              {diseaseData?.formText}
            </Typography>
            <Grid container spacing={2} mt={1}>
              <Grid size={{ xs: 12 }}>
                {_map(diseaseData?.diseases, (item: any, index: any) => (
                  <Grid key={index} mb={1}>
                    <CheckBoxGroup
                      list={[
                        {
                          key: item?.id,
                          name: item?.title,
                          isCheck: _includes(
                            formik.values?.selected_disease,
                            item?.id
                          )
                            ? 1
                            : 0,
                        },
                      ]}
                      onClick={(updatedList) => {
                        const selectedId = updatedList[0].key;
                        let selectedOptions = Array.isArray(
                          formik?.values?.selected_disease
                        )
                          ? [...formik.values?.selected_disease]
                          : []; // Ensure it's always an array

                        if (_includes(selectedOptions, selectedId)) {
                          selectedOptions = _filter(
                            selectedOptions,
                            (id) => id !== selectedId
                          ); // Uncheck
                        } else {
                          selectedOptions.push(selectedId); // Check
                        }

                        formik.setFieldValue(
                          'selected_disease',
                          selectedOptions
                        );
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Fragment>
      )}
    </>
  );
};

export default DiseaseForm;
