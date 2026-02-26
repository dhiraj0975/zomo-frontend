'use client';

import { Fragment, useState } from 'react';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CustomTable from '@/components/Table';
import Link from 'next/link';
import Button from '@/components/Button';
import ChipStyled from '@/components/Chip';
import _map from 'lodash/map';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import {
  BUTTON_TYPE,
  DATA_NOT_FOUND,
  EMPTY_OBJECT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import _size from 'lodash/size';
import { useTranslation } from '@/contexts/LangContext';
import _find from 'lodash/find';
import GlobalModel from '@/components/Modal/GlobalModel';
import RenderHTMLText from '../HTMLText';
import ConfirmationModal from '../Modal/ConfirmtionModal';
import _isEmpty from 'lodash/isEmpty';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const SubmittedTable = ({
  data,
  rewardLoading,
  campaignData,
  spouseOrUserReward,
  from,
}: any) => {
  const { t } = useTranslation();
  const [popup, setPopup] = useState(false);
  const [popupData, setPopupData] = useState<any>(EMPTY_OBJECT);
  const [alertPopup, setAlertPopup] = useState(false);
  const [alertmsg, setAlertmsg] = useState(false);

  const handleActivityPopup = (rowData: any) => {
    setPopupData(rowData);
    setPopup(true);
  };
  const handleAlert = (buttonalert: any) => {
    setAlertPopup(true);
    setAlertmsg(buttonalert);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={alertPopup}
        title='Note'
        toggle={() => setAlertPopup(false)}
        description={alertmsg}
        action={() => {
          setAlertPopup(false);
        }}
        buttonName='OK'
        closeBtnName='Cancel'
      />

      <GlobalModel
        openModal={popup}
        title={popupData?.activity_name}
        toggle={() => setPopup(false)}
        closeButton={true}
      >
        {popupData?.activitys && popupData?.activitys !== NULL ? (
          <CustomTable
            col={[
              { title: 'Activities' },
              { title: 'Max Points' },
              { title: 'Earned Points' },
            ]}
            rowCount={data?.length}
            pagination={false}
            totalPages={1}
            totalRecords={data?.length}
          >
            {rewardLoading ? (
              <TableRowsLoader columnNum={8} rowsNum={_size(data) || 5} />
            ) : _size(data) === 0 ? (
              <TableRow>
                <TableCell
                  component='th'
                  scope='row'
                  colSpan={8}
                  align='center'
                >
                  {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
                </TableCell>
              </TableRow>
            ) : (
              _map(popupData?.activitys, (rowData, index) => {
                return (
                  <TableRow key={rowData?.order}>
                    <TableCell width='30%'>
                      <Typography
                        variant='body1'
                        color='var(--primary-button-background-color)'
                        sx={{ cursor: 'pointer' }}
                        onClick={() => {
                          if (
                            (rowData?.activitys &&
                              rowData?.activitys !== NULL) ||
                            (rowData?.path?.[0]?.viewOn === 'popup' &&
                              rowData?.path?.[0]?.viewOn !== '')
                          ) {
                            return handleActivityPopup(rowData);
                          }
                        }}
                      >
                        {from !== 'org' &&
                        ((!rowData?.activitys &&
                          rowData?.path?.[0]?.viewOn === '') ||
                          rowData?.path?.[0]?.viewOn === NULL) ? (
                          <Link href={rowData?.path?.[0]?.path} target='_blank'>
                            {rowData?.activity_name}
                          </Link>
                        ) : (
                          rowData?.activity_name
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell width={'10%'}>{rowData?.maxPoints}</TableCell>
                    <TableCell width={'10%'}>{rowData?.earnPoints}</TableCell>
                  </TableRow>
                );
              })
            )}
          </CustomTable>
        ) : (
          <Fragment>
            <Typography variant='body1' fontWeight={500} mb={1}>
              <RenderHTMLText
                text={popupData?.activity_description}
                wordBreak='break-word'
              />
            </Typography>
            <Grid container>
              {_map(popupData?.path?.[0]?.buttonData, (button: any, index) => {
                return (
                  <Fragment key={index}>
                    <Button
                      type={BUTTON_TYPE.SUBMIT}
                      text={button?.name}
                      width={119}
                      mr={10}
                      href={button?.link}
                      onClick={() => {
                        button?.message && handleAlert(button?.message);
                      }}
                      target={button?.link !== '#' ? '_blank' : ''}
                    />
                  </Fragment>
                );
              })}
            </Grid>
          </Fragment>
        )}
      </GlobalModel>
      <CustomTable
        col={campaignData?.tableTitles}
        rowCount={data?.length}
        pagination={false}
        totalPages={1}
        totalRecords={data?.length}
      >
        {rewardLoading ? (
          <TableRowsLoader columnNum={8} rowsNum={_size(data) || 5} />
        ) : _size(data) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={8} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(data, (rowData, index) => {
            return (
              <Fragment key={index}>
                <TableRow key={rowData?.order}>
                  <TableCell width='30%'>
                    <Typography
                      variant='body1'
                      color='var(--primary-button-background-color)'
                      sx={{ cursor: 'pointer' }}
                      onClick={() => {
                        if (
                          (rowData?.activitys && rowData?.activitys !== NULL) ||
                          (rowData?.path?.[0]?.viewOn === 'popup' &&
                            rowData?.path?.[0]?.viewOn !== '')
                        ) {
                          return handleActivityPopup(rowData);
                        }
                      }}
                    >
                      {from !== 'org' &&
                      ((!rowData?.activitys &&
                        rowData?.path?.[0]?.viewOn === '') ||
                        rowData?.path?.[0]?.viewOn === NULL) ? (
                        <Link href={rowData?.path?.[0]?.path} target='_blank'>
                          {rowData?.activity_name}
                        </Link>
                      ) : (
                        rowData?.activity_name
                      )}
                    </Typography>
                  </TableCell>
                  <TableCell width={'10%'}>{rowData?.startDate}</TableCell>
                  <TableCell width={'10%'}>{rowData?.endDate}</TableCell>
                  <TableCell align='center' width={'10%'}>
                    <ChipStyled label={rowData?.type} height='100%' />
                  </TableCell>
                  <TableCell width={'10%'} align='center'>
                    {rowData?.pointForEach}
                  </TableCell>
                  <TableCell width={'10%'} align='center'>
                    {rowData?.maxPoints}
                  </TableCell>
                  <TableCell width={'10%'} align='center'>
                    <Chip
                      label={rowData?.earnPoints}
                      sx={{
                        color: 'var(--primary-button-background-color)',
                        backgroundColor: 'var(--primary-button-back-opacity)',
                      }}
                    />
                  </TableCell>
                  <TableCell width={'10%'} align='center'>
                    {rowData?.completionDate}
                  </TableCell>
                </TableRow>
                {rowData?.activitys &&
                  campaignData?.rewards[0]?.cat_activity_visibility === 1 &&
                  _map(rowData?.activitys, (activity: any, index: any) => {
                    return (
                      <TableRow key={index}>
                        <TableCell width='30%' style={{ paddingLeft: '40px' }}>
                          <Typography
                            variant='body1'
                            color='var(--primary-button-background-color)'
                            sx={{ cursor: 'pointer' }}
                            onClick={() => {
                              if (
                                rowData?.path?.[0]?.path !== '' ||
                                (!_isEmpty(rowData?.path?.[0]?.buttonData) &&
                                  rowData?.path?.[0]?.viewOn === 'popup')
                              ) {
                                handleActivityPopup(activity);
                              }
                            }}
                          >
                            {from !== 'org' &&
                            (activity?.path?.[0]?.viewOn === '' ||
                              activity?.path?.[0]?.viewOn === null) ? (
                              <Link
                                href={activity?.path?.[0]?.path}
                                target='_blank'
                              >
                                {activity?.activity_name}
                              </Link>
                            ) : (
                              activity?.activity_name
                            )}
                          </Typography>
                        </TableCell>
                        <TableCell width='10%'>{activity?.startDate}</TableCell>
                        <TableCell width='10%'>{activity?.endDate}</TableCell>
                        <TableCell align='center' width='10%'>
                          <ChipStyled
                            label={activity?.type}
                            height='100%'
                            lineheight={'1.5'}
                          />
                        </TableCell>
                        <TableCell width='10%' align='center'>
                          {activity?.pointForEach}
                        </TableCell>
                        <TableCell width='10%' align='center'>
                          {activity?.maxPoints}
                        </TableCell>
                        <TableCell width='10%' align='center'>
                          <Chip
                            label={activity?.earnPoints}
                            sx={{
                              color: '#757575',
                              backgroundColor: '#EBEBEB',
                            }}
                          />
                        </TableCell>
                        <TableCell width='10%' align='center'>
                          {activity?.completionDate}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </Fragment>
            );
          })
        )}
      </CustomTable>

      <Grid container justifyContent='space-between'>
        <Grid
          size={{ xs: 12, sm: 12, md: 12 }}
          sx={{
            backgroundColor:
              from === 'org'
                ? 'var(--card-background-color)'
                : 'var(--theme-opacity-10)',
            padding: '15px 24px',
          }}
        >
          <Grid
            container
            justifyContent='space-between'
            direction={'column'}
            alignItems={'flex-end'}
            spacing={1.5}
          >
            <Grid size={{ md: 6 }} container justifyContent={'flex-end'}>
              <Typography variant='body1' fontWeight={500}>
                {t('Required Items')} :
              </Typography>
              <Typography textAlign='right' component='span'>
                <ChipStyled label={spouseOrUserReward?.requiredItemStatus} />
              </Typography>
            </Grid>
            <Grid size={{ md: 6 }} container justifyContent={'flex-end'}>
              <Typography variant='body1' fontWeight={500}>
                {t('Total Points Earned')} :
              </Typography>
              <Typography
                component='span'
                variant='body1'
                fontWeight={500}
                color='var(--theme-color)'
              >
                {getSingularPluralLabel(
                  spouseOrUserReward?.totalPointEarned,
                  t('Points'),
                  t('Point'),
                  true
                )}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Grid
        container
        marginTop={{ xs: 1.75, md: 3 }}
        spacing={{ xs: 2, md: 2 }}
      >
        {_map(spouseOrUserReward?.rewards, (belowReward, index) => {
          const spoOrUserRewLength = spouseOrUserReward?.rewards?.length;
          const content = _map(Object.keys(belowReward), (key) => {
            return belowReward[key];
          });
          return (
            <Grid
              size={{
                xs: 12,
                sm: index !== 0 ? 6 : 12,
                md: index !== 0 ? 6 : spoOrUserRewLength > 1 ? 6 : 12,
              }}
              sx={{
                backgroundColor:
                  from === 'org'
                    ? 'var(--card-background-color)'
                    : 'var(--theme-opacity-10)',
                padding: '24px',
                borderRadius: '8px',
              }}
              container
              key={index}
            >
              {_map(content, (item, index) => {
                const contentLength = content?.length;

                if (item?.leftText === UNDEFINED) return;
                return (
                  <Grid
                    container
                    justifyContent='space-between'
                    key={index}
                    spacing={1.5}
                    size={{
                      xs: 6,
                      sm: index === 0 ? 6 : 12,
                      md:
                        spoOrUserRewLength === 1 ? (index === 0 ? 12 : 6) : 12,
                    }}
                  >
                    <Typography
                      fontSize={index === 0 ? '1.125rem' : '1rem'}
                      fontWeight={index === 0 ? 500 : 400}
                    >
                      {item?.leftText}
                    </Typography>
                    <Typography
                      variant='body1'
                      fontWeight={500}
                      textAlign={'end'}
                    >
                      {item?.rightText}
                    </Typography>
                  </Grid>
                );
              })}
            </Grid>
          );
        })}
      </Grid>
    </Fragment>
  );
};
export default SubmittedTable;
