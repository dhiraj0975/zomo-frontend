import React, { Fragment } from 'react';
import Stack from '@mui/material/Stack';
import { useTranslation } from '@/contexts/LangContext';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';

interface WaterGlassProps {
  beforeTopOffset: number | any;
  afterTopOffset: number | any;
  goalToReach?: number | any;
  progress?: number | any;
  width?: number | string;
  height?: number | string;
  mainWidth?: number | string;
  mainHeight?: number | string;
  minWidth?: number;
  glasstransform?: string;
  showTooltip?: boolean;
  placeSelf?: string;
  todaywaterlog?: any;
  perdaylogrequired?: any;
  percentage?: number;
  tracker?: boolean;
}

const WaterGlass: React.FC<WaterGlassProps> = ({
  beforeTopOffset,
  afterTopOffset,
  minWidth,
  width: propWidth,
  height: propHeight,
  mainWidth,
  mainHeight,
  glasstransform: proptransform,
  goalToReach,
  todaywaterlog,
  progress,
  showTooltip = true,
  placeSelf,
  perdaylogrequired,
  percentage = 50,
  tracker,
}) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const isLARGE_DESKTOP = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  return (
    <Fragment>
      <div
        style={{
          position: 'relative',
          placeSelf: placeSelf || 'center',
          width: mainWidth,
          height: mainHeight,
        }}
      >
        <div
          className='water'
          style={
            {
              '--before-top-offset': `${-beforeTopOffset}%`,
              '--after-top-offset': `${-afterTopOffset}%`,
              width: propWidth || '145px',
              height: propHeight || '200px',
            } as React.CSSProperties
          }
        >
          <div className='wave'> </div>
          <div className='watersvg'> </div>
          <section className='sticky'>
            <div className='bubbles'>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
              <div className='bubble'></div>
            </div>
          </section>
        </div>

        <div
          id='tooltip'
          style={{
            width: propWidth || '145px',
            top: '23%',
            transform: proptransform,
          }}
        >
          <Stack
            direction='row'
            justifyContent='center'
            alignItems='center'
            gap={1}
          >
            <svg width='21' height='1' viewBox='0 0 21 12' fill='none'>
              <line
                x1='21'
                y1='0.5'
                y2='0.5'
                stroke='red'
                strokeDasharray='2 2'
              />
            </svg>
            {showTooltip && (
              <div className='tooltip-box' style={{ minWidth: minWidth }}>
                {goalToReach ? (
                  <span className='before-label'>
                    {t('Goal of Water Consumed Per Day')} : {goalToReach}{' '}
                    {t('Oz')}
                    <br />
                  </span>
                ) : (
                  todaywaterlog && (
                    <span className='before-label'>{todaywaterlog}</span>
                  )
                )}
                {perdaylogrequired && (
                  <Box className='after-label'>{perdaylogrequired}</Box>
                )}
                {progress ? (
                  <span className='after-label'>
                    {t('Progress ')} : {progress} {t('Oz')}
                  </span>
                ) : (
                  tracker && (
                    <span className='after-label'>
                      {t('Progress ')} : 0 {t('Oz')}
                    </span>
                  )
                )}
              </div>
            )}
          </Stack>
        </div>
      </div>
      <style jsx>{`
        .water {
          position: relative;
          background-color: #b5dbfd;
          border-radius: 4% 4% 25% 25% / 10% 10% 100% 100%;
          box-shadow: -20px 1px 11px 8px #8dcafc inset;
          overflow: hidden;
        }

        .watersvg {
          height: 24px;
          background-color: #f5f8f9;
          width: 82% !important;
          margin: 0 11px;
          position: relative;
          top: 96%;
          border-radius: 0 0 36% 36% !important;
        }

        .water svg {
          position: absolute;
          top: 40%;
          margin: 0 30px;
        }

        .water::before,
        .water::after {
          content: '';
          position: absolute;
          width: 200%;
          border-radius: 40%;
          animation: moving 15s linear infinite;
          background: #f5f8f9;
        }

        .water::before {
          top: var(--before-top-offset);
          left: -50%;
          height: 200%;
          background: #f5f8f9;
        }

        .water::after {
          top: var(--after-top-offset);
          left: -52%;
          height: 210%;
          background-color: #f5f8f980;
          animation-delay: 0.7s;
        }

        .bubles_svg {
          animation: moving 12s linear infinite;
        }

        @keyframes moving {
          0% {
            transform: rotate(0deg);
          }

          100% {
            transform: rotate(650deg);
          }
        }

        #tooltip {
          opacity: 1;
          position: absolute;
          z-index: 1;
          right: 0;
        }

        .tooltip-box {
          border: 1px solid #d9d9d9;
          border-radius: 12px;
          padding: 10px;
          background: transparent !important;
        }

        .before-label {
          color: var(--primary-button-background-color);
          font-size: 14px;
          font-weight: 400;
          line-height: 16.41px;
          text-align: center;
        }

        .after-label {
          color: var(--body-text-color);
          font-size: 14px;
          font-weight: 400;
          line-height: 16.41px;
          text-align: center;
        }

        .sticky {
          position: absolute;
          width: 145px;
          height: 200px;
          top: 0;
          left: 0;
        }

        .bubbles {
          position: relative;
          width: 100%;
          height: 100%;
          z-index: 0;
          overflow: hidden;
        }

        .bubble {
          position: absolute;
          bottom: -100px;
          width: 10px;
          height: 10px;
          background: #f1f1f1;
          border-radius: 50%;
          opacity: 0.5;
          animation: rise 10s infinite ease-in;
        }

        .bubble:nth-of-type(1) {
          width: 10px;
          height: 10px;
          left: 40%;
          animation-duration: 8s;
          animation-delay: 5s;
        }

        .bubble:nth-of-type(2) {
          width: 20px;
          height: 20px;
          animation-duration: 5s;
          animation-delay: 1s;
        }

        .bubble:nth-of-type(3) {
          width: 20px;
          height: 20px;
          animation-duration: 7s;
          animation-delay: 2s;
        }

        .bubble:nth-of-type(4) {
          width: 30px;
          height: 30px;
          animation-duration: 11s;
          animation-delay: 0s;
        }

        .bubble:nth-of-type(5) {
          width: 10px;
          height: 10px;
          left: 50%;
          animation-duration: 6s;
          animation-delay: 1s;
        }

        .bubble:nth-of-type(6) {
          width: 20px;
          height: 20px;
          animation-duration: 8s;
          animation-delay: 3s;
        }

        .bubble:nth-of-type(7) {
          width: 20px;
          height: 20px;
          animation-duration: 12s;
          animation-delay: 2s;
        }

        .bubble:nth-of-type(8) {
          width: 30px;
          height: 30px;
          left: 20%;
          animation-duration: 6s;
          animation-delay: 2s;
        }

        .bubble:nth-of-type(9) {
          width: 15px;
          height: 15px;
          left: 2%;
          animation-duration: 5s;
          animation-delay: 1s;
        }

        .bubble:nth-of-type(10) {
          width: 30px;
          height: 30px;
          left: 1%;
          animation-duration: 10s;
          animation-delay: 4s;
        }

        @keyframes rise {
          0% {
            bottom: -100px;
            transform: translateX(0);
          }

          50% {
            transform: translate(100px);
          }

          100% {
            bottom: 1080px;
            transform: translateX(-200px);
          }
        }
      `}</style>
    </Fragment>
  );
};

export default WaterGlass;
