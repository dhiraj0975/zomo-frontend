// Libraries
import { useState, useEffect } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Common Components
import Modal from '@/components/Modal';

// Utils
import { useServerToast } from '@/utils/serverError';
import { EMPTY_ARRAY, EMPTY_FIELD, NULL } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';

const ParticipationSummary = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const [loading, setLoading] = useState(false);
  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);
  const [currentUserId, setCurrentUserId] = useState(NULL);

  const { getOneQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const setDefaultViewList = (data: any) => {
    return setViewList([
      {
        id: 1,
        title: 'Participation Requirement Summary',
        list: [
          {
            label: 'Physician Form',
            value: data?.physicianDateWithStatus || EMPTY_FIELD,
          },
          {
            label: 'Dental Visit Form',
            value: data?.dentalDateWithStatus || EMPTY_FIELD,
          },
          {
            label: 'Optometrist Form',
            value: data?.optometristDateWithStatus || EMPTY_FIELD,
          },
          {
            label: 'Tobacco Affidavit Form',
            value: data?.tobaccoDateWithStatus || EMPTY_FIELD,
          },
        ],
      },
      {
        id: 2,
        title: 'Health Report',
        list: [
          {
            label: 'Biometric Data Date',
            value: data?.biometricFormDate || EMPTY_FIELD,
          },
          {
            label: 'Physician Status',
            value: data?.biometricStatus || EMPTY_FIELD,
          },
        ],
      },
      {
        id: 3,
        title: 'Dental Section',
        list: [
          {
            label: 'Date Form Received',
            value: data?.dentalFormDate || EMPTY_FIELD,
          },
          { label: 'Dental Status', value: data?.dentalStatus || EMPTY_FIELD },
        ],
      },
      {
        id: 4,
        title: 'Optometrist Section',
        list: [
          {
            label: 'Date Form Received',
            value: data?.optometristFormDate || EMPTY_FIELD,
          },
          {
            label: 'Optometrist Status',
            value: data?.optometristStatus || EMPTY_FIELD,
          },
        ],
      },
      {
        id: 5,
        title: 'Tobacco Section',
        list: [
          {
            label: 'Date Form Received',
            value: data?.tobaccoFormDate || EMPTY_FIELD,
          },
          {
            label: 'Tobacco  Status',
            value: data?.tobaccoStatus || EMPTY_FIELD,
          },
        ],
      },
    ]);
  };

  const getSummaryDetails = async (id: number, orgId: number) => {
    setViewList(EMPTY_ARRAY);
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/user/participation-report-view',
        {
          id: id,
          org_id: orgId,
        }
      );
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
      getSummaryDetails(recordId?.id, recordId?.orgId);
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
      title='Participation Summary'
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
                <Box key={index}>
                  <Typography variant='h2' fontSize={18} marginBottom={2}>
                    {item?.title}
                  </Typography>
                  {_map(item?.list, (item: any, index: number) => (
                    <Stack
                      direction='row'
                      spacing={2}
                      key={index}
                      marginBottom={2}
                    >
                      <Box minWidth={{ xs: 125, md: 200, xl: 200 }}>
                        <Typography fontWeight={600}>{item?.label}</Typography>
                      </Box>
                      <Box>
                        <Typography>{item?.value}</Typography>
                      </Box>
                    </Stack>
                  ))}
                </Box>
              ))}
        </Box>
      }
    />
  );
};

export default ParticipationSummary;
