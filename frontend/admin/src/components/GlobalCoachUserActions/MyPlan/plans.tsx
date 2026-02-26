// Libraries
import { useState } from 'react';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _slice from 'lodash/slice';

// Common Components
import ImageView from '@/components/UploadedFileView/tableColumnImage';
import ReadMoreText from '@/components/ReadMoreText';
import Button from '@/components/Button';
import { useTruncatedHTML } from '@/components/ReadMoreText/useTruncatedHTML';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { checkImageURL } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

// Icons
import { EventAttendanceIcon } from '@/images/table';

const LinearProgressStyled = styled(LinearProgress)`
  background-color: var(--color-table-action-button-background);
  border-radius: 5px;
  height: 6px;

  .MuiLinearProgress-bar {
    background-color: var(--color-button-background-alt);
    border-radius: 5px;
  }

  .MuiLinearProgress-dashed {
    background-image: radial-gradient(
      var(--color-button-background-alt) 0%,
      var(--color-button-background-alt) 16%,
      transparent 42%
    );
  }
`;

const PlanSection = styled(Box)`
  border-radius: 10px;
  padding: 20px;
  background-color: var(--color-white);
  box-shadow: 0px 0px 4px 1px rgba(0, 0, 0, 0.06);

  .text-ellipsis {
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    cursor: pointer;
  }
`;

const PlanCard = ({
  activeTab,
  item,
  key,
  actions,
}: {
  activeTab: number;
  item: any;
  key: number;
  actions: (type: number, id: number) => void;
}) => {
  const { displayText } = useTruncatedHTML(item?.description, 65);

  return (
    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 4 }} key={key}>
      <PlanSection>
        <Stack direction='row' spacing={2.5}>
          <Box
            sx={{
              img: {
                borderRadius: '50%',
              },
            }}
          >
            {checkImageURL(item?.icon) ? (
              <ImageView
                src={item?.icon}
                alt='Plan Icon'
                width={110}
                height={110}
              />
            ) : (
              EMPTY_FIELD
            )}
          </Box>
          <Box width='100%'>
            <Tooltip id='common-tooltip' title={item?.name} placement='top'>
              <Typography
                fontSize={18}
                marginBottom={1.25}
                className='text-ellipsis'
              >
                {item?.name}
              </Typography>
            </Tooltip>
            {activeTab === 0 && (
              <Box className='flex-align-center' gap={1} marginBottom={1}>
                <EventAttendanceIcon /> {item?.start_date} - {item?.end_date}
              </Box>
            )}
            <Box height={75}>
              {item?.description ? (
                <ReadMoreText
                  modelTitle={item?.name}
                  content={displayText}
                  fullContent={item?.description}
                  htmlContent
                />
              ) : (
                <Typography
                  fontSize={16}
                  fontWeight={400}
                  lineHeight={'22px'}
                  color='var(--color-label)'
                >
                  Description not available
                </Typography>
              )}
            </Box>
            {activeTab === 0 && (
              <Box>
                <Typography
                  fontSize={16}
                  fontWeight={500}
                  marginBottom={0.5}
                  textAlign='right'
                >
                  {item?.progress}% Completed
                </Typography>
                <LinearProgressStyled
                  variant='determinate'
                  value={item?.progress}
                />
              </Box>
            )}
            <Box display='flex' justifyContent='flex-end'>
              {activeTab === 1 && (
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Remove'
                  backgroundColor='var(--color-text-error)'
                  borderColor='var(--color-text-error)'
                  onClick={() => actions(item?.id, 0)}
                  width={88}
                />
              )}
              {activeTab === 2 && (
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Assign Plan'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  onClick={() => actions(item?.id, 1)}
                  width={115}
                />
              )}
            </Box>
          </Box>
        </Stack>
      </PlanSection>
    </Grid>
  );
};

const Plans = ({ userId, activeTab, list, setLoading, refresh }: any) => {
  const { deleteQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/my-plan/assign-user-plan/plan-toggle',
        {
          plan_id: recordId?.planId,
          user_id: recordId?.userId,
          flag: recordId?.flag,
        }
      );
      if (response?.data?.success) {
        successToast(
          recordId?.flag
            ? 'Plan has been assigned successfully.'
            : 'Plan has been removed successfully.'
        );
        setRecordId(NULL);
        return refresh();
      }
      setLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        customTitle={
          recordId?.flag === 0
            ? 'Are you sure you want to remove this user from the plan?'
            : 'Are you sure you want to assign this plan to the user?'
        }
      />
      <Grid container spacing={3.7}>
        {_map(list, (item: any, index) => (
          <PlanCard
            activeTab={activeTab}
            item={item}
            key={index}
            actions={(planId, flag) => {
              setRecordId({ planId: planId, userId: userId, flag });
              setDeleteConfirmationModal(!deleteConfirmationModal);
            }}
          />
        ))}
      </Grid>
    </Box>
  );
};

export default Plans;
