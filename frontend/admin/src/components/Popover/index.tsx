// Libraries
import { useState, Fragment } from 'react';
import Popover from '@mui/material/Popover';
import Box from '@mui/material/Box';

// Utils
import { UNDEFINED, NULL } from '@common/constants/defaults';

const BasicPopover = ({ button, content }: any) => {
  const [anchorEl, setAnchorEl] = useState(NULL);

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : UNDEFINED;

  return (
    <Fragment>
      <Box aria-describedby={id} onClick={handleClick}>
        {button}
      </Box>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box onClick={handleClose}>{content}</Box>
      </Popover>
    </Fragment>
  );
};

export default BasicPopover;
