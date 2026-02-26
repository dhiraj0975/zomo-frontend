'use client';

import { Box } from '@mui/system';
import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import Alert from '@mui/material/Alert';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import _every from 'lodash/every';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)``;

const AlertBarMsgComponent = ({
  close = () => {},
  data,
}: {
  close?: () => void;
  data?: any;
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [showAlert, setShowAlert] = useState(true);

  const userEntries = data?.data?.myTeamDetails?.teamMember?.filter(
    (member: any) => member.user_id === user?.id
  );

  // Find the most relevant current user entry
  const currentMemberDetails =
    userEntries?.find((m: any) => m.baton_status !== 3) || userEntries?.[0];

  // Core values
  const goal_based = data?.sc?.race_type;
  const mycurrntbatonstatus = currentMemberDetails?.baton_status;

  const teamCompleted = _every(
    data?.data?.myTeamDetails?.teamMember,
    (member: any) => member?.baton_status === 3
  );

  // Default alert object
  let alertValidData = {
    severity: data?.severity || 'success',
    content: data?.content || 'test',
    icon: false,
  };

  // Conditions for baton alerts
  if (mycurrntbatonstatus === 1 && goal_based === 3) {
    alertValidData = {
      ...alertValidData,
      severity: 'warning',
      content: 'You now have the baton 🏃🏻‍♂️‍➡️',
    };
  } else if (
    mycurrntbatonstatus === 2 ||
    (mycurrntbatonstatus === 1 && (goal_based === 2 || goal_based === 1))
  ) {
    alertValidData = {
      ...alertValidData,
      severity: 'warning',
      content: 'You now have the baton 🏃🏻‍♂️‍➡️',
    };
  } else if (mycurrntbatonstatus === 0 && !teamCompleted) {
    alertValidData = {
      ...alertValidData,
      severity: 'success',
      content: 'You are next in line to receive the Baton. Get ready 🧎🏻‍♂️‍➡️',
    };
  } else if (mycurrntbatonstatus === 3 && !teamCompleted) {
    alertValidData = {
      ...alertValidData,
      severity: 'success',
      content:
        'Congratulations! You have completed your required challenge goal and have passed the baton to the next team member 🎉',
    };
  } else if (teamCompleted) {
    alertValidData = {
      ...alertValidData,
      severity: 'success',
      content:
        'Congratulations! Your team has completed the entire challenge 🎉',
    };
  }

  const handleClose = () => {
    const schaduleId = data?.sc?.id;
    if (!schaduleId) return;

    const relayAlerts = JSON.parse(
      localStorage.getItem('hidderRelayAlertsSchaduleId') || '[]'
    );

    const alreadyExists = relayAlerts.some(
      (item: { alertScId: number }) => item.alertScId === schaduleId
    );

    if (!alreadyExists) {
      relayAlerts.push({ alertScId: schaduleId });
      localStorage.setItem(
        'hidderRelayAlertsSchaduleId',
        JSON.stringify(relayAlerts)
      );
    }

    setShowAlert(false);
  };

  useEffect(() => {
    const storedAlerts = JSON.parse(
      localStorage.getItem('hidderRelayAlertsSchaduleId') || '[]'
    );

    const alreadyHidden = storedAlerts.some(
      (item: { alertScId: number }) => item.alertScId === data?.sc?.id
    );

    if (alreadyHidden) {
      setShowAlert(false); // don’t show alert if already hidden
    }
  }, [data?.sc?.id]);

  const style = {
    width: '100%',
    height: '100%',
    marginBottom: '20px',
    padding: '4px 16px',
    fontSize: '16px',
  };

  const { severity, content, icon } = alertValidData;

  return (
    <StyledBox>
      {showAlert && (
        <Alert
          icon={icon}
          severity={severity}
          style={style}
          onClose={handleClose}
        >
          {t(content)}
        </Alert>
      )}
    </StyledBox>
  );
};

export default AlertBarMsgComponent;
