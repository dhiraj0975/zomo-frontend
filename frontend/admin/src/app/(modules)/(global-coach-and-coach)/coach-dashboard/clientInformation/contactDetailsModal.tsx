// Libraries
import { useState, useEffect } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Common Components
import Modal from '@/components/Modal';

// Utils
import { EMPTY_ARRAY, EMPTY_FIELD, NULL } from '@common/constants/defaults';

const AssignTo = ({ openModal, toggle, recordId, setRecordId }: any) => {
  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);

  const setDefaultViewList = (data: any) => {
    return setViewList([
      {
        id: 1,
        title: 'Event Phone Number',
        value: data?.contact || EMPTY_FIELD,
      },
      {
        id: 1,
        title: 'Home Phone Number',
        value: data?.homeContact || EMPTY_FIELD,
      },
      {
        id: 2,
        title: 'Ext.',
        value: data?.extension || EMPTY_FIELD,
      },
    ]);
  };

  useEffect(() => {
    if (openModal) {
      setDefaultViewList(recordId);
    }
  }, [openModal]);

  const closeModel = () => {
    setViewList(EMPTY_ARRAY);
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      title='Contact Details'
      hideButtons
      showCloseIcon
      content={
        <Box>
          {_map(viewList, (item, index) => (
            <Stack direction='row' spacing={2} key={index} marginBottom={2}>
              <Box minWidth={{ xs: 125, md: 200, xl: 200 }}>
                <Typography fontWeight={600}>{item?.title}</Typography>
              </Box>
              <Box>
                <Typography>{item?.value}</Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      }
    />
  );
};

export default AssignTo;
