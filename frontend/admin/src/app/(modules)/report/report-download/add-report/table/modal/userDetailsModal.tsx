// Libraries
import { useState, useEffect } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _capitalize from 'lodash/capitalize';

// Common Components
import Modal from '@/components/Modal';

// Utils
import { useServerToast } from '@/utils/serverError';
import { EMPTY_ARRAY, EMPTY_FIELD, NULL } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';

const UserDetails = ({ openModal, toggle, recordId, setRecordId }: any) => {
  const [loading, setLoading] = useState(false);
  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);
  const [currentUserId, setCurrentUserId] = useState(NULL);

  const { getOneQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const setDefaultViewList = (data: any) => {
    return setViewList([
      {
        id: 1,
        title: 'Role',
        value: data?.role?.title || EMPTY_FIELD,
      },
      {
        id: 2,
        title: 'User ID',
        value: data?.code || EMPTY_FIELD,
      },
      {
        id: 3,
        title: 'First Name',
        value: data?.first_name || EMPTY_FIELD,
      },
      {
        id: 4,
        title: 'Middle Name',
        value: data?.middle_name || EMPTY_FIELD,
      },
      {
        id: 5,
        title: 'Last Name',
        value: data?.last_name || EMPTY_FIELD,
      },
      {
        id: 6,
        title: 'Security Code',
        value: data?.securitycode || EMPTY_FIELD,
      },
      {
        id: 7,
        title: 'Organization ID#',
        value: data?.company?.code || EMPTY_FIELD,
      },
      {
        id: 8,
        title: 'DOB',
        value: data?.dob || EMPTY_FIELD,
      },
      {
        id: 9,
        title: 'Gender',
        value: data?.gender ? _capitalize(data?.gender) : EMPTY_FIELD,
      },
      {
        id: 10,
        title: 'Username',
        value: data?.username || EMPTY_FIELD,
      },
      {
        id: 11,
        title: 'Email',
        value: data?.email || EMPTY_FIELD,
      },
      {
        id: 12,
        title: 'Cell Phone',
        value: data?.settings?.cphone || EMPTY_FIELD,
      },
      {
        id: 13,
        title: 'Home Phone',
        value: data?.settings?.hphone || EMPTY_FIELD,
      },
      {
        id: 14,
        title: 'Address',
        value: data?.settings?.address || EMPTY_FIELD,
      },
      {
        id: 15,
        title: 'City',
        value: data?.settings?.city || EMPTY_FIELD,
      },
      {
        id: 16,
        title: 'State',
        value: data?.settings?.state || EMPTY_FIELD,
      },
      {
        id: 17,
        title: 'Zip',
        value: data?.settings?.zip || EMPTY_FIELD,
      },
      {
        id: 18,
        title: 'Status',
        value: data?.status === 1 ? 'Active' : 'Inactive',
      },
      {
        id: 19,
        title: 'Last Login Date',
        value: data?.last_login || EMPTY_FIELD,
      },
      {
        id: 20,
        title: 'Number Of Logins',
        value: data?.num_login || EMPTY_FIELD,
      },
      {
        id: 21,
        title: 'Creation Date',
        value: data?.created || EMPTY_FIELD,
      },
      {
        id: 22,
        title: 'Last Updated Date',
        value: data?.updated || EMPTY_FIELD,
      },
    ]);
  };

  const getUserDetails = async (id: number) => {
    setViewList(EMPTY_ARRAY);
    setLoading(true);
    try {
      const response: any = await getOneQuery('/user/get-one', {
        id: id,
      });
      if (response?.data?.success) {
        setDefaultViewList(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && recordId?.id !== currentUserId) {
      setCurrentUserId(recordId?.id);
      getUserDetails(recordId?.id);
    }
  }, [openModal]);

  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      title='User Details'
      loading={loading}
      hideButtons
      showCloseIcon
      content={
        <Box>
          {loading
            ? _map(Array(5), (item, index) => (
                <Stack direction='row' spacing={2} key={index} marginBottom={2}>
                  <Box minWidth={{ xs: 125, md: 200, xl: 200 }}>
                    <Skeleton
                      height={25}
                      width='100%'
                      sx={{ borderRadius: '8px' }}
                    />
                  </Box>
                  <Box minWidth='50%'>
                    <Skeleton
                      height={25}
                      width='100%'
                      sx={{ borderRadius: '8px' }}
                    />
                  </Box>
                </Stack>
              ))
            : _map(viewList, (item, index) => (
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

export default UserDetails;
