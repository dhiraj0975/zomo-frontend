// Libraries
import styled from '@emotion/styled';

// Common Components
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';

const Section = styled.section<{
  width: string;
  height: string;
  margin: string;
}>`
  position: relative;
  width: ${({ width }: any) => width};
  height: ${({ height }: any) => height};
  margin: ${({ margin }: any) => margin};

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

const CircleBg = styled('path', {
  shouldForwardProp: (prop) => prop !== 'strokeBg', // Correct filtering
})<{ strokeBg?: string }>`
  fill: none;
  stroke: ${({ strokeBg }) => strokeBg};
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

const CustomTypography = styled(Stack, {
  shouldForwardProp: (prop) => !['textTop', 'SecondarytextTop'].includes(prop),
})<{
  textTop?: string;
  SecondarytextTop?: string;
}>`
  top: ${({ textTop }) => textTop};
`;
const CircularChart = ({
  value,
  perValue,
  strokeColor,
  width,
  height,
  margin,
  text,
  PercentageSize,
  textSize,
  strokeBg,
  percentageIcon = 'default',
  displayPercentage = 'default',
}: any) => {
  const displayValue = percentageIcon === 'none' ? `${perValue}` : `${value}%`;
  const { t } = useTranslation();
  return (
    <Section
      width={width || '80px'}
      height={height || '80px'}
      margin={margin || '0 auto'}
    >
      <Svg viewBox='0 0 36 36' width={width} height={height}>
        <CircleBg
          strokeBg={strokeBg || 'var(--progress-bar-back-opacity)'}
          d='M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831'
        />
        <Circle
          strokeDasharray={`${value}, 100`}
          stroke={value === 0 ? 'transparent' : strokeColor}
          transform={value < 0 ? 'scale(-1,1)' : ''}
          d='M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831'
        />
      </Svg>
      <CustomTypography className='text' gap={0.75}>
        {displayPercentage !== 'none' && (
          <Typography
            variant='h3'
            className='nameColor'
            fontSize={PercentageSize}
            fontWeight={700}
            textAlign={'center'}
            whiteSpace={'nowrap'}
          >
            {displayValue}
          </Typography>
        )}
        {text && (
          <Typography
            variant='body2'
            // className='text'
            fontSize={textSize}
            color='var(--placeholder-text-color)'
            textAlign='center'
            width='max-content'
          >
            {t(text)}
          </Typography>
        )}
      </CustomTypography>
    </Section>
  );
};

export default CircularChart;
