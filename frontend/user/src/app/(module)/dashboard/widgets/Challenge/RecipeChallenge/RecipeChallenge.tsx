import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ListItemText from '@mui/material/ListItemText';
import ToolBar from '@/components/ToolBar/ToolBar';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import FallbackImage from '@/components/FallBackImage';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import styled from '@emotion/styled';

const StyledGrid = styled(Grid)({
  display: 'flex',
  alignItems: 'center',
  borderRadius: '12px',
  backgroundColor: 'var(--module-card-back-color)',
});

const RecipeChallenge = ({ data }: any) => {
  const { t } = useTranslation();
  return (
    <CardStyled width='100%'>
      <ToolBar
        id='recipe-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Grid container spacing={{ xs: 1.75, sm: 3 }}>
        {data?.data?.list?.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '235px',
                flexDirection: 'column',
              }}
            >
              <NoDataFoundSvg line1='No Recipe' line2='Found' />
            </Box>
          </Grid>
        ) : (
          _map(_slice(data?.data?.list, 0, 4), (item: any, index) => {
            return (
              <StyledGrid
                size={{ xs: 12, sm: 6 }}
                key={index}
                gap={{
                  xs: 1,
                  sm: 1.75,
                }}
                padding={{
                  xs: 1.75,
                  sm: 3,
                }}
              >
                <FallbackImage
                  bucketImaga={item?.recipe_image}
                  type='14'
                  alt='attachments'
                  width={50}
                  schedule_id={data?.sc?.id}
                  height={50}
                  sx={{
                    borderRadius: '50%',
                    cursor: 'pointer',
                    width: '50px',
                    height: '50px ',
                  }}
                  svgWidth={50}
                  svgHeight={50}
                  unoptimized
                />

                <ListItemText
                  sx={{ margin: '0' }}
                  primary={t(item?.recipe_name)}
                  secondary={item?.created}
                  slotProps={{
                    primary: {
                      variant: 'body2',
                      lineHeight: '1.43',
                      fontWeight: 500,
                      mb: 0.5,
                    },
                    secondary: {
                      variant: 'caption',
                      style: {
                        color: 'var(--icon-default-color)',
                      },
                    },
                  }}
                />
              </StyledGrid>
            );
          })
        )}
      </Grid>
    </CardStyled>
  );
};

export default RecipeChallenge;
