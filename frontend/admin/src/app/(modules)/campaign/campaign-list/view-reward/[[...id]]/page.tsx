'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';

// Common Components
import Button from '@/components/Button';
import LoadingScreen from '@/components/Loader';
import { TableFilterStyled } from '@/styles/common';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import ActivitiesDetails from './activitiesDetails';
import CategoriesDetails from './categoriesDetails';
import ChallengesDetails from './challengesDetails';
import InsuranceRewardDetails from './insuranceRewardDetails';
import CashRewardDetails from './cashRewardDetails';
import OtherRewardDetails from './otherRewardDetails';

// Utils
import Meta from '@/utils/meta';
import withRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import { BUTTON_VARIANT_TYPE, NULL } from '@common/constants/defaults';
import { campaignViewReward } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setRewardsList,
  setRewardsListActions,
} from '@/redux/slices/campaignSlice';

// API
import { useApiQueries } from '@/api';

// Icons
// Icons
import { EditIcon, DeleteIcon, DownIcon, UpIcon } from '@/images/table';

const BoxStyled: any = styled(Box)`
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-table-border);
  opacity: ${({ loading }: any) => (loading ? 0.625 : 1)};
  pointer-events: ${({ loading }: any) => (loading ? 'none' : 'auto')};

  .title {
    padding: 10px 16px;
    background-color: var(--color-transparent);
    border-bottom: 1px solid var(--color-table-border);
  }
`;

const AccordionStyled: any = styled(Accordion, {
  shouldForwardProp: (prop) => !['oddNumber'].includes(prop),
})`
  &&.MuiPaper-root.MuiAccordion-root {
    background-color: ${({ oddNumber }: any) =>
      oddNumber ? 'var(--color-white)' : 'var(--color-transparent)'};
  }

  &&.MuiPaper-root.MuiAccordion-root.Mui-expanded {
    margin: 0;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root {
    font-family: unset;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root.Mui-expanded {
    min-height: 0;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root.Mui-focusVisible {
    background-color: var(--color-transparent);
  }

  &&.MuiPaper-root.MuiAccordion-root {
    margin-bottom: 0;
    box-shadow: none;
    border-radius: 0;

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root.MuiAccordionSummary-root,
    .expand-icon.MuiButtonBase-root {
      padding: 10px 16px;
    }

    .MuiAccordionSummary-content {
      margin: 0;
    }
  }
`;

const ViewReward = () => {
  const params = useParams<{ id: string[] }>();
  const campaignId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const organizationId = params?.id?.[1] ? parseInt(params.id[1]) : NULL;

  const { getListQuery, deleteQuery } = useApiQueries();

  useBreadcrumb('campaign', campaignViewReward);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const {
    rewardsList: { list, refetch, cmpId },
  } = useSelector((state: RootState) => state.campaignReducer);

  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [expandedPlan, setExpandedPlan] = useState<string | boolean>(false);

  const handleChangeReward =
    (panel: string) => (event: any, isExpanded: boolean) => {
      setExpandedPlan(isExpanded ? panel : false);
    };

  const getRewardsList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery('/campaign/reward/view', {
        campaign_id: campaignId,
        organization_id: organizationId,
      });
      if (response?.data?.success) {
        dispatch(
          setRewardsList({ list: response?.data?.data, cmpId: campaignId })
        );
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const deleteReward = async () => {
    setDeleteConfirmationModal(!deleteConfirmationModal);
    dispatch(setRewardsListActions({ id: recordId?.reward_id }));
    try {
      const response: any = await deleteQuery(
        '/campaign/reward/delete',
        recordId
      );
      if (response?.data?.success) {
        successToast('Reward has been deleted successfully.');
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!campaignId || !organizationId) {
      setLoading(true);
      return errorToast('Campaign and organization id is required.');
    }
    if (_size(list) !== 0 && !refetch && campaignId === cmpId) return;
    getRewardsList();
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Typography variant='h2'>Rewards</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={TableFilterStyled}>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() => {
              router.push('/campaign/campaign-list');
            }}
            width={85}
          />
        </Grid>
      </Grid>
      <BoxStyled>
        <Stack
          className='title'
          direction='row'
          alignItems='center'
          spacing={2.5}
          width='100%'
        >
          <Box flexGrow={1}>
            <Typography
              fontSize={{ lg: 14, xl: 16 }}
              color='var(--color-button-background-alt)'
            >
              Reward Name
            </Typography>
          </Box>
          <Box width='115px'>
            <Typography
              fontSize={{ lg: 14, xl: 16 }}
              color='var(--color-button-background-alt)'
            >
              Actions
            </Typography>
          </Box>
        </Stack>
        <Meta title='View Reward' description='' />
        <DeleteConfirmation
          openModal={deleteConfirmationModal}
          toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
          deleteRecord={deleteReward}
          setRecordId={setRecordId}
          title='reward'
        />
        {_map(list, (item: any, index) => {
          return (
            <AccordionStyled
              key={index}
              expanded={expandedPlan === item.id}
              oddNumber={index % 2 === 0}
            >
              <AccordionSummary aria-controls='panel-content' id={item.id}>
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={2.5}
                  width='100%'
                >
                  <Box
                    flexGrow={1}
                    onClick={(event: any) =>
                      handleChangeReward(item.id)(
                        event,
                        expandedPlan !== item.id
                      )
                    }
                  >
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color={
                        expandedPlan === item.id
                          ? 'var(--color-button-background-alt)'
                          : 'var(--color-button-text-secondary)'
                      }
                    >
                      {item?.reward_name}
                    </Typography>
                  </Box>
                  <Box>
                    <Stack direction='row' alignItems='center' spacing={1.3}>
                      <ActionButton
                        path={`/campaign/campaign-list/add-reward/${campaignId}/${organizationId}/${item.id}`}
                        icon={<EditIcon />}
                        title='Edit'
                      />
                      <ActionButton
                        icon={<DeleteIcon />}
                        title='Delete'
                        onClick={() => {
                          setRecordId({
                            reward_id: item?.id,
                            campaign_id: campaignId,
                            organization_id: organizationId,
                          });
                          setDeleteConfirmationModal(!deleteConfirmationModal);
                        }}
                      />
                      <ActionButton
                        icon={
                          item?.id === expandedPlan ? <UpIcon /> : <DownIcon />
                        }
                        title={
                          item?.id === expandedPlan ? 'Collapse' : 'Expand'
                        }
                        onClick={(event: any) =>
                          handleChangeReward(item.id)(
                            event,
                            expandedPlan !== item.id
                          )
                        }
                      />
                    </Stack>
                  </Box>
                </Stack>
              </AccordionSummary>
              <AccordionDetails>
                <Box marginBottom={3.8}>
                  {_size(item?.activitys) > 0 && (
                    <ActivitiesDetails activities={item?.activitys} />
                  )}
                  {_size(item?.categorys) > 0 && (
                    <CategoriesDetails categories={item?.categorys} />
                  )}
                  {_size(item?.challenges) > 0 && (
                    <ChallengesDetails challenges={item?.challenges} />
                  )}
                </Box>
                <Box>
                  <Typography variant='h2' marginBottom={2.5}>
                    Rewards Details
                  </Typography>
                  {_size(item?.insurance) > 0 && (
                    <InsuranceRewardDetails insurances={item?.insurance} />
                  )}
                  {_size(item?.cash) > 0 && (
                    <CashRewardDetails cashes={item?.cash} />
                  )}
                  {_size(item?.other) > 0 && (
                    <OtherRewardDetails others={item?.other} />
                  )}
                </Box>
              </AccordionDetails>
            </AccordionStyled>
          );
        })}
      </BoxStyled>
    </Box>
  );
};

export default withRole(
  ViewReward,
  modulesAccess?.campaign?.campaignList?.viewReward
);
