'use client';

import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import FallbackImage from '@/components/FallBackImage';
import CustomTooltip from '@/components/Tooltip';

import ArticleIcon from '@mui/icons-material/Article';
import VideoCameraBackIcon from '@mui/icons-material/VideoCameraBack';
import FolderIcon from '@mui/icons-material/Folder';
import VideocamIcon from '@mui/icons-material/Videocam';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { FolderSvg } from '@/images/icons/input';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _get from 'lodash/get';
import _isString from 'lodash/isString';
import _split from 'lodash/split';
import { parseTitleContent } from '@common/helpers/defaults';

interface Props {
  title?: string;
  showTooltip?: boolean;
  iconSize?: number;
  inlineImageSize?: number;
  tooltipBg?: string;
  isVideo?: number;
  folderId?: number;
  variant?: 'folderPopup' | 'quickLink';
}

const TitleWithImages = ({
  title = '',
  showTooltip = false,
  iconSize = 24,
  inlineImageSize = 24,
  tooltipBg = 'var(--body-background-color)',
  isVideo = 0,
  folderId,
  variant,
}: Props) => {
  const parts = parseTitleContent(title);
  const firstImage = parts?.find((p) => p.type === 'image');
  const remainingParts = firstImage
    ? parts?.filter((_, i) => i !== parts?.indexOf(firstImage))
    : parts;

  const TitleContent = (
    <Typography
      variant='body1'
      fontWeight={500}
      component='div'
      sx={{
        alignItems: 'center',
        gap: '4px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        lineHeight: '20px',
        verticalAlign: 'middle',
      }}
    >
      {_map(parts, (part, idx) =>
        part?.type === 'image' ? (
          <FallbackImage
            key={`img-${idx}`}
            bucketImaga={part.src}
            type='15'
            width={inlineImageSize}
            height={inlineImageSize}
            alt='title-inline'
            item_id={part.itemId}
            fallbackSrcSize={{
              width: inlineImageSize,
              height: inlineImageSize,
            }}
            style={{ verticalAlign: 'middle' }}
          />
        ) : (
          <span
            key={`text-${idx}`}
            dangerouslySetInnerHTML={{ __html: part.content }}
            style={{
              verticalAlign: 'middle',
            }}
          />
        )
      )}
    </Typography>
  );

  const renderFirstIcon = () => {
    if (firstImage) {
      return null;
    }

    if (variant === 'folderPopup') {
      if (isVideo === 1) return <VideoCameraBackIcon />;
      if ((folderId ?? 0) > 0) return <FolderIcon />;
      return <ArticleIcon />;
    }

    // quickLink fallback
    if ((folderId ?? 0) > 0) return <FolderSvg />;
    if (isVideo === 1) return <VideocamIcon fontSize='small' />;
    return <ReceiptIcon fontSize='small' />;
  };

  return (
    <Stack direction='row' spacing={0.5}>
      {renderFirstIcon()}
      {showTooltip ? (
        <CustomTooltip
          title={
            <span
              dangerouslySetInnerHTML={{
                __html: title.replace(/<img[^>]*>/gi, ''),
              }}
            />
          }
          bgColor={tooltipBg}
          placement='top'
        >
          {TitleContent}
        </CustomTooltip>
      ) : (
        TitleContent
      )}
    </Stack>
  );
};

export default TitleWithImages;
