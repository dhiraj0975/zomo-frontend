import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import _map from 'lodash/map';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const mockData = [
  { name: 'App User 1000', points: 15, position: '1st Position' },
  { name: 'Token User C', points: 10, position: '2nd Position' },
  { name: 'Data User D', points: 5, position: '3rd Position' },
];
const CustomList = styled(List)({
  height: '201px',
  paddingBottom: ' 0 !important',
});

const TopLeaders = () => {
  return (
    <CardStyled width='100%' height='auto'>
      <ToolBar currentTitle='Top Leaders' />
      <CustomList className={'overflow-auto'}>
        {_map(mockData, (item, index) => (
          <ListItem
            key={index}
            sx={{
              gap: '14px',
              paddingLeft: '0',
              '&.MuiButtonBase-root:hover': {
                bgcolor: 'transparent',
              },
            }}
          >
            <ListItemAvatar>
              <Avatar
                sx={{ width: '60px', height: '67px' }}
                alt='Profile Picture'
                src={`/images/logo/company/avtar.png`}
              />
            </ListItemAvatar>
            <ListItemText
              primary={item.name}
              secondary={`${item.points} Points`}
              slotProps={{
                secondary: {
                  style: { color: 'var(--light-text-color)' },
                },
              }}
            />

            <Typography color='var(--module-card-light-text-color)'>
              {item.position}
            </Typography>
          </ListItem>
        ))}
      </CustomList>
    </CardStyled>
  );
};

export default TopLeaders;
