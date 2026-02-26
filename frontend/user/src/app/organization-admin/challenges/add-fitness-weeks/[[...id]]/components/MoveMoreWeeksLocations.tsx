'use client';

import PageContainer from '@/components/Container/pageContainer';
import { addHttpURL, getOrdinalSuffix } from '@common/helpers/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { FormikErrors, useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import Input from '@/components/Input';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _isEmpty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import Typography from '@mui/material/Typography';
import { challengeCheckList } from '@common/mocks/challenges';
import SelectBox from '@/components/SelectBox';
import _find from 'lodash/find';
import { useTranslation } from '@/contexts/LangContext';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import { BackSvg, DeleteSvg } from '@/images/module';
import StyledDropZone from '@/components/DropZone';
import * as Yup from 'yup';
import {
  addUpdateScheduleChallenge,
  createMoveMoreParks,
  deleteMoveMoreParks,
} from '@/redux/actions/oragnizationActions/Challenges';
import useAuth from '@/contexts/useAuth';
import Image from 'next/image';

import styled from '@emotion/styled';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { RootState, useSelector } from '@/redux/store';

type ParkProps = {
  id?: number;
  park_name: string;
  steps: number | null;
  order_by: number | null;
  image: any[];
  info: string;
  website: string;
  map: string;
  corner: any; // Optional property
};

const ViewImage: any = styled(Box)`
  padding: 8px;
  width: 150px;
  height: 150px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  border-radius: 8px;
  border: 1px solid var(--input-border-color);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid var(--input-border-color);
  }
`;

const MoveMoreWeeksLocations = ({ challengeData }: { challengeData: any }) => {
  const { addUpdateQuery, deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const type = _size(id) > 1 ? id[1] : null;
  const router = useRouter();
  const [deleteLoading, setDeleteLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const validationSchema = Yup.object().shape({
    parks: Yup.array().when(['challenge'], (condition: any, schema) =>
      condition[0].move_more_display === 1 ||
      condition[0].move_more_display === 2
        ? schema.of(
            Yup.object().shape({
              park_name: Yup.string().required('Location Name is required'),
              steps: Yup.number().required('Steps is required'),
              order_by: Yup.number().required('Location Order is required'),
              image: Yup.array()
                .min(1, 'Please select at least 1 file')
                .max(10, "Can't upload more than 10 files")
                .required('Image is required'),
              info: Yup.string().url('Invalid URL'),
              website: Yup.string().url('Invalid URL'),
              map: Yup.string().url('Invalid URL'),
            })
          )
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues: {
      challenge: EMPTY_OBJECT,
      weeksteps: EMPTY_ARRAY,
      move_more_show_images: 0,
      move_more_show_info: 0,
      move_more_show_website: 0,
      move_more_show_map: 0,
      lock_steplog_website_click: 0,
      info_button: EMPTY_STRING,
      website_button: EMPTY_STRING,
      map_button: EMPTY_STRING,
      image_button: EMPTY_STRING,
      parks: challengeCheckList.locationMockData,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (challengeData.move_more_display === 0) {
        handleWeekSubmit(values);
      } else if (
        challengeData.move_more_display === 1 ||
        challengeData.move_more_display === 2
      ) {
        handleSubmit(values);
      }
    },
  });

  const handleWeekSubmit = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId,
      org_id: user.org_id,
      challenge_id: challengeData.challenge_id,
      weeksteps: JSON.stringify(values.weeksteps),
      updateType: '1',
      actionOn: type === 'activate' ? 'add' : 'edit',
    };
    const updateRes = await addUpdateScheduleChallenge(
      addUpdateQuery,
      payload,
      editId
    );

    if (updateRes?.success === 1) {
      successToast(updateRes.message);

      if (values?.exit === 1) {
        router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
      } else if (type === 'activate') {
        if (challengeData.group_status === 1) {
          router.push(`${ORG_ROUTE.ADD_GROUP}/${editId}`);
        } else {
          router.push(`${ORG_ROUTE.ADD_TEAM}/${editId}`);
        }
      }

      formik.setFieldValue('exit', 0);
    } else {
      serverErrorToast(updateRes);
    }

    setLoading(false);
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const formDataLoc = new FormData();
    const formDataWeek = new FormData();

    formDataLoc.append('org_id', user.org_id);
    if (editId) {
      formDataLoc.append('schedule_id', JSON.stringify(editId));
      formDataWeek.append('id', JSON.stringify(editId));
    }
    // location data
    const parksArray = _map(values.parks, (park) => {
      let parkData: any = {
        id: park?.id || UNDEFINED,
        park_name: park.park_name,
        steps: park.steps,
        order_by: park.order_by,
        info: park.info,
        website: park.website,
        map: park.map,
      };
      let image: any[] = [];

      _forEach(park.image, (file) => {
        if (typeof file === 'string') {
          image.push(file);
        }
      });

      parkData = {
        ...parkData,
        image: image.join(',') || UNDEFINED,
        corner: !park.corner ? EMPTY_STRING : UNDEFINED,
      };
      return parkData;
    });
    formDataLoc.append('parks', JSON.stringify(parksArray));

    _map(values.parks, (park, index) => {
      if (park.corner?.file) {
        formDataLoc.append(`park[${index}].corner`, park.corner.file);
      }
      _map(park.image, (file) => {
        if (typeof file !== 'string') {
          formDataLoc.append(`park[${index}].image`, file);
        }
      });
    });

    // week data
    formDataWeek.append('org_id', user.org_id);
    formDataWeek.append('challenge_id', challengeData.challenge_id);
    challengeData.move_more_display === 2 &&
      formDataWeek.append('weeksteps', JSON.stringify(values.weeksteps));
    formDataWeek.append('move_more_show_images', values.move_more_show_images);
    formDataWeek.append('move_more_show_info', values.move_more_show_info);
    formDataWeek.append(
      'move_more_show_website',
      values.move_more_show_website
    );
    formDataWeek.append('move_more_show_map', values.move_more_show_map);
    formDataWeek.append(
      'lock_steplog_website_click',
      values.lock_steplog_website_click
    );
    formDataWeek.append('info_button', values.info_button);
    formDataWeek.append('website_button', values.website_button);
    formDataWeek.append('map_button', values.map_button);
    formDataWeek.append('image_button', values.image_button);
    formDataWeek.append('updateType', '1');
    formDataWeek.append('actionOn', type === 'activate' ? 'add' : 'edit');
    const updateRes = await addUpdateScheduleChallenge(
      addUpdateQuery,
      formDataWeek,
      editId
    );

    if (updateRes?.success === 1) {
      successToast(updateRes.message);
      const res = await createMoveMoreParks(addUpdateQuery, formDataLoc);
      if (res?.success === 1) {
        if (values?.exit === 1) {
          router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
        } else if (type === 'activate') {
          if (challengeData.group_status === 1) {
            router.push(`${ORG_ROUTE.ADD_GROUP}/${editId}`);
          } else {
            router.push(`${ORG_ROUTE.ADD_TEAM}/${editId}`);
          }
        }
        formik.setFieldValue('exit', 0);
      } else {
        serverErrorToast(res);
      }
    } else {
      serverErrorToast(updateRes);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (challengeData) {
      setDefaultData(challengeData);
    }
  }, [challengeData]);

  const setDefaultData = async (challengeData: any) => {
    if (
      challengeData.move_more_display === 0 ||
      challengeData.move_more_display === 2
    ) {
      formik.setFieldValue('weeksteps', challengeData.weekstep);
    }
    if (
      challengeData.move_more_display === 1 ||
      challengeData.move_more_display === 2
    ) {
      formik.setFieldValue('challenge', challengeData);
      formik.setFieldValue(
        'move_more_show_images',
        challengeData.move_more_show_images
      );
      formik.setFieldValue(
        'move_more_show_info',
        challengeData.move_more_show_info
      );
      formik.setFieldValue(
        'move_more_show_website',
        challengeData.move_more_show_website
      );
      formik.setFieldValue(
        'move_more_show_map',
        challengeData.move_more_show_map
      );
      formik.setFieldValue(
        'lock_steplog_website_click',
        challengeData.lock_steplog_website_click
      );
      formik.setFieldValue(
        'info_button',
        challengeData.info_button || EMPTY_STRING
      );
      formik.setFieldValue(
        'website_button',
        challengeData.website_button || EMPTY_STRING
      );
      formik.setFieldValue(
        'map_button',
        challengeData.map_button || EMPTY_STRING
      );
      formik.setFieldValue(
        'image_button',
        challengeData.image_button || EMPTY_STRING
      );

      if (!_isEmpty(challengeData.movemore)) {
        const parks = _map(challengeData.movemore, (park) => {
          return {
            ...park,
            image: park.image?.trim()?.split(',') || [],
            corner: {
              file: NULL,
              fileView: park.corner,
            },
          };
        });
        formik.setFieldValue('parks', parks);
      }
    }
  };

  const locationCheckboxField = [
    {
      key: 'move_more_show_images',
      name: 'Hide Images Icon',
      isCheck: formik.values.move_more_show_images,
    },
    {
      key: 'move_more_show_info',
      name: 'Hide Info Icon',
      isCheck: formik.values.move_more_show_info,
    },
    {
      key: 'move_more_show_website',
      name: 'Hide Website Icon',
      isCheck: formik.values.move_more_show_website,
    },
    {
      key: 'move_more_show_map',
      name: 'Hide Map Icon',
      isCheck: formik.values.move_more_show_map,
    },
    {
      key: 'lock_steplog_website_click',
      name: 'Lock Step Log Until Website Icon Click',
      isCheck: formik.values.lock_steplog_website_click,
    },
  ];

  const locationTextFields = [
    {
      key: 'info_button',
      label: 'Info Button Text',
    },
    {
      key: 'website_button',
      label: 'Website Button Text',
    },
    {
      key: 'map_button',
      label: 'Map Button Text',
    },
    {
      key: 'image_button',
      label: 'Image Button Text',
    },
  ];

  const handleAddLocation = () => {
    const newPark = {
      park_name: EMPTY_STRING,
      steps: NULL,
      order_by: NULL,
      image: EMPTY_ARRAY,
      info: EMPTY_STRING,
      website: EMPTY_STRING,
      map: EMPTY_STRING,
    };
    formik.setFieldValue('parks', [...formik.values.parks, newPark]);
  };

  const handleDelete = async (index: number, id: any) => {
    if (id) {
      setDeleteLoading(true);
      const payload = {
        id: id,
        schedule_id: editId,
      };
      const res = await deleteMoveMoreParks(deleteQuery, payload);
      if (res?.success === 1) {
        successToast(res?.message);
      } else {
        serverErrorToast(res);
      }
      setDeleteLoading(false);
    }
    const newValue = _filter(formik.values.parks, (_, i) => i !== index);
    formik.setFieldValue('parks', newValue);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Setting up'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(
              `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                tableFilter.scheduleChallenge || EMPTY_STRING
              }`
            );
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Stack gap={'16px'}>
        {(challengeData.move_more_display === 0 ||
          challengeData.move_more_display === 2) && (
          <Stack gap={'16px'} width={{ lg: '80%' }}>
            <Typography variant='body2' fontWeight={500}>
              {t('Week Details')}
            </Typography>
            {_map(formik.values.weeksteps, (weekstep, index) => {
              return (
                <Grid key={index} container spacing={{ xs: 1, md: 2 }}>
                  <Grid
                    size={{
                      xs: 12,
                      md: 1.5,
                    }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Typography color={'var(--placeholder-text-color)'}>
                      {getOrdinalSuffix(weekstep['week_no'])} {t('Week')}
                    </Typography>
                  </Grid>
                  {index === 0 ? (
                    <Grid size={{ xs: 6, md: 3.5 }}>
                      <Typography color={'var(--placeholder-text-color)'}>
                        {t('(No Goal)')}
                      </Typography>
                    </Grid>
                  ) : (
                    <Fragment>
                      <Grid size={{ xs: 6, md: 3.5 }}>
                        <Input
                          formik={formik}
                          name={`weeksteps[${index}].move_more_goal`}
                          value={weekstep['move_more_goal']}
                          label={`${getOrdinalSuffix(weekstep['week_no'])} ${t(
                            'Week'
                          )}`}
                          type='number'
                          minValue={0}
                          onChange={(value: string) => {
                            formik.setFieldValue(
                              `weeksteps[${index}].move_more_goal`,
                              value ? Number(value) : 0
                            );
                          }}
                        />
                      </Grid>
                      <Grid size={{ xs: 6, md: 3.5 }}>
                        <SelectBox
                          list={challengeCheckList.move_more_goal_type}
                          formik={formik}
                          name={`weeksteps[${index}].move_more_goal_type`}
                          value={_find(challengeCheckList.move_more_goal_type, {
                            id: weekstep['move_more_goal_type'],
                          })}
                          onChange={(value: any) => {
                            formik.setFieldValue(
                              `weeksteps[${index}].move_more_goal_type`,
                              value.id
                            );
                          }}
                          label='Type'
                          optionKey='name'
                          disableClearable
                          mb={'0'}
                        />
                      </Grid>
                      <Grid
                        size={{
                          xs: 12,
                          md: 3.5,
                        }}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <Typography color={'var(--placeholder-text-color)'}>
                          {`${t('Increase from')} ${getOrdinalSuffix(
                            challengeData.tr_goaltype === 1
                              ? weekstep['week_no'] - 1
                              : 1
                          )} ${t('week')}`}
                        </Typography>
                      </Grid>
                    </Fragment>
                  )}
                </Grid>
              );
            })}
          </Stack>
        )}
        {challengeData.move_more_display === 2 && <Divider />}
        {(challengeData.move_more_display === 1 ||
          challengeData.move_more_display === 2) && (
          <Stack gap={'16px'}>
            <Typography variant='body2' fontWeight={500}>
              {t('Location Details')}
            </Typography>
            <CheckBoxGroup
              list={locationCheckboxField}
              onClick={(newList: any) => {
                _map(newList, (item) => {
                  formik.setFieldValue(item.key, item.isCheck);
                });
              }}
              direction='column'
              gap='16px'
            />
            <Grid container columnSpacing={'24px'} rowSpacing={'16px'}>
              {_map(locationTextFields, (field) => {
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                    <Input
                      formik={formik}
                      name={field.key}
                      label={field.label}
                    />
                  </Grid>
                );
              })}
            </Grid>

            <Stack
              direction={'row'}
              alignItems={'center'}
              gap={'24px'}
              flexWrap={'wrap'}
            >
              <Typography fontWeight={500}>{t('Location Details')}</Typography>
              <Button
                type={BUTTON_TYPE.BUTTON}
                minwidth={'fit-content'}
                text={'Add More Location'}
                onClick={handleAddLocation}
              />
            </Stack>
            <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
              {_map(formik.values.parks, (park: ParkProps, index: number) => {
                const parkTouched = formik.touched.parks?.[index];
                const parkError = formik.errors.parks?.[
                  index
                ] as FormikErrors<ParkProps>;

                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                    <Stack
                      sx={{
                        border: '1px solid var(--input-border-color)',
                        padding: '14px',
                        borderRadius: '8px',
                        width: '100%',
                        gap: '16px',
                      }}
                    >
                      <Stack
                        direction={'row'}
                        alignItems={'center'}
                        justifyContent={'space-between'}
                      >
                        <Typography fontWeight={500}>
                          {t('Location')} {index + 1}
                        </Typography>
                        <IconButton
                          onClick={() => handleDelete(index, park?.id)}
                          sx={{
                            width: '32px',
                            height: '32px',
                            marginRight: '-8px',
                          }}
                        >
                          <DeleteSvg fillColor='#F1416C' />
                        </IconButton>
                      </Stack>
                      <Input
                        formik={formik}
                        name={`parks[${index}].park_name`}
                        label={'Location Name'}
                        value={park.park_name}
                        onChange={(value: string) => {
                          formik.setFieldValue(
                            `parks[${index}].park_name`,
                            value
                          );
                        }}
                        fieldTouched={parkTouched?.park_name}
                        fieldError={parkError?.park_name}
                        required
                      />
                      <Input
                        formik={formik}
                        name={`parks[${index}].steps`}
                        value={park.steps}
                        label={`Steps`}
                        type='number'
                        minValue={0}
                        fieldTouched={parkTouched?.steps}
                        fieldError={parkError?.steps}
                        onChange={(value: string) => {
                          formik.setFieldValue(
                            `parks[${index}].steps`,
                            value ? Number(value) : 0
                          );
                        }}
                        required
                      />
                      <Input
                        formik={formik}
                        name={`parks[${index}].order_by`}
                        value={park.order_by}
                        label={`Location Order`}
                        type='number'
                        minValue={0}
                        fieldTouched={parkTouched?.order_by}
                        fieldError={parkError?.order_by}
                        onChange={(value: string) => {
                          formik.setFieldValue(
                            `parks[${index}].order_by`,
                            value ? Number(value) : 0
                          );
                        }}
                        required
                      />
                      <StyledDropZone
                        width={'auto'}
                        label={'Attachments'}
                        helperText={
                          'Max File Size : 10 MB. Type : PNG, JPG, JPEG only.'
                        }
                        uploadedFile={park.image}
                        error={!_isEmpty(parkTouched) && parkError?.image}
                        uploadFile={(file: any) => {
                          if (_size(file) > 0) {
                            formik.setFieldValue(`parks[${index}].image`, [
                              ...park?.image,
                              ...file,
                            ]);
                          }
                        }}
                        required
                        multiple={true}
                        maxFile={10}
                        maxSize={10}
                        accept={{
                          'image/*': ['.png', '.jpg', '.jpeg'],
                        }}
                        fileTypeError={
                          'Please upload .jpg, .jpeg, .png. files with size smaller than 10 MB'
                        }
                        errorToastMsg={
                          'Please try to upload a file smaller than 10 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
                        }
                      />
                      {/* preview uploaded files */}
                      {_size(park.image) > 0 && (
                        <Stack direction={'row'} gap={'8px'} flexWrap={'wrap'}>
                          {_map(park.image, (uploadedFile, fileIndex) => {
                            const fileUrl =
                              typeof uploadedFile !== 'string'
                                ? URL.createObjectURL(uploadedFile)
                                : uploadedFile;
                            return (
                              <ViewImage>
                                {uploadedFile && (
                                  <Image
                                    src={fileUrl || ''}
                                    alt='attachments'
                                    width='150'
                                    height='102'
                                  />
                                )}
                                <IconButton
                                  aria-label='delete'
                                  sx={{
                                    width: '30px',
                                    height: '30px',
                                    padding: '4px',
                                    display: 'flex',
                                    position: 'absolute',
                                    top: '16px',
                                    right: '16px',
                                    backgroundColor: 'rgba(255, 255, 255, 0.5)',

                                    ':hover': {
                                      backgroundColor: 'var(--white-color)',
                                    },
                                  }}
                                  onClick={() => {
                                    const newFiles = _filter(
                                      park.image,
                                      (_, i) => i !== fileIndex
                                    );
                                    formik.setFieldValue(
                                      `parks[${index}].image`,
                                      newFiles
                                    );
                                  }}
                                >
                                  <DeleteSvg fillColor='#F1416C' />
                                </IconButton>
                              </ViewImage>
                            );
                          })}
                        </Stack>
                      )}

                      <Input
                        formik={formik}
                        name={`parks[${index}].info`}
                        label={'Info Url'}
                        value={park.info}
                        fieldTouched={parkTouched?.info}
                        fieldError={parkError?.info}
                        onChange={(value: string) => {
                          formik.setFieldValue(`parks[${index}].info`, value);
                        }}
                        onBlur={() =>
                          formik.setFieldValue(
                            `parks[${index}].info`,
                            addHttpURL(park.info)
                          )
                        }
                      />
                      <Input
                        formik={formik}
                        name={`parks[${index}].website`}
                        label={'Website Url'}
                        fieldTouched={parkTouched?.website}
                        fieldError={parkError?.website}
                        value={park.website}
                        onChange={(value: string) => {
                          formik.setFieldValue(
                            `parks[${index}].website`,
                            value
                          );
                        }}
                        onBlur={() =>
                          formik.setFieldValue(
                            `parks[${index}].website`,
                            addHttpURL(park.website)
                          )
                        }
                      />
                      <Input
                        formik={formik}
                        name={`parks[${index}].map`}
                        label={'Map Url'}
                        fieldTouched={parkTouched?.map}
                        fieldError={parkError?.map}
                        value={park.map}
                        onChange={(value: string) => {
                          formik.setFieldValue(`parks[${index}].map`, value);
                        }}
                        onBlur={() =>
                          formik.setFieldValue(
                            `parks[${index}].map`,
                            addHttpURL(park.map)
                          )
                        }
                      />
                      <StyledDropZone
                        width={'auto'}
                        label={'Corner Icon'}
                        helperText={'Type : PNG only.'}
                        uploadedFile={park.corner}
                        uploadFile={(file: any) =>
                          formik.setFieldValue(`parks[${index}].corner`, file)
                        }
                        maxSize={2}
                        accept={{
                          'image/*': ['.png'],
                        }}
                        fileTypeError={
                          'Please upload .png. files with size smaller than 2 MB.'
                        }
                        errorToastMsg={
                          'Please try to upload a file smaller than 2 MB and in the following file formats.png .The selected file is rejected'
                        }
                      />
                    </Stack>
                  </Grid>
                );
              })}
            </Grid>
          </Stack>
        )}

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          {type === 'activate' && challengeData.team === 1 && (
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading || deleteLoading}
              formik={formik}
              effect='progress'
              onClick={() => {
                formik.setFieldValue('exit', 0);
                formik.handleSubmit();
              }}
              minwidth={'fit-content'}
              padding={'6px 15px'}
              text={'Save And Add Team'}
            />
          )}
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || deleteLoading}
            formik={formik}
            effect='progress'
            onClick={() => {
              formik.setFieldValue('exit', 1);
              formik.handleSubmit();
            }}
            minwidth={'fit-content'}
            text={
              type === 'activate' && challengeData.team === 1
                ? 'Save and Exit'
                : 'Save Settings'
            }
          />

          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(
                `${ORG_ROUTE.SCHEDULE_CHALLENGES}/${
                  tableFilter.scheduleChallenge || EMPTY_STRING
                }`
              );
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default MoveMoreWeeksLocations;
