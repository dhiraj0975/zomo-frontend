// Libraries
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _includes from 'lodash/includes';
import _isEqual from 'lodash/isEqual';

// Common Components
import Modal from '@/components/Modal';
import SingleButton from '@/components/CheckBox/singleButton';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Utils
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { convertStringToArray } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const ManageDiseaseModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [diseasesList, setDiseasesList] = useState<any>(EMPTY_ARRAY);
  const [defaultSelectedDiseaseIds, setDefaultSelectedDiseaseIds] =
    useState<any>(EMPTY_ARRAY);
  const [selectedDiseaseIds, setSelectedDiseaseIds] =
    useState<any>(EMPTY_ARRAY);

  const getDiseases = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        '/disease-management/diseases/list'
      );
      if (response?.data?.success) {
        setDiseasesList(response?.data?.data);
        setLoading(false);
        return response?.data?.data;
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async (diseasesList: any) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/disease-management/manage-forms/get-one',
        {
          company_id: recordId?.id,
        }
      );
      if (response?.data?.success) {
        setDefaultSelectedDiseaseIds(
          convertStringToArray(response?.data?.data?.disease_form_ids)
        );
        setSelectedDiseaseIds(
          convertStringToArray(response?.data?.data?.disease_form_ids)
        );
        return setLoading(false);
      }
      setSelectedDiseaseIds(_map(diseasesList, (list) => list?.id));
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getDiseasesList = () => {
    let list: any = diseasesList;
    if (_size(diseasesList) === 0) {
      list = getDiseases();
    }
    setDefaultValue(list);
  };

  useEffect(() => {
    if (openModal) getDiseasesList();
  }, [openModal]);

  const handleDiseases = (disease: string) => {
    let newList: string[] = [...selectedDiseaseIds];
    if (_includes(newList, disease)) {
      newList = _filter(newList, (list: string) => list !== disease);
    } else {
      newList = [...newList, disease];
    }
    setSelectedDiseaseIds(newList);
  };

  const closeModel = () => {
    setSelectedDiseaseIds(EMPTY_ARRAY);
    setRecordId(NULL);
    toggle();
  };

  const handleSubmit = async () => {
    if (_isEqual(defaultSelectedDiseaseIds, selectedDiseaseIds))
      return errorToast('No changes found to update.');
    setLoading(true);
    try {
      const diseasesObject: any = {
        company_id: recordId?.id,
        disease_form_ids: _join(selectedDiseaseIds, ','),
      };
      const response: any = await addUpdateQuery(
        '/disease-management/manage-forms/update',
        diseasesObject,
        'put'
      );
      if (response?.data?.success) {
        successToast('Diseases has been saved successfully.');
        setLoading(false);
        return closeModel();
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Modal
      open={openModal}
      width={850}
      onClose={closeModel}
      onSave={handleSubmit}
      title='Manage Diseases'
      yesButtonText='Manage Diseases'
      yesButtonTextWidth={160}
      yesButtonLoading={loading}
      content={
        <Box display='flex' flexWrap='wrap' columnGap={2} rowGap={2.5}>
          {_map(diseasesList, (list, index) => (
            <Box key={index} width={185}>
              <SingleButton
                title={list?.title}
                checked={_includes(selectedDiseaseIds, list?.id)}
                onClick={() => handleDiseases(list?.id)}
              />
            </Box>
          ))}
        </Box>
      }
    />
  );
};

export default ManageDiseaseModal;
