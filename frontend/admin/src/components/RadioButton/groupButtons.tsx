// Libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Common Components
import RadioButton from '@/components/RadioButton';
import InfoButton from '@/components/InfoButton';

// Utils
import { NULL } from '@common/constants/defaults';

const GroupButtons = ({
  label,
  list,
  checked,
  onClick,
  flexDirection,
  infoButtonContent,
  marginBottom,
  keys,
  conditionalContent,
}: any) => {
  return (
    <Box>
      {label && (
        <Box className='display-inline-flex'>
          <Typography marginBottom={1.125} color='var(--color-common-text)'>
            {label}
          </Typography>
          {infoButtonContent && <InfoButton content={infoButtonContent} />}
        </Box>
      )}
      <Stack
        direction={flexDirection ? 'column' : 'row'}
        flexWrap='wrap'
        alignItems={flexDirection ? 'flex-start' : 'center'}
        gap={flexDirection ? 1.5 : 2}
        marginBottom={marginBottom || 0}
      >
        {_map(list, (items: any, index: number) => (
          <Box key={index} width={flexDirection ? '100%' : 'auto'}>
            <Stack
              direction='row'
              alignItems='center'
              spacing={1.3}
              onClick={() => onClick(items)}
              className='cursor-pointer user-select'
              width='fit-content'
            >
              <RadioButton checked={checked?.value === items?.value} />
              <Typography fontSize={16} color='var(--color-title)'>
                {items?.name}
              </Typography>
              {items?.infoButtonContent && (
                <InfoButton content={items?.infoButtonContent} />
              )}
            </Stack>
            {_includes(keys, items?.name) && checked?.value === items?.value ? (
              <Box marginTop={1.3} marginLeft={4.3}>
                {conditionalContent}
              </Box>
            ) : (
              NULL
            )}
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default GroupButtons;
