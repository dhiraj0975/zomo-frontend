'use client';
// Libraries
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Material-UI Components
import Box from '@mui/material/Box';

// Common Components
import ControlledAccordions from '@/components/Accordion';

// Local Components
import GroupAccordion from './GroupAccordion';
import IndividualAcoordion from './IndividualAcoordion';
import MoveMoreLeaderboard from './MoveMoreLeaderboard';
import TeamAccordion from './TeamAccordion';

// Styles
import Typography from '@mui/material/Typography';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

const MoveMoreAccordions = ({ data, refreshList }: any) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<any>(true);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const [marginBottom, setMarginBottom] = useState('0px');
  const handleChange = (panel: string) => (event: any, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
    setLoading(false);
  };
  let displaydataweek = 0;
  if ([0, 2].includes(data?.sc?.move_more_display)) {
    displaydataweek = 1;
  }

  useEffect(() => {
    if (data?.sc?.team === 1 || data?.sc?.group_status > 0) {
      setMarginBottom('24px');
    }
  }, [data?.sc?.team]);

  const getTitle = () => {
    if (displaydataweek === 0) {
      if (user?.org === 818 || user?.org === 614) {
        return `${t('My Progress Through')} ${
          data?.challengeDetails?.customname
        }`;
      } else {
        return `${t('My')} ${user?.org !== 1078 ? t('Location ') : ''}${t(
          'Progress For The'
        )} ${data?.challengeDetails?.customname}`;
      }
    }
    return `${t('My Weekly Progress For The')} ${
      data?.challengeDetails?.customname
    }`;
  };
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;
  const panels = [
    {
      label: t('Team'),
      show: Team,
      component: <TeamAccordion data={data} refreshList={refreshList} />,
    },
    { label: t('Group'), show: Group, component: <GroupAccordion data={data} /> },
  ];
  return (
    <Fragment>
      <ControlledAccordions
        title={getTitle()}
        fontSize='1.375rem'
        id='individual'
        maxHeight={'100%'}
        sx={{
          marginBottom: marginBottom,
          padding: { xs: '0px 8px', md: '12px 20px' },
        }}
        expandedPanel={
          expanded === true || expanded === 'individual' ? 'individual' : false
        }
        onChange={handleChange}
      >
        <IndividualAcoordion data={data} refreshList={refreshList} />
      </ControlledAccordions>

      {_map(panels, ({ label, show, component }) => {
        if (!show) return null;
        const panelId = label.toLowerCase();

        return (
          <ControlledAccordions
            key={panelId}
            title={
              <Typography component={'span'} variant='h2' fontWeight={500}>
                {t(label)}
              </Typography>
            }
            fontSize='24px'
            id={panelId}
            maxHeight={1106}
            sx={{ marginBottom: marginBottom }}
            expandedPanel={expanded === panelId ? panelId : false}
            onChange={handleChange}
          >
            {component}
          </ControlledAccordions>
        );
      })}

      {data?.sc?.leaderboard_setting === 1 && data?.in_ranking !== 1 && (
        <Box mt={3}>
          <Typography variant='h2' fontWeight={500} mb={2}>
            {t('Leaderboard')}
            <Typography variant='h4' fontWeight={400} mb={2} component={'span'}>
              {' '}
              ({t('Ranking')}: {data?.data?.participationrankingyour}{' '}
              {t('out of')} {data?.data?.participationrankingtotal}{' '}
              {t('participants')})
            </Typography>
          </Typography>
          <MoveMoreLeaderboard data={data} />
        </Box>
      )}
    </Fragment>
  );
};

export default MoveMoreAccordions;
