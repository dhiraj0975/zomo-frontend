import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';

export const ViewFormSkeleton = ({
  showTitle = true,
  showNotes = true,
  showAttachment = true,
  showCompletionDate = true,
  showAmount = true,
  showActivity = true,
  showSubmittedDate = true,
  showApproval = true,
  showStatus = true,
}: any) => {
  const { t } = useTranslation();
  return (
    <Grid container spacing={2}>
      {/* Left Column */}
      <Grid size={{ xs: 6 }}>
        {showTitle && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Title')}
            </Typography>
            <Skeleton variant='text' width='80%' height={28} />
          </Grid>
        )}

        {showCompletionDate && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Completion Date')}
            </Typography>
            <Skeleton variant='text' width='60%' height={24} />
          </Grid>
        )}

        {showAmount && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Amount')} ($)
            </Typography>
            <Skeleton variant='text' width='50%' height={24} />
          </Grid>
        )}

        {showAttachment && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Attachment')}
            </Typography>
            <Skeleton
              variant='rectangular'
              width={250}
              height={100}
              sx={{ borderRadius: '8px', mt: 1 }}
            />
          </Grid>
        )}
      </Grid>

      {/* Right Column */}
      <Grid size={{ xs: 6 }}>
        {showActivity && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Activity')}
            </Typography>
            <Skeleton variant='text' width='70%' height={24} />
          </Grid>
        )}

        {showSubmittedDate && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Submitted Date')}
            </Typography>
            <Skeleton variant='text' width='50%' height={24} />
          </Grid>
        )}

        {showApproval && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Approval')}
            </Typography>
            <Skeleton variant='text' width='40%' height={24} />
          </Grid>
        )}

        {showStatus && (
          <Grid py={1}>
            <Typography
              variant='caption'
              color='var(--module-card-light-text-color)'
            >
              {t('Status')}
            </Typography>
            <Skeleton variant='text' width='40%' height={24} />
          </Grid>
        )}
      </Grid>

      {/* Notes Section */}
      {showNotes && (
        <Grid size={{ xs: 12 }} py={1}>
          <Typography
            variant='caption'
            color='var(--module-card-light-text-color)'
          >
            {t('Notes')}
          </Typography>
          <Skeleton
            variant='rectangular'
            width='100%'
            height={80}
            sx={{ borderRadius: '6px', mt: 1 }}
          />
        </Grid>
      )}
    </Grid>
  );
};
