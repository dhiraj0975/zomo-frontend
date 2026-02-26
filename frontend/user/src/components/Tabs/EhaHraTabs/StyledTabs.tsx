'use client';

import React, { Fragment } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _get from 'lodash/get';
import _toNumber from 'lodash/toNumber';
import _includes from 'lodash/includes';
import { useRouter, useSearchParams } from 'next/navigation';
import { useErrorToast } from '@/utils/serverError';
import { SvgLock, SvgUnlocked } from '@/images/module/resultPageSvg';
import { useTranslation } from '@/contexts/LangContext';
import styled from '@emotion/styled';
import { PAGINATION_TYPE } from '@common/constants/defaults';

const shakeAnimation = `
  @keyframes shakeAnimation {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }
`;

const StyledStep = styled(Stack)`
  ${shakeAnimation};

  &.shake {
    animation: shakeAnimation 0.4s ease;
  }
`;

const StyledBox1 = styled(Box)`
  ${shakeAnimation};

  background-color: var(--card-background-color);
  border: 1px dashed var(--light-svg-color);
  border-radius: 50%;
  height: 38px;
  width: 38px;
  display: flex;
  align-items: center;
  justify-content: center;

  &.shake {
    animation: shakeAnimation 0.4s ease;
  }
`;

const StyledBox2 = styled(Box)`
  ${shakeAnimation};

  &.shake {
    animation: shakeAnimation 0.4s ease;
  }
`;

const TabsComponent = ({
  selectedTab,
  handleAssessmentChange,
  handleMobileTabChange,
  seletedTabTitle,
  listing,
  type,
}: any) => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');
  const [shakeId, setShakeId] = React.useState<number | null>(null);

  // Get previously answered tabs
  let storedAnsweredTabs = JSON.parse(
    sessionStorage.getItem('prevTabId') || '[]'
  );

  function serializeArray(arr: any) {
    const seen = new WeakSet();
    return JSON.stringify(arr, (key, value) => {
      if (typeof value === 'object' && value !== null) {
        if (seen.has(value)) {
          return '[Circular]';
        }
        seen.add(value);
      }
      return value;
    });
  }

  sessionStorage.setItem('prevTabId', serializeArray(storedAnsweredTabs));

  return (
    <Fragment>
      {_map(listing, (item, index) => {
        const lastIndex = _size(listing) - 1;
        const isResult = item?.id === 7;
        const healthStatusCheck = type === 'eha';
        const completedHRATabIds = _get(item, 'status') === 'done';
        const completedIds = _map(storedAnsweredTabs, _toNumber);
        const completedEHATabIds = _includes(completedIds, _toNumber(item?.id));

        const isCompleted = completedEHATabIds || completedHRATabIds;

        const prevItem = listing[index - 1];
        const prevId = prevItem?.id;
        const prevStatus = prevItem?.status;

        const prevItemCompleted =
          index === 0 ||
          prevStatus === 'done' ||
          _includes(completedIds, _toNumber(prevId));

        const isUnlocked =
          !healthStatusCheck || isCompleted || prevItemCompleted;
        const handlePress = () => {
          handleMobileTabChange && handleMobileTabChange();
          if (healthStatusCheck) {
            if (!prevItemCompleted) {
              setShakeId(item.id);
              setTimeout(() => setShakeId(null), 400);
              errorToast(t('Please complete this page before proceeding'));
              return;
            }
            handleAssessmentChange(item);
          } else {
            if (isResult) {
              router.push('/my-health/results');
            } else {
              handleAssessmentChange(PAGINATION_TYPE.PREVIOUS, item);
            }
          }
        };

        return (
          <StyledStep key={item.id} direction='row' spacing={3}>
            {/* Left Side Icon with Dashed Line */}
            <Box
              className={index !== lastIndex ? 'dashed' : ''}
              // sx={{ display: { xs: 'none', md: 'block' } }}
            >
              <StyledBox1 className={shakeId === item.id ? 'shake' : ''}>
                {isUnlocked ? (
                  <SvgUnlocked
                    fillColor={
                      isCompleted
                        ? 'var(--icon-color)'
                        : 'var(--light-svg-color)'
                    }
                  />
                ) : (
                  <SvgLock fillColor={'var(--light-svg-color)'} />
                )}
              </StyledBox1>
            </Box>

            {/* Step Content */}
            <StyledBox2
              pb={3}
              sx={{
                width: '100%',
                cursor: 'pointer',
              }}
              onClick={handlePress}
              className={shakeId === item.id ? 'shake' : ''}
            >
              <Typography
                fontSize='1.125rem'
                fontWeight={500}
                color={
                  isUnlocked ? 'var(--card-text-color)' : 'var(--light-color)'
                }
              >
                {t('Step')} {index + 1} – {item.title}
              </Typography>

              <Typography
                mt={0.8}
                fontSize='0.75rem'
                color={
                  isCompleted
                    ? 'var(--success-text-color)'
                    : 'var(--light-color)'
                }
              >
                {isCompleted ? t('Completed') : t('Incomplete')}
              </Typography>
            </StyledBox2>
          </StyledStep>
        );
      })}
    </Fragment>
  );
};

export default TabsComponent;
