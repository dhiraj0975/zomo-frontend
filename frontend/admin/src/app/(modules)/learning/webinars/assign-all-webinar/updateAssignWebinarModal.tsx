// Libraries
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _includes from 'lodash/includes';

// Common Components
import Input from '@/components/Input';
import Modal from '@/components/Modal';
import MultipleSelectButtons from '@/components/CheckBox/multipleSelectButtons';

import { useServerToast, useErrorToast } from '@/utils/serverError';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const UpdateAssignWebinarModal = ({
  webinarList,
  setWebinarList,
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [searchWebinar, setSearchWebinar] = useState(EMPTY_STRING);

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.learning?.scheduling?.list,
        {
          organization_id: recordId?.organization_id,
          type: 'assignAllWebinar',
        }
      );
      if (response?.data?.success) {
        const webinarIds = _map(
          _filter(response?.data?.data, { selected: 1 }),
          'id'
        );
        const webinars: any = [
          {
            id: 1,
            title: 'Select all',
            isChecked: _size(webinarList?.[0]?.items) === _size(webinarIds),
            items: _map(webinarList?.[0]?.items, (row: any, key: string) => ({
              id: row?.id,
              key: key,
              title: row?.title,
              isChecked: _includes(webinarIds, row?.id) ? true : false,
            })),
          },
        ];
        setWebinarList(webinars);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const resetCheckboxes = () => {
    const reset: any = _map(webinarList, (group: any) => ({
      ...group,
      isChecked: false,
      items: _map(group?.items, (item: any) => ({
        ...item,
        isChecked: false,
      })),
    }));
    setWebinarList(reset);
  };

  useEffect(() => {
    if (openModal) {
      resetCheckboxes();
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
      const webinarIds = _map(
        _filter(webinarList?.[0]?.items, (item: any) => item?.isChecked),
        'id'
      );
      const response: any = await addUpdateQuery(
        endpoints?.learning?.scheduling?.update,
        {
          organization_id: recordId?.organization_id,
          webinar_id: _join(webinarIds, ','),
          type: 'assignAllWebinar',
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

  const searchWebinars = (data: any[], search: string) =>
    _map(data, (group) => ({
      ...group,
      items: _filter(group.items, (item: any) =>
        item.title?.toLowerCase().includes(search.toLowerCase())
      ),
    }));

  const filteredWebinarList = searchWebinars(webinarList, searchWebinar);

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      onSave={handleSubmit}
      title='Update Webinar Videos'
      yesButtonText='Update'
      yesButtonLoading={loading}
      content={
        <Box className='list'>
          <Input
            type='text'
            name='searchWebinar'
            onChange={(value: string) => setSearchWebinar(value)}
            placeHolder='Search by name'
            marginBottom={16}
          />
          <Box className='scroll-list'>
            <MultipleSelectButtons
              data={filteredWebinarList}
              handleChange={(newList: any) => setWebinarList(newList)}
              customRow={4}
            />
          </Box>
        </Box>
      }
    />
  );
};

export default UpdateAssignWebinarModal;
