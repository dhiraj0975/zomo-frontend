import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { checkImageURL } from '@common/helpers/defaults';
import _isEmpty from 'lodash/isEmpty';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import React from 'react';
import styled from '@emotion/styled';
import _find from 'lodash/find';
import { WinnerIcon } from '@/images/icons/input';
import { challengeIcons } from '@common/mocks/challenges';

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 0.875rem;
    white-space: nowrap;
    color: var(--primary-button-background-color);
  }
`;

const UsersDetailsComponet = ({
  image,
  name,
  secondaryText,
  width,
  alignItems,
  ranking,
}: {
  image: string;
  name: any;
  secondaryText?: React.ReactNode;
  width?: string;
  alignItems?: 'center' | 'flex-start' | 'flex-end' | 'stretch' | 'baseline';
  ranking?: number;
}) => {
  const imageUrl = (src: string) => {
    if (src) {
      if (checkImageURL(src)) {
        return src;
      } else {
        return _find(challengeIcons, (item: any) => item.id == src)?.icon || '';
      }
    }
    return '';
  };

  return (
    <Stack
      direction={'row'}
      width={width || '80%'}
      gap={{ xs: 1, md: 1.5 }}
      alignItems={alignItems || 'center'}
      mb={1}
    >
      {ranking ? (
        <CustomBadge
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          badgeContent={ranking === 1 ? <WinnerIcon /> : ranking}
        >
          <FallBackImg
            src={imageUrl(image)}
            fallbackSrc={'/images/logo/company/avatar_0001.png'}
            alt='Member Image'
            height={60}
            width={60}
            fallbackSrcSize={{ width: 60, height: 60 }}
            className='image-border-radius-50'
            sx={{
              width: '100%',
              maxWidth: '3.75rem',
              maxHeight: '3.75rem',
            }}
          />
        </CustomBadge>
      ) : (
        <FallBackImg
          src={imageUrl(image)}
          fallbackSrc={'/images/logo/company/avatar_0001.png'}
          alt='Member Image'
          height={60}
          width={60}
          fallbackSrcSize={{ width: 60, height: 60 }}
          className='image-border-radius-50'
          sx={{
            width: '100%',
            maxWidth: '3.75rem',
            maxHeight: '3.75rem',
          }}
        />
      )}
      <Stack>
        <Typography
          fontWeight={500}
          sx={{
            wordBreak: 'break-word',
          }}
        >
          {name || ''}
        </Typography>
        {secondaryText ? secondaryText : ''}
      </Stack>
    </Stack>
  );
};

export default UsersDetailsComponet;

export const StatBlock = ({ label, value }: { label: string; value: any }) => (
  <Stack direction='row' alignItems='center' mt={0.5} gap={0.3}>
    <Typography
      fontSize='0.875rem'
      fontWeight={500}
      color='var(--module-card-light-text-color)'
      whiteSpace='nowrap'
    >
      {label}
    </Typography>
    <Typography fontSize='1.3rem' fontWeight={500} color='var(--theme-color)'>
      {value}
    </Typography>
  </Stack>
);
