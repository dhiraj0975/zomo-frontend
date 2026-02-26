// Libraries
import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _slice from 'lodash/slice';

// Common Components
import ReadMoreModal from './readMoreModal';

const ReadMoreText = ({
  modelTitle,
  content,
  fullContent,
  htmlContent,
}: any) => {
  const [readMoreModal, setReadMoreModal] = useState(false);

  return (
    <Box>
      <ReadMoreModal
        openModal={readMoreModal}
        toggle={() => setReadMoreModal(!readMoreModal)}
        title={modelTitle}
        fullContent={fullContent}
        htmlContent={htmlContent}
      />
      <Typography
        fontSize={16}
        fontWeight={400}
        lineHeight={'22px'}
        color='var(--color-label)'
      >
        {_slice(content, 0, 65)}
        ...
        <Typography
          variant='caption'
          className='cursor-pointer'
          color='var(--color-button-background-alt)'
          whiteSpace='nowrap'
          fontWeight={400}
          onClick={() => {
            setReadMoreModal(!readMoreModal);
          }}
        >
          {` Read More>>`}
        </Typography>
      </Typography>
    </Box>
  );
};

export default ReadMoreText;
