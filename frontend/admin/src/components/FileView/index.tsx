// Libraries
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Utils
import { formatFileSize } from '@common/helpers/defaults';

// Icons
import { UploadIcon } from '@/images/icons';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CircleIcon from '@mui/icons-material/Circle';

const CircleIconStyled = styled(CircleIcon)`
  width: 5px;
  height: 5px;
  margin: 0 10px;
  color: var(--color-common-text);
  opacity: 0.8;
`;

const CheckCircleIconStyled = styled(CheckCircleIcon)`
  fill: var(--color-icon-file-check);
`;

const ViewImage: any = styled(Box)`
  width: 100%;
  display: flex;
  justify-content: space-between;
  grid-gap: 10px;

  .icon {
    display: flex;
    align-items: center;

    .name {
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
    }
  }
`;

const FileView = ({ file, removeFile }: any) => {
  return (
    <ViewImage>
      <Box className='icon'>
        <UploadIcon />
        <Box marginLeft={2}>
          <Typography className='name' fontSize={16} fontWeight={400}>
            {file?.name}
          </Typography>
          <Box display='flex' alignItems='center' marginTop={0.5}>
            <Typography
              className='name opacity8'
              fontSize={14}
              fontWeight={400}
            >
              {formatFileSize(file?.size)}
            </Typography>
            <CircleIconStyled />
            <Typography
              className='name opacity8'
              fontSize={14}
              fontWeight={400}
            >
              Complete
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box display='flex' alignItems='center' flexWrap='nowrap' gap={1.5}>
        <IconButton aria-label='delete' onClick={removeFile}>
          <DeleteIcon />
        </IconButton>
        <CheckCircleIconStyled />
      </Box>
    </ViewImage>
  );
};

export default FileView;
