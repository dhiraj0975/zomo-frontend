import Drawer from '@mui/material/Drawer';
import Fade from '@mui/material/Fade';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Fragment, useEffect } from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useState } from 'react';
import { ActiviteSvg } from '@/images/header';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _isempty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import NavbarMenuFilter from '../../NavbarMenuFilter';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { getActivites } from '@/redux/slices/dashboardSlice';
import useAuth from '@/contexts/useAuth';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import Tabs from '@/components/Tabs';
import { TabDesign, WithoutTabDesign } from './Common';
import { UNDEFINED } from '@common/constants/defaults';
import CloseIcon from '@mui/icons-material/Close';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';

interface Props {
  windowdrawer?: () => Window;
}
const Activities: React.FC = (props: Props) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { dataManagerList } = NavbarMenuFilter();
  const serverErrorToast = useServerToast();
  const router = useRouter();
  const { user } = useAuth();
  const [activitiesOpen, setactivitiesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [customName, setCustomName] = useState('');
  const [isClosing, setIsClosing] = useState(false);
  const { theme } = useSelector((state) => state.commonSlice);

  const { activityError, activityData, activityLoading } = useSelector(
    (state: RootState) => state.dashboardReducer
  );

  const findSubmenuDetails = () => {
    if (!_isempty(dataManagerList)) {
      _forEach(dataManagerList, (menuItem) => {
        if (menuItem?.Mainmenuname === 'Activities') {
          setCustomName(menuItem?.Mainmenucustomname || menuItem?.Mainmenuname);
        }
      });
    }
  };
  useEffect(() => {
    findSubmenuDetails();
  }, [dataManagerList]);

  const ActivitiyeshandleDrawerToggle = () => {
    if (!isClosing) {
      setactivitiesOpen(!activitiesOpen);
      if (_isempty(activityData)) {
        dispatch(
          getActivites(getListQuery, {
            company_id: user?.org_id,
            department_id: user?.department_id,
            location_id: user?.location,
          })
        );
      }
    }
  };
  const handleTabChange = (value: number) => {
    setActiveTab(value);
  };
  useEffect(() => {
    if (_isempty(activityData) && activityError)
      serverErrorToast(activityError);
  }, [activityData, activityError]);

  const transformedTabs = _map(activityData?.datas, (label: any) => ({
    label: label?.tab_title,
    icon: undefined,
  }));
  const filteredData = (Data: any[]) =>
    _filter(Data, (data) => !_isempty(data?.formType));

  return (
    <Fragment>
      <Tooltip
        slots={{ transition: Fade }}
        slotProps={{
          transition: { timeout: 400 }, // Pass transition props here
        }}
        title={t(`Activities_${user?.org_id}`, customName || 'Activities')}
      >
        <IconButton
          sx={{ p: '0.5rem', width: '2.5rem', height: '2.5rem' }}
          onClick={ActivitiyeshandleDrawerToggle}
        >
          <ActiviteSvg fillColor={'var(--icon-color)'} />
        </IconButton>
      </Tooltip>
      <Drawer
        variant='temporary'
        anchor='right'
        open={activitiesOpen}
        onTransitionEnd={() => {
          setIsClosing(false);
        }}
        onClose={() => {
          setactivitiesOpen(false);
        }}
        sx={{
          display: { xs: 'block', sm: 'block' },

          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: {
              xs: '100vw',
              sm: '100vw',
              md: '60vw',
              lg: '60vw',
              xl: '60vw',
            },
          },
        }}
      >
        <Stack
          direction='row'
          justifyContent='space-between'
          alignItems='center'
          px={3}
          pt={3}
          sx={{
            backgroundColor: theme === 'dark' ? '#121212' : '#fff',
          }}
        >
          {/* <ToolBar
            currentTitle={t(
              `Activities_${user?.org_id}`,
              customName || 'Activities'
            )}
            mb='0'
            isViewall={false}
            noWrap={false}
          /> */}
          <Stack
            direction='row'
            alignItems='center'
            spacing={1.5}
            maxWidth={{ xs: '100%' }}
          >
            <Stack
              sx={{
                minWidth: '8px',
                height: '38px',
                borderRadius: '3px',
                backgroundColor: 'var(--heading-opacity)',
                ':hover': {
                  backgroundColor: 'var(--heading-color)',
                },
              }}
            ></Stack>
            <Typography
              variant='h3'
              fontWeight={500}
              sx={{ color: 'var(--body-text-color)' }}
              lineHeight={1.5}
            >
              {t(`Activities_${user?.org_id}`, customName || 'Activities')}
            </Typography>
          </Stack>
          <Box
            sx={{
              cursor: 'pointer',
            }}
            onClick={() => {
              setactivitiesOpen(false);
            }}
          >
            <CloseIcon />
          </Box>
        </Stack>
        <Box
          px={3}
          sx={{
            mt: 3,
            overflowY: 'auto',
            height: 'calc(100vh - 132px)',
            '& ul': {
              padding: '0 0 0 16px !important',
            },
          }}
        >
          {activityLoading ? (
            <Box mt={3}>
              <ZomoLoadingScreen />
            </Box>
          ) : activityData.length === 0 || activityData === UNDEFINED ? (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: 'auto',
                flexDirection: 'column',
              }}
            >
              <NoDataFoundSvg line1='No Campaign' line2='Found' />
            </Box>
          ) : activityData?.tabSetting === 0 &&
            activityData?.showCompletionDate !== 1 ? (
            <>
              <Typography fontSize='1.5rem' fontWeight={500} mb={3}>
                {activityData?.pageTitle}
              </Typography>
              <WithoutTabDesign activityData={activityData} />
            </>
          ) : (
            <Fragment>
              {activityData?.tabSetting === 1 &&
                activityData?.showCompletionDate === 1 && (
                  <Tabs
                    list={transformedTabs}
                    activeTab={activeTab}
                    alignItems='center'
                    fullBorderBottom='1px solid var(--input-border-color)'
                    orientation='horizontal'
                    handleTabChange={handleTabChange}
                    minheight={0}
                    minWidth={'70px'}
                    Justifycontent={'center'}
                    scrollButtons={'auto'}
                    indicator={true}
                    mt={'0'}
                  />
                )}
              <TabDesign
                activityData={
                  activityData?.tabSetting === 0
                    ? filteredData(activityData?.datas ?? [])
                    : filteredData(
                        activityData?.datas?.[activeTab]?.activitys ?? []
                      )
                }
                setactivitiesOpen={setactivitiesOpen}
                dateTitle={activityData?.dateTitle}
              />
            </Fragment>
          )}
        </Box>
        <Box
          sx={{
            position: 'fixed',
            bottom: 0,
            width: ['-webkit-fill-available', '-moz-available'],
            padding: '24px',
            height: 'auto',
            borderTop: '2px solid rgb(130 132 134 / 50%)',
            backgroundColor: theme === 'dark' ? '#121212' : '#fff',
          }}
        >
          <Stack
            direction='row'
            alignItems='center'
            gap='5px'
            justifyContent='center'
            onClick={() => {
              router.push('/activities');
              setactivitiesOpen(false);
            }}
          >
            <Typography
              variant='body2'
              color='var(--link-color)'
              sx={{ textWrap: 'nowrap', cursor: 'pointer' }}
            >
              {t('View All Activities')}
            </Typography>
            <ArrowForwardIcon
              sx={{ color: 'var(--link-color)', cursor: 'pointer' }}
              fontSize='small'
            />
          </Stack>
        </Box>
      </Drawer>
    </Fragment>
  );
};
export default Activities;
