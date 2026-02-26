import React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';

const VideoSkeleton = () => {
  return (
    <Box
      sx={{
        borderRadius: '10px',
      }}
    >
      <div>
        <Skeleton
          variant='rounded'
          width='100%'
          height={193}
          sx={{ borderRadius: '10px' }}
        />
      </div>
    </Box>
  );
};

export default VideoSkeleton;
