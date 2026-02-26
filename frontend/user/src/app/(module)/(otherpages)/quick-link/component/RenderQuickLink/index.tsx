'use client';

import ReceiptIcon from '@mui/icons-material/Receipt';
import VideocamIcon from '@mui/icons-material/Videocam';
import _map from 'lodash/map';
import ViewMore from '@/components/ViewMore';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _slice from 'lodash/slice';
import { FolderSvg } from '@/images/icons/input';
import CustomTooltip from '@/components/Tooltip';
import TitleWithImages from './TitleWithImages';
import Box from '@mui/material/Box';

const StyledGrid = styled(Grid)`
  padding: 1.5rem;
  border: 1px dashed var(--border-color-light);
  border-radius: 12px;
  &:hover {
    background-color: var(--body-background-color) !important;
    color: var(--primary-button-background-color) !important;
    border: 1px dashed var(--primary-button-background-color);
    cursor: pointer !important;
  }
`;

const RenderQuickLink = ({
  quickLinkData,
  handleButtonClick,
  mt,
  dataLimit,
  dashboard,
}: any) => {
  return (
    <Grid
      container
      spacing={{
        lg: 2,
        md: 1,
        sm: 1,
        xs: 1,
      }}
      sx={{
        // maxHeight: dashboard
        //   ? 'auto'
        //   : { lg: '40rem', md: '45rem', sm: '43rem', xs: '43rem' },
        pb: 0.5,
        height: '100%',
      }}
      className='overflow-y'
    >
      {_map(_slice(quickLinkData, 0, dataLimit), (data: any, index: any) => {
        return (
          <StyledGrid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: dashboard ? 4 : 6,
              lg: dashboard ? 4 : 6,
              xl: dashboard ? 4 : 6,
            }}
            onClick={() => {
              handleButtonClick(data);
            }}
          >
            <Box mb={mt || 1}>
              <TitleWithImages
                title={data?.title || ''}
                showTooltip={true}
                iconSize={24}
                inlineImageSize={20}
                tooltipBg='var(--body-background-color)'
                isVideo={data?.is_video}
                folderId={data?.folder_id}
                variant='quickLink'
              />
            </Box>

            {data?.description && (
              <ViewMore
                description={data?.description}
                maxChar={dashboard ? 40 : 340}
                weight={400}
                fontsize={'1rem'}
                sx={{
                  color: 'var(--light-color)',

                  '& strong': {
                    backgroundColor: 'transparent !important',
                    color: 'var(--primary-button-background-color) !important ',
                  },
                }}
              />
            )}
          </StyledGrid>
        );
      })}
    </Grid>
  );
};

export default RenderQuickLink;
