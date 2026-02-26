// Libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Common Components
import CheckBox from '@/components/CheckBox';
import Label from '@/components/Input/label';

const DynamicGroupButtons = ({
  label,
  list,
  selected,
  onClick,
  required,
  useKeyForSelect,
  marginBottom,
}: any) => {
  const handleChange = (id: number) => {
    if (_includes(selected, id)) {
      onClick(_filter(selected, (item: number) => item !== id));
    } else {
      onClick([...selected, id]);
    }
  };

  return (
    <Box>
      {label && <Label labelName={label} required={required} />}
      <Stack
        direction='column'
        alignItems='flex-start'
        flexWrap='wrap'
        spacing={1.3}
        marginBottom={marginBottom || 0}
      >
        {_map(list, (items: any, index: number) => (
          <Box key={index}>
            <Stack
              direction='row'
              alignItems='center'
              spacing={1.3}
              onClick={() => handleChange(items?.[useKeyForSelect])}
              width='fit-content'
              className='cursor-pointer user-select'
            >
              <CheckBox
                checked={_includes(selected, items?.[useKeyForSelect])}
              />
              <Typography color='var(--color-title)'>{items?.title}</Typography>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default DynamicGroupButtons;
