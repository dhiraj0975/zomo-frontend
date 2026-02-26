import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

const ChatSkeletonLoader = ({ itsRight = false }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 1,
        justifyContent: itsRight ? 'flex-end' : 'flex-start',
      }}
    >
      {!itsRight && (
        <Skeleton
          variant='circular'
          width={35}
          height={35}
          sx={{
            marginRight: '10px',
            marginTop: '25px',
          }}
        />
      )}

      <Box width={'100%'}>
        {!itsRight && (
          <Skeleton variant='text' width={60} height={12} sx={{ mb: 1 }} />
        )}

        <Box
          sx={{
            display: 'flex',
            justifyContent: itsRight ? 'flex-end' : 'flex-start',
          }}
        >
          <Box
            sx={{
              padding: '10px',
              borderRadius: '10px',
              backgroundColor: 'rgba(0,0,0,0.05)',
              minWidth: '150px',
              maxWidth: '60%',
              position: 'relative',
              marginBottom: '10px',
            }}
          >
            <Skeleton variant='text' width='100%' height={20} />
            <Skeleton variant='text' width='40%' height={15} sx={{ mt: 1 }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ChatSkeletonLoader;
