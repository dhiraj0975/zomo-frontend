'use client';
import ButtonStyled from '@/components/Button';
import CardStyled from '@/components/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import ViewPrivateFileSection from '@/components/UploadedFileView/viewPrivateFileSection';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { useSearchParams } from 'next/navigation';
import { recipeTypeList } from '@common/mocks/challenges';
import RenderHTMLText from '@/components/HTMLText';
import { PRIVATE_BUCKET_IMAGE_TYPE } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';

const ViewRecipeDetails = () => {
  const { t } = useTranslation();
  const { getListQuery } = useApiQueries();
  const params: { id: string } = useParams<any>();
  useLangTranslation({
    menu: ['Challenge'],
    sub_menu: {
      Challenge: ['MyChallenges', 'Activity'],
    },
  });
  const [loading, setLoading] = useState<boolean>(true);
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const Challengeid = params.id;
  const [myChallengeList, setMyChallengeList] = useState<any>([]);
  const searchParams = useSearchParams();
  const recipi_id = searchParams.get('recipe_id');
  const router: any = useRouter();

  const MyChallengeList = async (challenge_id: any = Challengeid) => {
    setLoading(true);
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/my-challenge',
        {
          user_id: user?.id,
          org_id: user?.org_id,
          challenge_id: challenge_id,
        }
      );
      if (response?.data?.success === 1) {
        setMyChallengeList(response?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    MyChallengeList(Challengeid);
  }, []);

  const setListData = _find(
    myChallengeList[0]?.data?.list,
    (item: any) => item?.id == recipi_id
  );

  return (
    <CardStyled
      // ModelTitle='View Submitted Form'
      ModelTitle={
        <Grid container spacing={2} justifyContent={'space-between'}>
          <Grid>
            <IconButtonStyled
              onClick={() => {
                router.push(`/my-challenges/${Challengeid}?tab=1`);
              }}
            >
              <BackSvg fillColor='var(--icon-opacity)' />
            </IconButtonStyled>{' '}
            {t(`Recipe Detail`)}
          </Grid>
        </Grid>
      }
    >
      <Grid container spacing={2}>
        <Grid size={{ xs: 6 }}>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Recipe Name')}
            </Typography>
            <Typography>{setListData?.recipe_name || '-'}</Typography>
          </Grid>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Recipe Ingredients')}
            </Typography>
            <RenderHTMLText text={setListData?.recipe_ingredients || '-'} />
          </Grid>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Submitted Date')}
            </Typography>
            {setListData?.created}
          </Grid>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Attachment')}
            </Typography>
            <ViewPrivateFileSection
              type={PRIVATE_BUCKET_IMAGE_TYPE.CHALLENGE_RECIPE_IMAGE}
              fileUrl={setListData?.recipe_image}
              schedule_id={setListData?.schedule_id}
            />
          </Grid>
        </Grid>
        <Grid size={{ xs: 6 }}>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Recipe Type')}
            </Typography>
            <Typography>
              {t(
                _find(
                  recipeTypeList,
                  (type: any) => type?.id === setListData?.recipe_type
                )?.title
              )}
            </Typography>
          </Grid>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Recipe Directions')}
            </Typography>
            <RenderHTMLText text={setListData?.recipe_direction || '-'} />
          </Grid>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('What Makes This Recipe Healthy')}
            </Typography>
            <RenderHTMLText text={setListData?.recipe_healthy || '-'} />
          </Grid>
          <Grid padding='12px'>
            <Typography variant='caption' color='#49494999' mb={'5px'}>
              {t('Recipe Additional Notes')}
            </Typography>
            <RenderHTMLText
              text={setListData?.recipe_additional_notes || '-'}
            />
          </Grid>
        </Grid>
      </Grid>
      <Grid container></Grid>
      <Link href={`/my-challenges/${Challengeid}?tab=1`}>
        <ButtonStyled
          className='outline-primary'
          mt={15}
          text={'Cancel'}
          width='73px'
        />
      </Link>
    </CardStyled>
  );
};

export default ViewRecipeDetails;
