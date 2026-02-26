'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import Typography from '@mui/material/Typography';
import {
  EMPTY_FIELD,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
} from '@common/constants/defaults';
import HTMLTEXT from '@/components/HTMLText';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useServerToast } from '@/utils/serverError';
import Grid from '@mui/material/Grid';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import ViewPrivateFileSection from '@/components/UploadedFileView/viewPrivateFileSection';
import _size from 'lodash/size';
import _find from 'lodash/find';
import { getOneRecipeSubmission } from '@/redux/actions/oragnizationActions/Challenges';
import { recipeTypeList } from '@common/mocks/challenges';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { modulesAccess } from '@/utils/allowRoles';

const ViewRecipeDetails = () => {
  const { getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [recipeDetails, setRecipeDetails] = useState<any>();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { id } = useParams<any>();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;

  const getSingleReviewData = async (id: any, schedule_id: any) => {
    setLoading(true);
    const res = await getOneRecipeSubmission(getOneQuery, {
      id,
      schedule_id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setRecipeDetails(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId && scheduleId) {
      getSingleReviewData(editId, scheduleId);
    }
  }, [editId, scheduleId]);

  return (
    <Fragment>
      <PageContainer
        moduleTitle='Challenge'
        pageTitle='Recipe Details'
        loading={loading}
        plugin='Challenge'
        startIcon={
          <IconButtonStyled
            onClick={() => {
              // router.push(`${ORG_ROUTE.RECIPE_SUBMISSION_LIST}/${scheduleId}`);
              router.back();
            }}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
        <Grid container spacing={'24px'}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('User Name')}
            </Typography>
            <Typography>
              {recipeDetails?.user?.user_name || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Recipe Name')}
            </Typography>
            <Typography>{recipeDetails?.recipe_name || EMPTY_FIELD}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Recipe Type')}
            </Typography>
            <Typography>
              {_find(recipeTypeList, { id: recipeDetails?.recipe_type })
                ?.title || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Recipe Ingredients')}
            </Typography>
            <Typography>
              <HTMLTEXT
                text={recipeDetails?.recipe_ingredients || EMPTY_FIELD}
              />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Recipe Direction')}
            </Typography>
            <Typography>
              <HTMLTEXT text={recipeDetails?.recipe_direction || EMPTY_FIELD} />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('What Makes This Recipe Healthy')}
            </Typography>
            <Typography>
              <HTMLTEXT text={recipeDetails?.recipe_healthy || EMPTY_FIELD} />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Recipe Additional Notes')}
            </Typography>
            <Typography>
              <HTMLTEXT
                text={recipeDetails?.recipe_additional_notes || EMPTY_FIELD}
              />
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Submitted Date')}
            </Typography>
            <Typography>{recipeDetails?.created || EMPTY_FIELD}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Attachment')}
            </Typography>
            <ViewPrivateFileSection
              type={PRIVATE_BUCKET_IMAGE_TYPE.CHALLENGE_RECIPE_IMAGE}
              fileUrl={recipeDetails?.recipe_image}
              schedule_id={recipeDetails?.schedule_id}
            />
          </Grid>
        </Grid>
        <Button
          className='outline-primary'
          text={'Cancel'}
          onClick={() =>
            router.push(`${ORG_ROUTE.RECIPE_SUBMISSION_LIST}/${scheduleId}`)
          }
        />
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ViewRecipeDetails, modulesAccess.challenges);
