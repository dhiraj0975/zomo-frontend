import React, { Fragment, useEffect, useRef, useState } from 'react';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _isempty from 'lodash/isEmpty';
import _size from 'lodash/size';
import Link from 'next/link';
import styled from '@emotion/styled';
import ModalStyled from '@/components/Modal';
import RenderHTMLText from '@/components/HTMLText';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { useApiQueries } from '@/api';
import { downloadFileFromBase64 } from '@common/helpers/document';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import {
  CampaignIcon,
  DocterSvg,
  NurseSvg,
  OptomatristSvg,
  TeethSvg,
  TobaccoSvg,
} from '@common/icons/activity';
import { categoryIconMap } from '@common/mocks/defaults';

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  p {
    /* line-height: 30px; */
    margin: 0;
    font-size: 0.75rem;
  }

  ol {
    padding-left: 1rem;
    font-size: 0.75rem;
  }
  a {
    color: var(--link-color);
  }

  span p {
    display: contents;
    margin: 0 !important;
  }
  span {
    font-size: 0.75rem !important;
  }
`;
export const TabDesign = ({
  activityData,
  setactivitiesOpen,
  dateTitle,
}: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [showAlert, setshowAlert] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');
  const [alertTitle, setAlertTitle] = useState('');
  const [loadingButton, setLoadingButton] = useState<any>(null);
  const htmlTextRefs = useRef<any>([]);
  const [descriptionSize, setDescriptionSize] = useState<boolean[]>([]);

  useEffect(() => {
    if (!_isempty(activityData)) {
      const updatedActivityIndex = _map(activityData, (_, index) => {
        const plainText = htmlTextRefs.current[index]?.innerText?.trim() || '';
        return _size(plainText) <= 70;
      });
      setDescriptionSize(updatedActivityIndex);
    }
  }, [activityData]);

  const loadFormData = async (button: any, buttonId: any) => {
    setLoadingButton(buttonId);
    try {
      const response = await getListQuery(
        '/health-checkup/form-instructions/get-one',
        {
          company_id: user?.org_id,
          form_type: button?.linkParameter?.type,
          pdf: 1,
          user_id: user?.id,
          ...button?.linkParameter,
        }
      );
      if (response?.data?.success === 1) {
        if (response?.data?.data?.file_name && response?.data?.data?.pdf) {
          const fileName = response?.data?.data?.file_name;
          const pdf = response?.data?.data?.pdf;
          downloadFileFromBase64(pdf, fileName);
          successToast('File Downloaded Successfully');
          setLoadingButton(null);
        } else {
          errorToast("File Not Found. Can't Download PDF.");
          setLoadingButton(null);
        }
      } else {
        setLoadingButton(null);
        return serverErrorToast(response?.data?.message);
      }
    } catch (error) {
      setLoadingButton(null);
      return serverErrorToast(error);
    }
  };

  return (
    <Fragment>
      <Stack width='fitContent'>
        {!_isempty(activityData) ? (
          _map(activityData, (data, index) => {
            const isShortDescription = descriptionSize[index];
            const buttonCount = _size(data?.buttonData) || 0;
            const lastIndex = _size(activityData) - 1;
            const categoryId = data?.category_id;
            const Icon = categoryIconMap?.[categoryId] || CampaignIcon;
            const renderIcon = () => {
              switch (data?.formType) {
                case 'Dentist':
                  return <TeethSvg />;
                case 'Physician':
                  return <DocterSvg />;
                case 'Optometrist':
                  return <OptomatristSvg />;
                case 'Tobacco':
                  return <TobaccoSvg />;
                default:
                  return <Icon />;
              }
            };
            return (
              <Stack key={index} direction='row' gap={3}>
                <Box
                  className={index !== lastIndex ? 'dashed' : ''}
                  sx={{
                    display: {
                      xs: 'none',
                      sm: 'none',
                      md: 'none',
                      lg: 'block',
                    },
                  }}
                >
                  <Box
                    sx={{
                      backgroundColor: 'var(--card-background-color)',
                      border: '1px dashed var(--light-svg-color)',
                      borderRadius: '50%',
                      height: '38px',
                      width: '38px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {renderIcon()}
                  </Box>
                </Box>
                <Box pb={3} sx={{ width: '100%' }}>
                  <Stack direction='row' gap={1.75}>
                    <Box
                      sx={{
                        backgroundColor: 'var(--card-background-color)',
                        border: '1px dashed var(--light-svg-color)',
                        borderRadius: '100%',
                        height: '38px',
                        width: '38px',
                        display: {
                          xs: 'flex',
                          sm: 'flex',
                          md: 'flex',
                          lg: 'none',
                        },
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {renderIcon()}
                    </Box>
                    <Box>
                      <Typography fontSize='1.125rem' fontWeight={500}>
                        {data?.name}
                      </Typography>
                      <Typography
                        fontSize='12px'
                        fontWeight={400}
                        color='var(--light-color)'
                        mt={1}
                      >
                        {dateTitle} : {data?.end_date}
                      </Typography>
                    </Box>
                  </Stack>
                  {(data?.description || !_isempty(data?.buttonData)) && (
                    <Grid
                      container
                      marginTop='12px'
                      padding={{
                        xs: '0.875rem',
                        sm: '0.875rem',
                        md: '0.875rem',
                        lg: '14px 16px',
                      }}
                      borderRadius='5px'
                      border='1px dashed var(--light-svg-color)'
                      // columns={{ xs: 4, sm: 8, md: 12 }}
                      justifyContent='flex-end'
                    >
                      {data?.description && (
                        <Grid
                          size={{
                            xs: 12,
                            sm: 12,
                            md: 12,
                            lg: _isempty(data?.buttonData)
                              ? 12
                              : isShortDescription && buttonCount > 1
                              ? 7
                              : 9,
                          }}
                        >
                          <Text
                            ref={(el) => {
                              htmlTextRefs.current[index] = el;
                            }}
                          >
                            <RenderHTMLText text={data?.description} />
                          </Text>
                        </Grid>
                      )}
                      <Grid
                        size={{
                          xs: 12,
                          sm: 12,
                          md: 12,
                          lg: !data?.description
                            ? 12
                            : isShortDescription && buttonCount > 1
                            ? 5
                            : 3,
                        }}
                      >
                        <Grid
                          container
                          spacing={{ xs: 1, sm: 1, md: 1, lg: 2 }}
                          justifyContent={{
                            xs: 'flex-start',
                            sm: 'flex-start',
                            md: 'flex-start',
                            lg: 'flex-end',
                          }}
                          mt={{
                            xs: data?.description ? 1.5 : 0,
                            sm: data?.description ? 1.5 : 0,
                            md: data?.description ? 1.5 : 0,
                            lg: 0,
                          }}
                        >
                          {_map(data?.buttonData, (button, id) => {
                            return (
                              <Grid key={id}>
                                {(button?.message !== '' || !button?.message) &&
                                button?.link === '#' ? (
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={button?.name}
                                    onClick={() => {
                                      if (button?.message !== '') {
                                        setshowAlert(true);
                                        setAlertMsg(button?.message);
                                        setAlertTitle(data?.name);
                                      }
                                    }}
                                    width='fit-content'
                                  />
                                ) : button?.message === '' &&
                                  button?.redirectType === 0 ? (
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    loading={
                                      loadingButton ===
                                      `${data?.id}_${index}_${button?.linkParameter?.type}`
                                        ? true
                                        : false
                                    }
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={button?.name}
                                    width={127}
                                    onClick={() => {
                                      loadFormData(
                                        button,
                                        `${data?.id}_${index}_${button?.linkParameter?.type}`
                                      );
                                    }}
                                  />
                                ) : button?.link !== NULL ? (
                                  <Link href={button?.link}>
                                    <Button
                                      type={BUTTON_TYPE.SUBMIT}
                                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                      text={button?.name}
                                      width='fit-content'
                                      onClick={() => {
                                        setactivitiesOpen(false);
                                      }}
                                    />
                                  </Link>
                                ) : (
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={button?.name}
                                    width='fit-content'
                                  />
                                )}
                              </Grid>
                            );
                          })}
                        </Grid>
                      </Grid>
                    </Grid>
                  )}
                  {data?.diseaseFormsData && (
                    <Grid
                      container
                      marginTop='14px'
                      padding='14px 16px'
                      borderRadius='5px'
                      border='1px dashed var(--light-svg-color)'
                      columns={{ xs: 4, sm: 8, md: 8, lg: 12 }}
                      justifyContent='flex-end'
                    >
                      {_map(data?.diseaseFormsData, (subActivity, i) => {
                        return (
                          <Fragment key={i}>
                            <Grid size={{ xs: 12 }}>
                              <Typography
                                fontSize='1.125rem'
                                fontWeight={500}
                                sx={{ wordBreak: 'break-word' }}
                              >
                                {subActivity?.diseaseFormsTitle}
                              </Typography>
                            </Grid>

                            {_map(
                              subActivity?.diseaseForms,
                              (button, diseaseIndex) => {
                                return (
                                  <Fragment key={diseaseIndex}>
                                    <Grid size={{ xs: 9 }} mt={2}>
                                      <Typography
                                        fontSize='1.125rem'
                                        fontWeight={500}
                                      >
                                        {button?.form_name}
                                      </Typography>

                                      <Text>
                                        <RenderHTMLText
                                          text={button?.message}
                                        />
                                      </Text>
                                    </Grid>
                                    <Grid
                                      size={{ xs: 3 }}
                                      display='flex'
                                      justifyContent='flex-end'
                                      alignItems='center'
                                    >
                                      {(button?.message !== '' ||
                                        !button?.message) &&
                                      button?.link === '#' ? (
                                        <Button
                                          type={BUTTON_TYPE.SUBMIT}
                                          variant={
                                            BUTTON_VARIANT_TYPE.CONTAINED
                                          }
                                          text={button?.buttonname}
                                          onClick={() => {
                                            if (button?.message !== '') {
                                              setshowAlert(true);
                                              setAlertMsg(button?.message);
                                              setAlertTitle(data?.name);
                                            }
                                          }}
                                          width='fit-content'
                                        />
                                      ) : button?.message === '' &&
                                        button?.redirectType === 0 ? (
                                        <Button
                                          type={BUTTON_TYPE.SUBMIT}
                                          loading={
                                            loadingButton ===
                                            `${data?.id}_${index}_${button?.linkParameter?.type}`
                                              ? true
                                              : false
                                          }
                                          variant={
                                            BUTTON_VARIANT_TYPE.CONTAINED
                                          }
                                          text={button?.buttonname}
                                          width={127}
                                          onClick={() => {
                                            loadFormData(
                                              button,
                                              `${data?.id}_${index}_${button?.linkParameter?.type}`
                                            );
                                          }}
                                        />
                                      ) : button?.buttonlink !== NULL ? (
                                        <Link href={button?.buttonlink}>
                                          <Button
                                            type={BUTTON_TYPE.SUBMIT}
                                            variant={
                                              BUTTON_VARIANT_TYPE.CONTAINED
                                            }
                                            text={button?.buttonname}
                                            onClick={() => {
                                              if (button?.message !== '') {
                                                setshowAlert(true);
                                                setAlertMsg(button?.message);
                                                setAlertTitle(data?.name);
                                              }
                                            }}
                                            width='fit-content'
                                            mr={10}
                                          />
                                        </Link>
                                      ) : (
                                        <Button
                                          type={BUTTON_TYPE.SUBMIT}
                                          variant={
                                            BUTTON_VARIANT_TYPE.CONTAINED
                                          }
                                          text={button?.buttonname}
                                          onClick={() => {
                                            if (button?.message !== '') {
                                              setshowAlert(true);
                                              setAlertMsg(button?.message);
                                              setAlertTitle(data?.name);
                                            }
                                          }}
                                          width='fit-content'
                                          mr={10}
                                        />
                                      )}
                                    </Grid>
                                  </Fragment>
                                );
                              }
                            )}
                          </Fragment>
                        );
                      })}
                    </Grid>
                  )}
                </Box>
              </Stack>
            );
          })
        ) : (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 'auto',
              flexDirection: 'column',
            }}
          >
            <NoDataFoundSvg line1='No Data' line2='Found' />
          </Box>
        )}
      </Stack>
      <ModalStyled
        width='600'
        open={showAlert}
        titleName
        onClose={() => setshowAlert(false)}
        title={alertTitle}
        closeButton={true}
      >
        <Stack justifyContent='center' alignItems='center' gap={3}>
          <Typography fontSize='1rem' fontWeight={500} textAlign='center'>
            {alertMsg}
          </Typography>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='OK'
            onClick={() => setshowAlert(false)}
          />
        </Stack>
      </ModalStyled>
    </Fragment>
  );
};

export const WithoutTabDesign = ({ activityData, setactivitiesOpen }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [showAlert, setshowAlert] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');
  const [alertTitle, setAlertTitle] = useState('');
  const [loadingButton, setLoadingButton] = useState<string | null>(null);
  const loadFormData = async (button: any, buttonId: any) => {
    setLoadingButton(buttonId);
    try {
      const response = await getListQuery(
        '/health-checkup/form-instructions/get-one',
        {
          company_id: user?.org_id,
          form_type: button?.linkParameter?.type,
          pdf: 1,
          user_id: user?.id,
          ...button?.linkParameter,
        }
      );
      if (response?.data?.success === 1) {
        if (response?.data?.data?.file_name && response?.data?.data?.pdf) {
          const fileName = response?.data?.data?.file_name;
          const pdf = response?.data?.data?.pdf;
          downloadFileFromBase64(pdf, fileName);
          successToast('File Downloaded Successfully');
          setLoadingButton(null);
        } else {
          setLoadingButton(null);
          errorToast("File Not Found. Can't Download PDF.");
        }
      } else {
        setLoadingButton(null);
        return serverErrorToast(response?.data?.message);
      }
    } catch (error) {
      setLoadingButton(null);
      return serverErrorToast(error);
    }
  };

  return (
    <Fragment>
      <Stack width='fitContent'>
        {!_isempty(activityData?.datas) ? (
          _map(activityData?.datas, (data, index) => (
            <Box key={index} sx={{ width: '100%', paddingBottom: '24px' }}>
              <Typography fontSize='1.125rem' fontWeight={500}>
                {data?.name}
              </Typography>
              {data?.description && (
                <Grid size={{ xs: 12 }}>
                  <Text>
                    <RenderHTMLText text={data?.description} />
                  </Text>
                </Grid>
              )}
              <Grid size={{ xs: 12 }}>
                <Grid container spacing={2}>
                  {_map(data?.buttonData, (button, id) => {
                    return (
                      <Grid key={id}>
                        {(button?.message !== '' || !button?.message) &&
                        button?.link === '#' ? (
                          <Button
                            type={BUTTON_TYPE.SUBMIT}
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text={button?.name}
                            onClick={() => {
                              if (button?.message !== '') {
                                setshowAlert(true);
                                setAlertMsg(button?.message);
                                setAlertTitle(data?.name);
                              }
                            }}
                            width='fit-content'
                          />
                        ) : button?.message === '' &&
                          button?.redirectType === 0 ? (
                          <Button
                            type={BUTTON_TYPE.SUBMIT}
                            loading={
                              loadingButton ===
                              `${data?.id}_${index}_${button?.linkParameter?.type}`
                                ? true
                                : false
                            }
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text={button?.name}
                            width={127}
                            onClick={() => {
                              loadFormData(
                                button,
                                `${data?.id}_${index}_${button?.linkParameter?.type}`
                              );
                            }}
                          />
                        ) : button?.link !== NULL ? (
                          <Link href={button?.link}>
                            <Button
                              type={BUTTON_TYPE.SUBMIT}
                              variant={BUTTON_VARIANT_TYPE.CONTAINED}
                              text={button?.name}
                              width='fit-content'
                              onClick={() => {
                                setactivitiesOpen(false);
                              }}
                            />
                          </Link>
                        ) : (
                          <Button
                            type={BUTTON_TYPE.SUBMIT}
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text={button?.name}
                            width='fit-content'
                          />
                        )}
                      </Grid>
                    );
                  })}
                </Grid>
              </Grid>
              {data?.diseaseFormsData && (
                <Grid>
                  {_map(data?.diseaseFormsData, (subActivity, i) => {
                    return (
                      <Grid key={i}>
                        <Typography fontSize='1.125rem' fontWeight={500}>
                          {subActivity?.diseaseFormsTitle}
                        </Typography>
                        {_map(
                          subActivity?.diseaseForms,
                          (button, diseaseIndex) => {
                            return (
                              <Grid key={diseaseIndex}>
                                <Typography
                                  fontSize='1.125rem'
                                  fontWeight={500}
                                >
                                  {button?.form_name}
                                </Typography>
                                <Text>
                                  <RenderHTMLText text={button?.message} />
                                </Text>
                                {(button?.message !== '' || !button?.message) &&
                                button?.link === '#' ? (
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={button?.buttonname}
                                    onClick={() => {
                                      if (button?.message !== '') {
                                        setshowAlert(true);
                                        setAlertMsg(button?.message);
                                        setAlertTitle(data?.name);
                                      }
                                    }}
                                    width='fit-content'
                                  />
                                ) : button?.message === '' &&
                                  button?.redirectType === 0 ? (
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    loading={
                                      loadingButton ===
                                      `${data?.id}_${index}_${button?.linkParameter?.type}`
                                        ? true
                                        : false
                                    }
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={button?.buttonname}
                                    width={127}
                                    onClick={() => {
                                      loadFormData(
                                        button,
                                        `${data?.id}_${index}_${button?.linkParameter?.type}`
                                      );
                                    }}
                                  />
                                ) : button?.buttonlink !== NULL ? (
                                  <Link href={button?.buttonlink}>
                                    <Button
                                      type={BUTTON_TYPE.SUBMIT}
                                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                      text={button?.buttonname}
                                      width='fit-content'
                                    />
                                  </Link>
                                ) : (
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={button?.buttonname}
                                    width='fit-content'
                                  />
                                )}
                              </Grid>
                            );
                          }
                        )}
                      </Grid>
                    );
                  })}
                </Grid>
              )}
            </Box>
          ))
        ) : (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 'auto',
              flexDirection: 'column',
            }}
          >
            <NoDataFoundSvg line1='No Data' line2='Found' />
          </Box>
        )}
      </Stack>
      <ModalStyled
        width='600'
        open={showAlert}
        titleName
        onClose={() => setshowAlert(false)}
        title={alertTitle}
        closeButton={true}
      >
        <Stack justifyContent='center' alignItems='center' gap={3}>
          <Typography fontSize='1rem' fontWeight={500} textAlign='center'>
            {alertMsg}
          </Typography>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='OK'
            onClick={() => setshowAlert(false)}
          />
        </Stack>
      </ModalStyled>
    </Fragment>
  );
};
