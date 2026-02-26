// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _find from 'lodash/find';
import _get from 'lodash/get';
import _size from 'lodash/size';

// Common Components
import HTMLText from '@/components/HTMLText';
import { StatusSectionStyled } from '@/styles/common';
import Button from '@/components/Button';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  PAGINATION_TYPE,
} from '@common/constants/defaults';

const Filters = ({
  quizDetails,
  questionsList,
  paginate,
  activeTab,
  sectionsListSize,
  handleChangeQuestion,
  buttonLoading,
}: any) => {
  return (
    <Box>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: _size(questionsList) > 0 ? 4 : 12,
            lg: _size(questionsList) > 0 ? 4 : 12,
          }}
        >
          <Typography variant='h2'>Preview</Typography>
        </Grid>
        {_size(questionsList) > 0 && (
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Skip'
                backgroundColor='var(--color-text-error)'
                textColor='var(--color-white)'
                borderColor='var(--color-text-error)'
                onClick={() =>
                  handleChangeQuestion(PAGINATION_TYPE.NEXT, 'Skip')
                }
                loading={buttonLoading === 'Skip'}
                width={75}
              />
            </Box>
            {(activeTab !== 0 || paginate?.page !== 1) && (
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Previous'
                  backgroundColor='var(--color-button-background-primary-opacity)'
                  borderColor='var(--color-button-background-primary-opacity)'
                  textColor='var(--color-icon-file-check)'
                  onClick={() => handleChangeQuestion(PAGINATION_TYPE.PREVIOUS)}
                  width={100}
                />
              </Box>
            )}
            {sectionsListSize - 1 !== activeTab &&
            paginate?.page !== paginate?.pages ? (
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Next'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  onClick={() => handleChangeQuestion(PAGINATION_TYPE.NEXT)}
                  width={75}
                />
              </Box>
            ) : (
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Finish'
                  onClick={() =>
                    handleChangeQuestion(PAGINATION_TYPE.NEXT, 'Finish')
                  }
                  loading={buttonLoading === 'Finish'}
                  width={85}
                />
              </Box>
            )}
          </Grid>
        )}
      </Grid>
      <Box marginBottom={3.7}>
        <Stack direction='row' spacing={2} marginBottom={1.5}>
          <Box minWidth={135}>
            <Typography
              fontSize={16}
              color='var(--color-button-background-alt)'
            >
              Quiz :
            </Typography>
          </Box>
          <Box width='100%'>
            <Typography>{quizDetails?.quiz_name}</Typography>
          </Box>
        </Stack>
        <Stack
          direction='row'
          spacing={2}
          marginBottom={paginate?.total > 0 ? 1.5 : 0}
        >
          <Box minWidth={135}>
            <Typography
              fontSize={16}
              color='var(--color-button-background-alt)'
            >
              Quiz Description: 
            </Typography>
          </Box>
          <Box width='100%'>
            <HTMLText text={quizDetails?.quiz_description} />
          </Box>
        </Stack>
        {paginate?.total > 0 && (
          <Stack direction='row' spacing={2}>
            <Box minWidth={135}>
              <Typography
                fontSize={16}
                color='var(--color-button-background-alt)'
              >
                {quizDetails?.question_per_page === 1 ? 'Page:' : 'Questions:'}
              </Typography>
            </Box>
            <Box width='100%'>
              {paginate?.page} of {paginate?.pages}
            </Box>
          </Stack>
        )}
      </Box>
    </Box>
  );
};

export default Filters;
