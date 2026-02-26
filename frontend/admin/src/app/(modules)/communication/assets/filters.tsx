// Libraries
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';

// Common Components
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { TableFilterStyled } from '@/styles/common';

const Filters = () => {
  const router = useRouter();

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
        <Typography variant='h2'>Assets Management</Typography>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={TableFilterStyled}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Assets'
          onClick={() => router.push('/communication/assets/add')}
          width={110}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
