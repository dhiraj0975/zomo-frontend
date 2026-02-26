// Libraries
import { useState, useEffect } from 'react';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _join from 'lodash/join';

// Common Components
import Modal from '@/components/Modal';
import MultipleSelectButtons from '@/components/CheckBox/multipleSelectButtons';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Utils
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const UpdateAssignWebinarQuizModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [webinarQuizList, setWebinarQuizList] = useState<any>(EMPTY_ARRAY);

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.learning?.scheduling?.list,
        {
          organization_id: recordId?.organization_id,
          type: 'assignAllWebinarQuiz',
        }
      );
      if (response?.data?.success) {
        const webinars: any = [
          {
            id: 1,
            title: 'Select all',
            isChecked: false,
            items: _map(response?.data?.data, (row: any, key: string) => ({
              id: row?.id,
              key: key,
              title: row?.quiz_name,
              isChecked: true,
            })),
          },
        ];
        setWebinarQuizList(webinars);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal) {
      setDefaultValue();
    }
  }, [openModal]);

  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const webinarQuizIds = _map(
        _filter(webinarQuizList?.[0]?.items, (item: any) => item?.isChecked),
        'id'
      );
      const response: any = await addUpdateQuery(
        endpoints?.learning?.scheduling?.update,
        {
          organization_id: recordId?.organization_id,
          quiz_id: _join(webinarQuizIds, ','),
          type: 'assignAllWebinarQuiz',
        },
        'put'
      );
      if (response?.data?.success) {
        successToast(
          'Webinars have been assigned successfully to selected organizations.'
        );
        closeModel();
        return setLoading(false);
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
      title='Update Webinar Quiz'
      yesButtonText='Update'
      yesButtonLoading={loading}
      content={
        <MultipleSelectButtons
          data={webinarQuizList}
          handleChange={(newList: any) => setWebinarQuizList(newList)}
          customRow={4}
          hideSelectAll
        />
      }
    />
  );
};

export default UpdateAssignWebinarQuizModal;
