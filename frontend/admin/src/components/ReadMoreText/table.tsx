// Libraries
import { useState, Fragment } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _slice from 'lodash/slice';
import _size from 'lodash/size';

// Common Components
import ReadMoreModal from './readMoreModal';

const ReadMoreText = ({ title, content }: any) => {
  const [readMoreModal, setReadMoreModal] = useState(false);

  return (
    <Box>
      <ReadMoreModal
        openModal={readMoreModal}
        toggle={() => setReadMoreModal(!readMoreModal)}
        title={title}
        fullContent={content}
      />
      {_size(content) > 65 ? (
        <Fragment>
          {_slice(content, 0, 65)}...{' '}
          <Typography
            variant='caption'
            className='cursor-pointer'
            color='var(--color-table-body-text)'
            whiteSpace='nowrap'
            fontWeight={600}
            onClick={() => setReadMoreModal(!readMoreModal)}
          >
            Read More
          </Typography>
        </Fragment>
      ) : (
        content
      )}
    </Box>
  );
};

export default ReadMoreText;
