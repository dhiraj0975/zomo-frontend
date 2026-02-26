'use client';

import { useTranslation } from '@/contexts/LangContext';
import Box from '@mui/material/Box';

const Chatbadboard = () => {
  const { t } = useTranslation();
  return (
    <div>
      <Box sx={{ padding: '24px' }}>
        <div className='portlet'>
          <div className='portlet_head'>
            <div className='portelsideborder'></div>
            <div className='portelTitle'>{t('Chats')}</div>
          </div>
          <div className='portlet_body mt-4'>dsadsad</div>
        </div>
      </Box>
    </div>
  );
};

export default Chatbadboard;
