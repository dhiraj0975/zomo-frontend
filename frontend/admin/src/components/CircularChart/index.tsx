// Libraries
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';

const Section = styled.section`
  position: relative;
  width: 80px;
  height: 80px;

  .text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
  }
`;

const Svg: any = styled.svg`
  display: block;
  width: 100%;
  height: 100%;
`;

const CircleBg = styled.path`
  fill: none;
  stroke: var(--color-circle-progress-stroke);
  stroke-width: 2;
`;

const Circle = styled.path`
  fill: none;
  stroke-width: 2;
  stroke-linecap: square;
  transform-origin: center;
  animation: progress 1s ease-out forwards;
  stroke-linecap: round;
`;

const CircularChart = ({ value, strokeColor, width, height }: any) => {
  return (
    <Section>
      <Svg viewBox='0 0 36 36' width={width} height={height}>
        <CircleBg d='M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831' />
        <Circle
          strokeDasharray={`${value}, 100`}
          stroke={strokeColor || '#1dc894'}
          transform={value < 0 ? 'scale(-1,1)' : ''}
          d='M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831'
        />
      </Svg>
      <Typography className='text' fontSize={18} fontWeight={700}>
        {`${value}%`}
      </Typography>
    </Section>
  );
};

export default CircularChart;
