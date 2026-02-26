'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import IconButtonStyled from '@/components/IconButton';
import ArticleIcon from '@mui/icons-material/Article';
import VideoCameraBackIcon from '@mui/icons-material/VideoCameraBack';
import FolderIcon from '@mui/icons-material/Folder';
import _map from 'lodash/map';
import RenderHTMLText from '@/components/HTMLText';
import TitleWithImages from './component/RenderQuickLink/TitleWithImages';

const StyledBox = styled(Box)`
  padding: 24px;
  border: 1px dashed #e0e0e0;
  border-radius: 12px;
  margin-bottom: 24px;
  word-break: break-word;
  &:hover {
    background-color: var(--body-background-color) !important;
    color: var(--primary-button-background-color) !important;
    border: 1px dashed var(--primary-button-background-color);
    cursor: pointer !important;
  }
`;

const FolderPopup: any = ({ popupData, selectedData, QuickLinkClick }: any) => {
  return (
    <div>
      {_map(popupData?.folders, (videoData: any) => {
        return (
          <StyledBox
            key={videoData?.id}
            onClick={() => {
              QuickLinkClick(videoData?.id);
              videoData?.is_video === 1
                ? selectedData(videoData)
                : window.open(videoData?.link, '_blank');
            }}
          >
            <TitleWithImages
              title={videoData?.title || ''}
              showTooltip={false}
              iconSize={24}
              inlineImageSize={20}
              tooltipBg='var(--body-background-color)'
              isVideo={videoData?.is_video}
              folderId={videoData?.folder_id}
              variant='folderPopup'
            />

            {videoData?.description && (
              <Typography mt={1.75} component={'div'}>
                <RenderHTMLText
                  text={videoData?.description}
                  wordBreak='break-word'
                  sx={{
                    '& span': {
                      backgroundColor: 'transparent !important',
                      color: 'var(--body-text-color) !important ',
                    },
                    '& strong': {
                      backgroundColor: 'transparent !important',
                      color:
                        'var(--primary-button-background-color) !important ',
                    },
                  }}
                />
              </Typography>
            )}
          </StyledBox>
        );
      })}
    </div>
  );
};

export default FolderPopup;
