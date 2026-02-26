// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _find from 'lodash/find';
import _get from 'lodash/get';

// Common Components
import {
  BUTTON_VARIANT_TYPE,
  PAGINATION_TYPE,
} from '@common/constants/defaults';
import Button from '@/components/Button';
import Stack from '@mui/material/Stack';
import { useRouter } from 'next/navigation';

const Filters = ({
  paginate,
  activeTab,
  selectionsListSize,
  handleChangeQuestion,
}: // callFinish,
any) => {
  const router = useRouter();

  const handleFinish = async () => {
    await handleChangeQuestion(PAGINATION_TYPE.NEXT, 'Finish');
  };

  return (
    <Box>
      <Grid container alignItems='center' spacing={2} mt={3}>
        <Stack
          direction='row'
          spacing={1.75}
          justifyContent={{ xs: 'center', sm: 'flex-end' }}
          width='100%'
        >
          <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Skip'
              backgroundColor='var(--error-text-color)'
              textColor='var(--white-color)'
              borderColor='var(--error-text-color)'
              onClick={() =>
                handleChangeQuestion(
                  PAGINATION_TYPE.NEXT,
                  selectionsListSize - 1 === activeTab &&
                    paginate?.page === paginate?.pages
                    ? 'Finish'
                    : 'Skip'
                )
              }
              width={75}
            />
          </Box>
          {(activeTab !== 0 || paginate?.page !== 1) && (
            <Box>
              <Button
                // variant={BUTTON_VARIANT_TYPE.CONTAINED}
                className='outline-primary'
                text='Previous'
                backgroundColor='#d9d9d9'
                borderColor='#d9d9d9'
                textColor='var(--white-color)'
                onClick={() => handleChangeQuestion(PAGINATION_TYPE.PREVIOUS)}
                width={100}
              />
            </Box>
          )}
          {selectionsListSize !== activeTab + 1 &&
          paginate?.page !== paginate?.pages ? (
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Next'
                backgroundColor='var(--primary-button-background-color)'
                borderColor='var(--primary-button-background-color)'
                onClick={() => handleChangeQuestion(PAGINATION_TYPE.NEXT)}
                width={75}
              />
            </Box>
          ) : (
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Finish'
                backgroundColor='var(--success-text-color)'
                borderColor='var(--success-text-color)'
                onClick={handleFinish}
                width={85}
              />
            </Box>
          )}
        </Stack>
      </Grid>
    </Box>
  );
};

export default Filters;
