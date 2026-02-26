import SelectBox from '@/components/SelectBox';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _isEmpty from 'lodash/isEmpty';
import _findIndex from 'lodash/findIndex';
import { Fragment, useState } from 'react';
import BackOutCard from './BackOutCard';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import CardComponent from './CardComponent';
import Grid from '@mui/material/Grid';
import ActionButton from '@/components/Table/actionButton';
import { AssesmentIcon, WringIcon } from '@/images/module';
import { useTranslation } from '@/contexts/LangContext';
import { NULL } from '@common/constants/defaults';
import ButtonStyled from '@/components/Button';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import FallbackImage from '@/components/FallBackImage/FallBackImg';

export const TabPanel = ({
  activeTopTab,
  bingoData,
  formik,
  handleCardClick,
  data,
  displayBackoutCard,
  activeWeek,
  CardWeekRelation,
  HideDayLable,
  bingo_self,
}: any) => {
  const { t } = useTranslation();
  if (activeTopTab === 1) {
    return (
      <Fragment>
        {bingoData?.data?.completedcard.length > 1 && (
          <SelectBox
            name='selectedSquares'
            label='Select Cards'
            list={bingoData?.data?.completedcard.map((card: any) => card)}
            optionKey='name'
            disableClearable
            formik={formik}
            value={
              formik.values.selectedSquares || bingoData.data.completedcard
            }
          />
        )}
        {displayBackoutCard ? (
          <BackOutCard
            cards={
              formik.values.selectedSquares
                ? formik.values.selectedSquares
                : bingoData.data.completedcard[0]
            }
            onClick={handleCardClick}
            data={data}
          />
        ) : (
          <Grid container flexDirection='column' alignContent='center' mt={10}>
            <NoDataFoundSvg
              line1={t('Blackout Cards')}
              line2={t('Not Available')}
            />
          </Grid>
        )}
      </Fragment>
    );
  } else if (activeTopTab === 0) {
    const isArray = (value: unknown): value is any[] => Array.isArray(value);

    return (
      <Fragment>
        {CardWeekRelation ? (
          <CardComponent
            currentCardData={activeWeek?.carddata?.[0]}
            weekStatus={activeWeek?.status}
            data={data}
            onClick={handleCardClick}
            CardWeekRelation={CardWeekRelation}
            HideDayLable={HideDayLable}
            bingo_self={bingo_self}
          />
        ) : (
          'cards' in bingoData.data &&
          isArray(bingoData.data.cards) && (
            <CardComponent
              data={data}
              currentCardData={bingoData.data.cards[0]}
              onClick={handleCardClick}
              CardWeekRelation={CardWeekRelation}
              HideDayLable={HideDayLable}
              bingo_self={bingo_self}
            />
          )
        )}
      </Fragment>
    );
  }

  return (
    <Fragment>
      {CardWeekRelation ? (
        <CardComponent
          data={data}
          weekStatus={activeWeek?.status}
          currentCardData={activeWeek?.carddata}
          onClick={handleCardClick}
          CardWeekRelation={CardWeekRelation}
          HideDayLable={HideDayLable}
          bingo_self={bingo_self}
        />
      ) : (
        <CardComponent
          data={data}
          currentCardData={bingoData.data.completedcard}
          onClick={handleCardClick}
          CardWeekRelation={CardWeekRelation}
          HideDayLable={HideDayLable}
          bingo_self={bingo_self}
        />
      )}
    </Fragment>
  );
};

export const SquareDisplay = ({
  allsquareuser,
  selectedSquareId,
  handleRemoveUser,
}: any) => {
  const { t } = useTranslation();
  const filteredSquares = _filter(
    allsquareuser,
    (square: any) => square?.square_id === selectedSquareId
  );

  return (
    <div>
      <Grid container spacing={2}>
        {!_isEmpty(filteredSquares)
          ? _map(filteredSquares, (square: any, index: any) => (
              <Grid size={{ xs: 3 }} key={index}>
                <Box
                  sx={{
                    borderRadius: '10px',
                    background: 'var(--module-card-back-color)',
                    position: 'relative',
                    padding: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    pointerEvents:
                      square?.verified_status == 1 ? 'none' : 'auto',
                  }}
                >
                  <FallbackImage
                    src={square?.verified_user?.profile_image}
                    alt='Card Image'
                    width={86}
                    height={86}
                    fallbackSrc='/images/logo/company/avatar_0001.png'
                    sx={{
                      width: '100%',
                      maxWidth: '5.375rem',
                      height: 'auto',
                      maxHeight: '5.375rem',
                    }}
                  />

                  <Typography
                    fontSize={'1rem'}
                    fontWeight={400}
                    mt={2}
                    textAlign='center'
                  >
                    {square?.verified_user?.name}
                  </Typography>
                  {square?.verified_status == 0 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '16%',
                        left: '95%',
                        transform: 'translate(-90%, -70%)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: 'black',
                        zIndex: 2,
                      }}
                    >
                      <ActionButton
                        icon={<WringIcon fillColor='#D9214E' />}
                        title={t('Remove User')}
                        onClick={() => {
                          handleRemoveUser(square.id);
                        }}
                        hoverBackgroundColor='transparent'
                        mr='0'
                        placement='bottom'
                        color='#D9214E'
                      />
                    </Box>
                  )}

                  {square?.verified_status == 1 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '16%',
                        left: '95%',
                        transform: 'translate(-90%, -70%)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: 'black',
                        zIndex: 2,
                      }}
                    >
                      <AssesmentIcon fillColor='#fff' fillShirt='#4CAF50' />
                    </Box>
                  )}
                </Box>
              </Grid>
            ))
          : NULL}
      </Grid>
    </div>
  );
};

export const ModelData = ({
  BingoSelf,
  setOpen,
  handleVerification,
  Cardid,
  Squareid,
  Square_status,
  Scheduleid,
  formik,
  data,
  handleRemoveUser,
  bingoData,
}: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const [users, setUsers] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);

  const getUsers = async (inputValue: string) => {
    try {
      if (inputValue.length >= 3) {
        setUserLoading(true);
        const payload: {
          schedule_id: any;
          is_team: any;
          search: string;
          team_id?: any;
        } = {
          schedule_id: data?.sc?.id,
          is_team: data?.sc?.team === 1 ? 'yes' : 'no',
          search: inputValue,
        };

        if (data?.sc?.team === 1) {
          payload.team_id = data?.data?.myTeamDetails?.id;
        }
        const response = await getListQuery(
          '/challenge/schedule-challenge/search-user',
          payload
        );

        if (response?.data?.success === 1) {
          setUserLoading(false);
          setUsers(
            Array.isArray(response?.data?.data) ? response?.data?.data : []
          );
        } else {
          setUsers([]);
        }
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };
  return (
    <Fragment>
      {BingoSelf ? (
        <Fragment>
          <Typography
            fontSize={'1.375rem'}
            fontWeight={500}
            mt={0}
            mb={3}
            textAlign='center'
          >
            {t('I Agree That I Completed This Square.')}
          </Typography>
          <Stack
            direction='row'
            spacing={2}
            justifyContent='center'
            alignItems='center'
          >
            <ButtonStyled
              text='Yes'
              mr={24}
              onClick={() => handleVerification(Cardid, Squareid, Scheduleid)}
            />
            <ButtonStyled text='No' onClick={() => setOpen(false)} />
          </Stack>
        </Fragment>
      ) : (
        <Fragment>
          {Square_status !== 2 && (
            <Typography fontSize={'0.875rem'} fontWeight={500} mt={0} mb={1}>
              {t(
                `Before you get credit for this task, you must be verified by 1 other user. Select the users you would like to invite to verify your completion. Please note that you must have a minimum of 5 users verify the tasks on your bingo card each week.`
              )}
            </Typography>
          )}
          <Grid container spacing={2} columns={{ xs: 6, sm: 6, md: 12 }}>
            <Grid size={{ xs: 12 }}>
              {Square_status !== 2 && (
                <Stack direction={'row'} gap='16px' mb='24px' mt='14px'>
                  <SelectBox
                    list={users || []}
                    loading={userLoading}
                    formik={formik}
                    name='member'
                    label='Select User'
                    inputOnChange={getUsers}
                    onChange={formik.handleSubmit}
                    optionKey='name'
                    mb={'0'}
                    height={56}
                    disableClearable
                    required
                  />
                </Stack>
              )}
              <SquareDisplay
                allsquareuser={bingoData?.data?.allsquareuser}
                selectedSquareId={Squareid}
                handleRemoveUser={handleRemoveUser}
              />
            </Grid>
          </Grid>
        </Fragment>
      )}
    </Fragment>
  );
};
