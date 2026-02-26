// Libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _findIndex from 'lodash/findIndex';
import _includes from 'lodash/includes';

// Common Components
import CheckBox from '@/components/CheckBox';
import InfoButton from '@/components/InfoButton';
import Label from '@/components/Input/label';

// Utils
import { NULL } from '@common/constants/defaults';

const GroupButtons = ({
  label,
  list,
  marginBottom,
  disabled,
  onClick,
  required,
  flexDirection,
  keys,
  conditionalContent,
}: any) => {
  const handleChange = (key: string) => {
    let newList: any[] = [...list];
    let index = _findIndex(newList, (item: any) => item.key === key);
    if (index !== -1) {
      newList[index].isCheck = newList[index].isCheck === 0 ? 1 : 0;
    }
    onClick(newList);
  };
  return (
    <Box>
      {label && <Label labelName={label} required={required} />}
      <Stack
        direction={flexDirection ? 'row' : 'column'}
        flexWrap='wrap'
        alignItems={flexDirection ? 'center' : 'flex-start'}
        gap={flexDirection ? 2 : 0}
        spacing={flexDirection ? 0 : 1.3}
        marginBottom={marginBottom || 0}
      >
        {_map(list, (items: any, index: number) => (
          <Box key={index}>
            <Stack
              direction='row'
              alignItems='center'
              spacing={1.3}
              onClick={() => handleChange(items?.key)}
              width='fit-content'
              className={clsx(
                'cursor-pointer user-select',
                disabled && 'disabled'
              )}
            >
              <CheckBox checked={items?.isCheck} />
              <Typography color='var(--color-title)'>{items?.name}</Typography>
              {items?.infoButtonContent && (
                <InfoButton content={items?.infoButtonContent} />
              )}
            </Stack>
            {_includes(keys, items?.key) && items?.isCheck ? (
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
