import IconButtonStyled from '@/components/IconButton';
import { PlayVideoSvg } from '@/images/module';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';
import { Fragment, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useErrorToast } from '@/utils/serverError';
import _map from 'lodash/map';
import DurationInMin from '@/components/VideoDuration';
import FallbackImage from '@/components/FallBackImage';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';

const SavedVideosTab = ({ tab, data }: any) => {
  const router: any = useRouter();
  const [bookmarkedItems, setBookmarkedItems] = useState<any>({});
  const successToast = useErrorToast('success');
  const [ratings, setRatings] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const BookMarkClick = (itemId: any) => {
    setBookmarkedItems((prev: any) => {
      const newBookmarkedItems = { ...prev, [itemId]: !prev[itemId] };
      successToast(
        newBookmarkedItems[itemId] ? 'Bookmarked' : 'Bookmark removed'
      );
      return newBookmarkedItems;
    });
  };

  const handleRatingChange = (itemId: any, newValue: any) => {
    setRatings((prev: any) => ({
      ...prev,
      [itemId]: newValue,
    }));
  };
  return (
    <div>
      <Box sx={{ maxHeight: '700px', overflow: 'auto' }}>
        <Grid
          container
          spacing={2}
          columns={{ xs: 4, sm: 8, md: 12 }}
          marginTop={1}
        >
          {loading ? (
            _map([1, 2], (index) => (
              <Grid size={{ xs: 6, sm: 4, md: 6 }} padding='0px'>
                <VideoSkeleton />
              </Grid>
            ))
          ) : (
            <Fragment>
              {_map(data?.list, (item: any) => {
                return (
                  <Grid size={{ xs: 6, sm: 4, md: 6 }} padding='0px'>
                    <Box
                      sx={{
                        borderRadius: '30px',
                        backgroundColor: 'var(--body-background-color)',
                        padding: '24px',
                        width: '100%',
                        position: 'relative',
                      }}
                    >
                      <Typography variant='body2' fontWeight={500}>
                        {item.name}
                      </Typography>

                      <Typography>
                        <DurationInMin duration sec={item?.duration} />
                      </Typography>
                      <FallbackImage
                        src={item.image_thumb || `/images/zomo-health.png`}
                        alt='Fitness Video'
                        width={307}
                        height={180}
                        sx={{
                          marginTop: '24px',
                          borderRadius: '27px',
                          cursor: 'pointer',
                          minHeight: '180px',
                          maxWidth: '100%',
                          width: 'auto !important',
                        }}
                        onClick={() =>
                          router.push(
                            `../fitness-videos/${item.id}/?&tab=${tab}`
                          )
                        }
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '46%',
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          router.push(
                            `../fitness-videos/${item.id}/?&tab=${tab}`
                          )
                        }
                      >
                        <PlayVideoSvg />
                      </Box>
                      <Box
                        sx={{
                          bottom: '32px',
                          background: 'rgba(56, 56, 56, 0.4)',
                          borderRadius: '0px 0px 27px 27px',
                          height: '51px',
                          position: 'absolute',
                          backdropFilter: 'blur(7.5px)',
                          right: '24px',
                          left: '24px',
                          padding: '13px',
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Box>
                          <Rating
                            name={`rating-${item.id}`}
                            value={item?.rating_avg || 0}
                            onChange={(_event, newValue) => {
                              handleRatingChange(item.id, newValue);
                            }}
                            size='small'
                          />
                        </Box>

                        <IconButtonStyled
                          onClick={() => BookMarkClick(item.id)}
                        >
                          {bookmarkedItems[item.id] ? (
                            <BookmarkIcon
                              sx={{
                                color: 'var(--primary-button-background-color)',
                              }}
                            />
                          ) : (
                            <BookmarkBorderIcon
                              sx={{ color: 'var(--input-background-color)' }}
                            />
                          )}
                        </IconButtonStyled>
                      </Box>
                    </Box>
                  </Grid>
                );
              })}
            </Fragment>
          )}
        </Grid>
      </Box>
    </div>
  );
};

export default SavedVideosTab;
