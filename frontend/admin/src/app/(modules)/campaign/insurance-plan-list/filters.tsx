// Libraries
import { useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Common Components
import Button from '@/components/Button';
import { TableFilterStyled } from '@/styles/common';

// Utils
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

const Filters = () => {
  const router = useRouter();

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
        <Typography variant='h2'>Insurance Plan List</Typography>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={TableFilterStyled}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Insurance Plan'
          onClick={() => router.push('/campaign/insurance-plan-list/add')}
          width={174}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
