import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import LinearProgress from '@mui/material/LinearProgress';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

interface ProgressBarProps {
  borderRadius?: string;
  backgroundColor?: any;
  progress: number;
  height?: any;
  showProgress?: boolean;
  centeredProgress?: boolean; // New prop to show progress in the center
  leftText?: any;
  rightText?: string | any;
  bottomRightText?: string | any;
  bottomLeftText?: string | any;
  topText?: string | any;
  bottomText?: string | any;
  pregressRadius?: string | any;
  tlSize?: number | string;
  tlWeight?: number;
  tlMB?: number;
  blSize?: number | string;
  blWeight?: number;
  brSize?: number | string;
  brWeight?: number;
  trSize?: number | string;
  trWeight?: number;
  trColor?: string;
  tlColor?: string;
  blColor?: string;
  brColor?: string;
  sx?: any;
  progressIcon?: any;
  progressImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    unoptimized: boolean;
  };
  valueBuffer?: number | undefined; // Optional prop for value buffer
  variant?: any;
  iconBottomRight?: any;
}

interface StyledLinearProgressProps {
  backgroundColor?: string;
}

const StyledLinearProgress = styled(LinearProgress)<StyledLinearProgressProps>`
  background-color: ${({ backgroundColor }) =>
    backgroundColor
      ? `${backgroundColor}1a`
      : `var(--progress-bar-back-opacity)`};
`;

const ProgressBar = ({
  borderRadius,
  backgroundColor,
  progress,
  height,
  showProgress = false,
  centeredProgress = false, // Default to false
  pregressRadius,
  leftText,
  rightText = '',
  bottomRightText = '',
  bottomLeftText = '',
  topText = '',
  bottomText = '',
  sx,
  tlSize,
  tlWeight,
  tlMB,
  tlColor,
  trSize,
  trWeight,
  trColor,
  blSize,
  blWeight,
  blColor,
  brSize,
  brWeight,
  brColor,
  progressIcon,
  progressImage = {
    src: '',
    alt: '',
    width: 20,
    height: 20,
    unoptimized: true,
  },
  valueBuffer,
  variant,
  iconBottomRight,
}: ProgressBarProps) => {
  const { t } = useTranslation();

  return (
    <Box
      width='100%'
      overflow={progressImage || progressIcon ? '' : 'hidden'}
      position='relative'
    >
      {topText && (
        <Typography
          fontSize={'0.875rem'}
          fontWeight={400}
          mb={0}
          color={'var(--module-card-light-text-color)'}
        >
          {topText}
        </Typography>
      )}
      <Grid
        container
        spacing={{ xs: 1, sm: 2 }}
        marginBottom={progressImage?.src || progressIcon ? 1.75 : 0.75}
      >
        {leftText ? (
          <Grid size={{ xs: rightText ? 6 : 12 }}>
            <Typography
              fontSize={tlSize || '0.875rem'}
              fontWeight={tlWeight || 400}
              mb={tlMB || 0}
              color={tlColor || 'var(--module-card-light-text-color)'}
            >
              {leftText}
            </Typography>
          </Grid>
        ) : null}
        {rightText ? (
          <Grid
            size={{ xs: leftText ? 6 : 12 }}
            display={'flex'}
            justifyContent='flex-end'
            alignItems={'end'}
          >
            <Typography
              fontSize={trSize || '0.875rem'}
              fontWeight={trWeight || 400}
              color={trColor || 'var(--module-card-light-text-color)'}
              textAlign='right'
            >
              {t(rightText) || (showProgress && progress + '%')}
            </Typography>
          </Grid>
        ) : null}
      </Grid>
      <Box position='relative' width='100%'>
        {centeredProgress ? (
          <Typography
            position='absolute'
            top='50%'
            left='50%'
            zIndex={1}
            fontSize='0.875rem'
            fontWeight={500}
            color={
              progress >= 50 ? '#fff' : 'var(--module-card-light-text-color)'
            }
            lineHeight={0}
          >
            {progress}%
          </Typography>
        ) : progressImage?.src ? (
          <Stack
            sx={{
              position: 'absolute',
              top: '50%',
              left: `calc(${progress}% + 10px)`,
              transform: 'translate(-50%, -50%)',
              zIndex: 1,
            }}
          >
            <Image
              src={progressImage?.src}
              alt={progressImage?.alt}
              width={progressImage?.width}
              height={progressImage?.height}
              unoptimized={progressImage?.unoptimized}
            />
          </Stack>
        ) : progressIcon ? (
          <Stack
            sx={{
              position: 'absolute',
              bottom: '0%',
              top: { xs: '-76%', md: '-94%' },
              left:
                progress === 100
                  ? `calc(${progress}% - 40px)`
                  : `calc(${progress}% - 8px)`,
              zIndex: 1,
            }}
          >
            {progressIcon}
          </Stack>
        ) : null}
        <StyledLinearProgress
          variant={variant || 'determinate'}
          value={progress}
          sx={{
            '& .MuiLinearProgress-bar': {
              backgroundColor: backgroundColor || 'var(--progress-bar-color)',
              borderRadius: pregressRadius || '5px',
            },
            '& .MuiLinearProgress-dashed': {
              backgroundImage:
                'radial-gradient(var(--progress-bar-color) 0%, var(--progress-bar-color) 16%, transparent 42%)',
            },
            height: height || '5px',
            borderRadius: pregressRadius || '5px',
            width:
              progressIcon && progress === 100 ? 'calc(100% - 30px)' : '100%',
            ...sx,
          }}
          {...(valueBuffer !== undefined ? { valueBuffer } : {})}
        />
      </Box>

      <Grid
        container
        spacing={{ xs: 1, sm: 2 }}
        marginTop={progressImage?.src || progressIcon ? 1.75 : 0.75}
      >
        {bottomLeftText ? (
          <Grid size={{ xs: bottomRightText ? 6 : 12 }}>
            <Typography
              fontSize={blSize || '0.875rem'}
              fontWeight={blWeight || 400}
              color={blColor || 'var(--module-card-light-text-color)'}
              textAlign='left'
            >
              {t(bottomLeftText)}
            </Typography>
          </Grid>
        ) : null}
        {bottomRightText ? (
          <Grid size={{ xs: bottomLeftText ? 6 : 12 }} textAlign='end'>
            <Typography
              fontSize={brSize || '0.875rem'}
              fontWeight={brWeight || 400}
              color={brColor || 'var(--module-card-light-text-color)'}
              textAlign='right'
            >
              {iconBottomRight} {t(bottomRightText)}
            </Typography>
          </Grid>
        ) : null}
      </Grid>
      {bottomText && (
        <Typography
          fontSize={'0.875rem'}
          fontWeight={400}
          mb={0}
          color={'var(--module-card-light-text-color)'}
        >
          {bottomText}
        </Typography>
      )}
    </Box>
  );
};

export default ProgressBar;
