import React from 'react';
import IconButtonStyled from '../IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Grid from '@mui/material/Grid';

const CustomToolBar = ({ label, onNavigate }: any) => {
  return (
    <Grid
      container
      justifyContent='space-between'
      alignItems={'center'}
      marginBottom={1}
    >
      <Grid>
        <IconButtonStyled onClick={() => onNavigate('PREV')}>
          <ChevronLeftIcon />
        </IconButtonStyled>
      </Grid>
      <Grid>
        <span className='rbc-toolbar-label'>{label}</span>
      </Grid>
      <Grid>
        <IconButtonStyled onClick={() => onNavigate('NEXT')}>
          <ChevronRightIcon />
        </IconButtonStyled>
      </Grid>
    </Grid>
  );
};

export default CustomToolBar;
