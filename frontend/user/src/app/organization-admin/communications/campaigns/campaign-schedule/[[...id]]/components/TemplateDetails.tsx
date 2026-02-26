import CardStyled from '@/components/Card';
import StyledDropZone from '@/components/DropZone';
import Input from '@/components/Input';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { FormikProps } from 'formik';
import React, { Fragment, useCallback, useRef, useState } from 'react';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import { DeleteSvg } from '@/images/module';
import IconButtonStyled from '@/components/IconButton';
import Button from '@/components/Button';
import styled from '@emotion/styled';
import TextFormatter from '@/components/TextFormatter';
import InsertTemplateModal from './InsertTemplateModal';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter } from 'next/navigation';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { NULL } from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import SelectBox from '@/components/SelectBox';
import { useApiQueries } from '@/api';
import { sendTextEmail } from '@/redux/actions/oragnizationActions/communication';

interface TemplateProps {
  formik: FormikProps<any>;
  personlizeEmails: string[];
  getDynamicTags: any;
  dynamicDataLoading: boolean;
  subItemLoading: boolean;
  dynamicData: any;
}

const ButtonStyled: any = styled(Button)`
  &&.MuiButtonBase-root {
    &:hover {
      background: var(--primary-button-background-color) !important;
      color: var(--primary-button-text-color) !important;
      border: 1px solid var(--primary-button-background-color) !important;
    }
  }
`;

const TemplateDetails = ({
  formik,
  personlizeEmails,
  getDynamicTags,
  dynamicDataLoading,
  subItemLoading,
  dynamicData,
}: TemplateProps) => {
  const { addUpdateQuery } = useApiQueries();

  const [insertTempModal, setInsertTempModal] = useState(false);
  const router = useRouter();
  const editorRef = React.useRef<any>(null);
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const hash = _size(id) > 1 ? id[1] : null;
  const templateData = useRef<any>(NULL);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [sendEmailLoading, setSendEmailLoading] = useState(false);

  const handleInsertText = (text: string) => {
    const editor = editorRef.current.editor;
    editor.insertContent(`{${text}}`);
  };

  const handleSelectTemplate = (data: any) => {
    templateData.current = data;
    formik.setFieldValue('use_def_tem_id', data.id);
    formik.setFieldValue('template_content', data.template_content);
    formik.setFieldValue('subject', data.subject);
    formik.setFieldValue('template_type', data.temp_type);
    formik.setFieldValue('details_type', data.details_type);
    getDynamicTags({
      id: data.id,
      template_type: data.temp_type,
      org_id: user.org_id,
    });
    setInsertTempModal(false);
  };

  const handleEditTemplate = useCallback(() => {
    if (templateData.current?.id) {
      router.push(
        `${ORG_ROUTE.TEMPLATE_SETUP}/${templateData.current.id}/${editId}/${hash}`
      );
    } else {
      errorToast('Please first select a template');
    }
  }, [templateData, hash, editId]);

  const sendEmail = async () => {
    setSendEmailLoading(true);
    const formData = new FormData();
    if (editId && hash) {
      formData.append('id', JSON.stringify(editId));
      formData.append('hash', hash);
      formData.append('testemail', formik?.values?.testemail);
    }
    const res = await sendTextEmail(addUpdateQuery, formData);
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
    setSendEmailLoading(false);
  };

  const setErrors = (template_type: any) => {
    switch (template_type) {
      case 3:
      case 7:
        return (
          <Alert variant='outlined' severity='error'>
            {t(
              'Sorry! This Challenge type does not found any Challenge, So you cannot use this Challenge default template Without any Challenge.'
            )}
          </Alert>
        );
      case 4:
        return (
          <Alert variant='outlined' severity='error'>
            {t(
              'Sorry! This Campaign type does not found any Campaign in this organization, So you cannot use this Campaign default template Without any Campaign.'
            )}
          </Alert>
        );
      case 5:
        return (
          <Alert variant='outlined' severity='error'>
            {t(
              'Sorry! This Quiz type does not found any Quiz, So you cannot use this Quiz default template Without any Quiz.'
            )}
          </Alert>
        );
      case 6:
        return (
          <Alert variant='outlined' severity='error'>
            {t(
              'Sorry! This Event type does not found any Event, So you cannot use this Event default template Without any Event.'
            )}
          </Alert>
        );
      default:
        return null;
    }
  };

  const selectBoxLabel = (template_type: any, key: string) => {
    switch (template_type) {
      case 3:
      case 7:
        return {
          label: 'Select a Challenge',
          optionKey: 'custom_cname',
        }[key];
      case 4:
        return {
          label: 'Select a Campaign',
          optionKey: 'campaign_name',
        }[key];
      case 5:
        return {
          label: 'Select a Quiz',
          optionKey: 'quiz_name',
        }[key];
      case 6:
        return {
          label: 'Select an Event',
          optionKey: 'event_name',
        }[key];
      default:
        return null;
    }
  };

  return (
    <Fragment>
      {insertTempModal && (
        <InsertTemplateModal
          openModal={insertTempModal}
          toggle={() => setInsertTempModal(false)}
          InsertTemplate={handleSelectTemplate}
        />
      )}
      <Grid container mb={'20px'} spacing={'20px'}>
        <Grid size={{ xs: 12, sm: 12, md: 8 }}>
          <CardStyled mb={0}>
            <Typography variant='body2' fontWeight={500} mb={3}>
              {t('Template details')}
            </Typography>
            <Stack gap={'16px'}>
              <Input formik={formik} name='subject' label='Subject' required />
              <TextFormatter
                formik={formik}
                name={`template_content`}
                value={formik?.values?.template_content}
                placeholder='Result Top Description'
                label='Result Top Description'
                height={'450px'}
                ref={editorRef}
                onSetup={(editor) => {
                  editor.ui.registry.addButton('addTemplateButton', {
                    icon: 'template',
                    tooltip: 'Insert Template',
                    text: 'Insert Template',
                    disabled: true,
                    onAction: () => {
                      setInsertTempModal(true);
                    },
                    // do not remove this comment, it is used for future reference
                    // onSetup: function (buttonApi: any) {
                    //   let editorEventCallback = function (eventApi: any) {
                    //     buttonApi.setDisabled(
                    //       eventApi.element.nodeName.toLowerCase() === 'time'
                    //     );
                    //   };
                    //   editor.on('NodeChange', editorEventCallback);

                    //   return function (buttonApi: any) {
                    //     editor.off('NodeChange', editorEventCallback);
                    //   };
                    // },
                  });
                  editor.ui.registry.addButton('editTemplateButton', {
                    icon: 'edit-block',
                    tooltip: 'Edit Template',
                    disabled: true,
                    text: 'Edit Template',
                    onAction: handleEditTemplate,
                    // do not remove this comment, it is used for future reference
                    // onSetup: function (buttonApi: any) {
                    //   let editorEventCallback = function (eventApi: any) {
                    //     buttonApi.setDisabled(
                    //       eventApi.element.nodeName.toLowerCase() === 'time'
                    //     );
                    //   };
                    //   editor.on('NodeChange', editorEventCallback);

                    //   return function (buttonApi: any) {
                    //     editor.off('NodeChange', editorEventCallback);
                    //   };
                    // },
                  });
                }}
                customToolbar='addTemplateButton editTemplateButton'
              />
              <StyledDropZone
                width={'auto'}
                helperText={'PDF file only (max 3 files allowed)'}
                uploadedFile={formik.values.attachment}
                error={
                  !_isEmpty(formik.touched) &&
                  formik.touched?.attachment &&
                  formik.errors?.attachment
                }
                uploadFile={(file: any) =>
                  formik.setFieldValue('attachment', file)
                }
                multiple={true}
                maxFile={3}
                accept={{
                  'application/pdf': ['.pdf'],
                }}
              />
              {_size(formik.values.attachment) > 0 && (
                <Stack gap={'14px'}>
                  {_map(
                    formik.values.attachment,
                    (attachment: any, index: number) => (
                      <Stack
                        width={'40%'}
                        direction={'row'}
                        alignItems={'center'}
                        gap={'24px'}
                        justifyContent={'space-between'}
                      >
                        <Typography>
                          {attachment?.name || attachment}
                        </Typography>
                        <IconButtonStyled
                          onClick={() => {
                            formik.setFieldValue(
                              'attachment',
                              _filter(
                                formik.values.attachment,
                                (_: any, i: any) => i !== index
                              )
                            );
                          }}
                        >
                          <DeleteSvg />
                        </IconButtonStyled>
                      </Stack>
                    )
                  )}
                </Stack>
              )}
              <Input
                formik={formik}
                name='testemail'
                label='Send Test Email'
                required
                showEndIcon={
                  <Button
                    onClick={sendEmail}
                    text={
                      formik.values.sendtestmailstatus === 1
                        ? 'Send Again'
                        : 'Send'
                    }
                    loading={sendEmailLoading}
                    minwidth={'fit-content'}
                  />
                }
              />
            </Stack>
          </CardStyled>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 4 }}>
          <CardStyled mb={0}>
            <Stack gap={'12px'}>
              <Typography variant='body2' fontWeight={500}>
                {t('Personalize Emails')}
              </Typography>
              <Typography
                variant='body2'
                color={'var(--placeholder-text-color)'}
              >
                {t(
                  'Use the merge tags to personalize your campaigns and avoid spam filters'
                )}
                :
              </Typography>
            </Stack>
            <Stack
              mt={'16px'}
              direction={'row'}
              gap={{ xs: '10px', md: '14px' }}
              flexWrap={'wrap'}
            >
              {_map(personlizeEmails, (item) => (
                <Fragment key={item}>
                  <ButtonStyled
                    className='outline-primary'
                    text={item}
                    width={'auto'}
                    onClick={() => handleInsertText(item)}
                  />
                </Fragment>
              ))}
            </Stack>
            <Stack mt={'16px'} gap={'16px'}>
              {_size(dynamicData?.itemsData) > 0 ? (
                <Fragment>
                  <SelectBox
                    list={dynamicData?.itemsData}
                    loading={dynamicDataLoading}
                    formik={formik}
                    name={`template_item_id`}
                    value={formik?.values?.template_item_id}
                    label={selectBoxLabel(formik.values.template_type, 'label')}
                    onChange={(value: any) => {
                      if (value) {
                        if (formik.values.template_type === 4) {
                          getDynamicTags(
                            {
                              item_id: value.id,
                              template_type: formik.values.template_type,
                            },
                            NULL,
                            'subItem'
                          );
                        }
                      }
                    }}
                    optionKey={selectBoxLabel(
                      formik.values.template_type,
                      'optionKey'
                    )}
                    mb={'0'}
                    required
                  />
                  {formik.values.template_type === 4 &&
                    formik.values.details_type === 0 && (
                      <SelectBox
                        list={dynamicData?.subItemsData || []}
                        loading={subItemLoading}
                        formik={formik}
                        name={`template_item_sub_id`}
                        value={formik?.values?.template_item_sub_id}
                        label={'Select a Reward'}
                        optionKey={'reward_name'}
                        mb={'0'}
                        required
                        multiple
                        filterSelectedOptions
                      />
                    )}
                  <Typography variant='body2' fontWeight={500}>
                    {t('Dynamic Tags')}
                  </Typography>
                  <Stack
                    direction={'row'}
                    gap={{ xs: '10px', md: '14px' }}
                    flexWrap={'wrap'}
                  >
                    {_map(dynamicData?.dynamicTags, (item) => (
                      <Fragment key={item}>
                        <ButtonStyled
                          className='outline-primary'
                          text={item}
                          width={'auto'}
                          onClick={() => handleInsertText(item)}
                        />
                      </Fragment>
                    ))}
                  </Stack>
                </Fragment>
              ) : (
                !dynamicDataLoading && setErrors(formik.values.template_type)
              )}
            </Stack>
          </CardStyled>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default TemplateDetails;
