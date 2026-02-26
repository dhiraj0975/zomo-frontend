// Libraries
import { useState, useEffect, Fragment } from 'react';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _includes from 'lodash/includes';
import _isEqual from 'lodash/isEqual';
import _uniq from 'lodash/uniq';

// Common Components
import Modal from '@/components/Modal';
import SingleButton from '@/components/CheckBox/singleButton';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Utils
import { EMPTY_ARRAY, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { convertStringToArray } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AssignLanguagesModal = ({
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
  const [enableTranslation, setEnableTranslation] = useState(false);
  const [languagesList, setLanguagesList] = useState(EMPTY_ARRAY);
  const [defaultSelectedLanguageIds, setDefaultSelectedLanguageIds] =
    useState<any>([1]);
  const [selectedLanguageIds, setSelectedLanguageIds] = useState<any>([1]);

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const [settingsResponse, languagesResponse]: any = await Promise.all([
        getOneQuery('/company/settings/get-one', {
          org_id: recordId?.id,
        }),
        getOneQuery('/company/languages/get-one', {
          company_id: recordId?.id,
        }),
      ]);
      if (settingsResponse?.data?.success) {
        setEnableTranslation(
          settingsResponse?.data?.data?.is_internationalization === 1
            ? true
            : false
        );
      }
      if (languagesResponse?.data?.success) {
        if (languagesResponse?.data?.data?.language_id) {
          setDefaultSelectedLanguageIds([
            ...defaultSelectedLanguageIds,
            ...convertStringToArray(languagesResponse?.data?.data?.language_id),
          ]);
          setSelectedLanguageIds([
            ...selectedLanguageIds,
            ...convertStringToArray(languagesResponse?.data?.data?.language_id),
          ]);
        }
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(languagesResponse);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLanguages = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery('/languages/list');
      if (response?.data?.success) {
        setLanguagesList(response?.data?.data);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal) {
      if (_size(languagesList) === 0) getLanguages();
      setDefaultValue();
    }
  }, [openModal]);

  const handleLanguages = (id: number) => {
    let newList: any = [...selectedLanguageIds];
    if (_includes(newList, id)) {
      newList = _filter(newList, (list: any) => list !== id);
    } else {
      newList = [...newList, id];
    }
    setSelectedLanguageIds(newList);
  };

  const closeModel = () => {
    setEnableTranslation(false);
    setSelectedLanguageIds([1]);
    setRecordId(NULL);
    toggle();
  };

  const handleSubmit = async () => {
    if (_isEqual(defaultSelectedLanguageIds, selectedLanguageIds))
      return errorToast('No changes found to update.');
    setLoading(true);
    try {
      const languagesObject: any = {
        company_id: recordId?.id,
        language_id: _join(_uniq(selectedLanguageIds), ','),
      };
      await addUpdateQuery(
        '/company/settings/update',
        {
          org_id: recordId?.id,
          is_internationalization: enableTranslation ? 1 : 0,
        },
        'put'
      );
      const response: any = await addUpdateQuery(
        '/company/languages/update',
        languagesObject,
        'put'
      );
      if (response?.data?.success) {
        successToast('Languages has been updated successfully.');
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
      width={800}
      onClose={closeModel}
      onSave={handleSubmit}
      title='Assign Languages'
      yesButtonText='Assign Languages'
      yesButtonTextWidth={165}
      yesButtonLoading={loading}
      content={
        <Fragment>
          <SingleButton
            title='Enable Translation'
            checked={enableTranslation}
            onClick={() => setEnableTranslation(!enableTranslation)}
            marginBottom={3}
          />
          {enableTranslation && (
            <Box display='flex' flexWrap='wrap' columnGap={2} rowGap={2.5}>
              {_map(languagesList, (list: any, index) => (
                <Box key={index} width={170}>
                  <SingleButton
                    title={`${list?.title} ${
                      list?.id === 1 ? '(Default)' : EMPTY_STRING
                    }`}
                    checked={_includes(selectedLanguageIds, list?.id)}
                    onClick={() => list?.id !== 1 && handleLanguages(list?.id)}
                  />
                </Box>
              ))}
            </Box>
          )}
        </Fragment>
      }
    />
  );
};

export default AssignLanguagesModal;
