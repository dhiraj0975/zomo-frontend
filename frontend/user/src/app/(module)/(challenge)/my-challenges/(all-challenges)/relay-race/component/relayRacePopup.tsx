'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';
import Button from '@/components/Button';
import moment from 'moment';
import useAuth from '@/contexts/useAuth';
import _map from 'lodash/map';
import _find from 'lodash/find';
import RenderHTMLText from '@/components/HTMLText';
import Image from 'next/image';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  position: absolute;
  top: 20%;
  z-index: 10000;
  left: 50%;
  transform: translate(-50%, -50%);

  .MuiPaper-root {
    background-color: transparent !important;
  }
`;

const StyledBox2 = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  background-color: var(--body-background-color);
  min-height: 270px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0px 0px 10px 0px #0000001a;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const RelayRaceChPopup = ({
  loading,
  data,
  handleReadyClick,
  item,
  closePopup,
}: any) => {
  const { user } = useAuth();
  const { t } = useTranslation();
  // const [buttonSkip, setButtonSkip] = useState(false);
  // const [bothButtons, setBothButtons] = useState(false);
  const [sendItem, setSendItem] = useState([]);
  const memberCount = data?.data?.myTeamDetails?.memberCount;
  const totalmember = data?.data?.myTeamDetails?.teamMember?.length || 0;
  const popupData = data?.data?.popup || {};

  useEffect(() => {
    const buttonSkipCondition = data?.sc?.hide_comment === 0;
    // setButtonSkip(buttonSkipCondition);

    const isUserTurn = _map(item, (value) => {
      const isDuplicate =
        value?.duplicate === undefined ? 'no' : value?.duplicate;

      return (
        isDuplicate === 'no' &&
        value?.baton_status === 1 &&
        moment().isSameOrAfter(moment(data?.sc.start_date)) &&
        data?.sc?.race_type === 3 &&
        data?.sc?.hide_history === 0 &&
        value?.user_id === user?.id
      );
    }).some(Boolean);

    _map(item, (value) => {
      const isDuplicate =
        value?.duplicate === undefined ? 'no' : value?.duplicate;
      if (value?.user_id === user?.id && isDuplicate === 'no') {
        setSendItem(value);
      }
    });

    // setBothButtons(isUserTurn);
  }, [item, data, user]);

  const handleclosePopup = () => {
    const schaduleId = data?.sc?.id;
    if (!schaduleId) return;

    const nextInLinePopup = JSON.parse(
      localStorage.getItem('relayNextInLinePopup') || '[]'
    );

    const alreadyExists = nextInLinePopup.some(
      (item: { nextInLinePopup: number }) => item.nextInLinePopup === schaduleId
    );

    if (!alreadyExists) {
      nextInLinePopup.push({ nextInLinePopup: schaduleId });
      localStorage.setItem(
        'relayNextInLinePopup',
        JSON.stringify(nextInLinePopup)
      );
    }
    closePopup();
  };

  return (
    <Box minHeight={420} position='relative'>
      <StyledBox>
        {/* <RelayRaceSvg /> */}
        <Image
          src={popupData?.image || '/images/placeholder.png'}
          height={150}
          width={150}
          alt='Relay race icon'
          unoptimized
          objectFit='contain'
        />
      </StyledBox>
      <StyledBox2>
        {popupData?.buttonText1 === UNDEFINED &&
        popupData?.buttonText2 === UNDEFINED &&
        popupData?.titleText ? (
          <RenderHTMLText
            sx={{
              textAlign: 'center',
              marginTop: '40px',
            }}
            text={popupData?.titleText}
          />
        ) : (
          <Typography
            variant='h2'
            fontWeight={500}
            color='var(--text-color)'
            textAlign='center'
            mt={8}
          >
            {t(`You now have the baton`)}
          </Typography>
        )}
        {popupData?.title && (
          <RenderHTMLText
            text={
              popupData?.title +
              (popupData?.subTitle ? popupData?.subTitle : '')
            }
            sx={{
              textAlign: 'center',
              marginTop: '8px',
            }}
          />
        )}

        <Box>
          <Box textAlign='center' mt={2}>
            {popupData?.buttonText1 && popupData?.buttonText1 !== UNDEFINED && (
              <Button
                type={BUTTON_TYPE.BUTTON}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={popupData?.buttonText1}
                width={119}
                onClick={() => {
                  handleReadyClick(sendItem, 'accept');
                }}
                height={42}
                mr={24}
              />
            )}
            {
              // memberCount > 1 &&
              // totalmember != memberCount &&
              popupData?.buttonText2 &&
                popupData?.buttonText2 !== UNDEFINED && (
                  <Button
                    type={BUTTON_TYPE.BUTTON}
                    className='outline-primary'
                    text={popupData?.buttonText2}
                    width={119}
                    height={42}
                    onClick={() => {
                      handleReadyClick(sendItem, 'skip');
                    }}
                  />
                )
            }

            {popupData?.buttonText1 === UNDEFINED &&
              popupData?.buttonText2 === UNDEFINED && (
                <Button
                  className='outline-primary'
                  onClick={() => {
                    handleclosePopup();
                  }}
                  text='Close'
                  HoverbgColor='var(--primary-button-background-color)'
                  HoverColor='white'
                  loading={loading}
                  width={80}
                />
              )}
          </Box>
        </Box>
      </StyledBox2>
    </Box>
  );
};

export default RelayRaceChPopup;
