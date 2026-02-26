//utils
import { BUTTON_VARIANT_TYPE, NULL } from '@common/constants/defaults';
import { organizationCheckList } from '@common/mocks/organizations';
import { addHttpURL } from '@common/helpers/defaults';
import { useTranslation } from '@/contexts/LangContext';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  setCampaignActivityList,
  setInterLinksList,
} from '@/redux/slices/commonSlice';
import useAuth from '@/contexts/useAuth';

// libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import React, { Fragment, useEffect, useState } from 'react';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import _times from 'lodash/times';

// components
import Tabs, { TabItem } from '@/components/Tabs';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import RadioButton from '@/components/RadioButton';
import DatePicker from '@/components/DatePicker';
import CustomUploadModal from './CustomUploadModal';
import CropImageModal from '@/components/CropImageModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import UploadedFileView from '@/components/UploadedFileView';
import SelectStockImageModal from './SelectStockImageModal';
import { useApiQueries } from '@/api';

interface SmallRectanglesProps {
  formik: any;
  activeTab: number;
  setActiveTab: (value: number) => void;
  addNewSmallRectangles: () => void;
  smallRectanglesTab: TabItem[];
  setSmallRectanglesTab: (value: TabItem[]) => void;
  removeSmallRectangles: (index: number, id: string | number) => void;
}

const FourSmallRectangles = ({
  formik,
  activeTab,
  setActiveTab,
  addNewSmallRectangles,
  setSmallRectanglesTab,
  smallRectanglesTab,
  removeSmallRectangles,
}: SmallRectanglesProps) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [selectFromStockModal, setSelectFromStockModal] = useState(false);
  const [stockImageFlag, setStockImageFlag] = useState('smallDesktopImage');
  const [customUploadModal, setCustomUploadModal] = useState(false);
  const [customImageFlag, setCustomImageFlag] = useState('smallMobileImage');
  const [cropImageModal, setCropImageModal] = useState(false);
  const { isLoading, interLinksList, campaignActivityList } = useSelector(
    (state: RootState) => state.commonSlice,
  );

  const [desktopStockImageLoading, setDesktopStockImageLoading] =
    useState(true);
  const [deleteModal, setDeleteModal] = useState(false);

  const [croppableImage, setCroppedImage] = useState(NULL);

  useEffect(() => {
    _isEmpty(campaignActivityList) &&
      dispatch(
        setCampaignActivityList(getListQuery, {
          company_id: user?.org_id,
        }),
      );
  }, [user]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
  };

  const addNewRectangle = () => {
    setSmallRectanglesTab([
      ...smallRectanglesTab,
      { label: `Image ${_size(smallRectanglesTab) + 1}` },
    ]);
    addNewSmallRectangles();
  };

  const removeRectangles = (index: number, id: number) => {
    removeSmallRectangles(index, id);
    setActiveTab(activeTab === 0 ? 0 : activeTab - 1);
    let newList = _filter(smallRectanglesTab, (list, i) => i !== index);

    if (_size(newList) > 4) {
      return setSmallRectanglesTab(
        _map(newList, (image, index) => {
          return { label: `Image ${index + 1}` };
        }),
      );
    } else {
      const newSmallList = [
        ...newList,
        ..._times(4 - _size(newList), () => ({
          label: `Image ${_size(newList) + 1}`,
        })),
      ];
      return setSmallRectanglesTab(
        _map(newSmallList, (image, index) => {
          return { label: `Image ${index + 1}` };
        }),
      );
    }
  };

  // Use for stock image save
  const saveStockImage = (image: any) => {
    formik.setFieldValue(
      `fourSmallRectangles[${activeTab}][${stockImageFlag}]`,
      image,
    );
  };

  // Use for custom image save
  const setNewCustomImage = (file: any) => {
    setCroppedImage(file);
    setCustomUploadModal(!customUploadModal);
    setCropImageModal(!cropImageModal);
  };

  // Use for custom image save crop image
  const saveCustomImage = (file: any) => {
    formik.setFieldValue(
      `fourSmallRectangles[${activeTab}][${customImageFlag}]`,
      file,
    );
  };

  // Use for stock image remove
  const removeSelectedImage = (version: string) => {
    formik.setFieldValue(`fourSmallRectangles[${activeTab}][${version}]`, NULL);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteModal}
        content={'Are you sure that you want to delete this image tab?'}
        toggle={() => setDeleteModal(!deleteModal)}
        deleteRecord={() => {
          setDeleteModal(false);
          removeRectangles(
            activeTab,
            formik?.values?.fourSmallRectangles[activeTab]?.id,
          );
        }}
      />
      <SelectStockImageModal
        openModal={selectFromStockModal}
        toggle={() => setSelectFromStockModal(!selectFromStockModal)}
        saveStockImage={saveStockImage}
        type='small'
      />
      <CustomUploadModal
        openModal={customUploadModal}
        toggle={() => setCustomUploadModal(!customUploadModal)}
        setNewCustomImage={setNewCustomImage}
        type='small'
      />
      <CropImageModal
        openModal={cropImageModal}
        toggle={() => setCropImageModal(!cropImageModal)}
        file={croppableImage}
        setCroppedImage={saveCustomImage}
        customAspect={750 / 306}
      />
      <Grid container rowSpacing={2} columnSpacing={3}>
        <Grid size={{ xs: 12, md: 2.5, lg: 1.6 }}>
          <Button
            text='Add New Image'
            onClick={addNewRectangle}
            minwidth={'160px'}
            padding={'10px 15px'}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 9.5, lg: 10.4 }}>
          <Tabs
            list={smallRectanglesTab}
            activeTab={activeTab}
            error={
              formik?.touched?.fourSmallRectangles &&
              formik?.errors?.fourSmallRectangles
            }
            handleTabChange={handleTabChange}
            Justifycontent='center'
            indicator={true}
            scrollButtons={'auto'}
            fullBorderBottom={'1px solid #959CA9'}
            mb={'0'}
            mt={'0'}
          />
        </Grid>
      </Grid>
      <Stack
        direction={{ xs: 'column-reverse', md: 'row' }}
        gap={{ xs: 2, md: 3 }}
        justifyContent={'space-between'}
      >
        <Grid
          width={{ sm: '380px', md: '1035px' }}
          container
          rowSpacing={2}
          columnSpacing={4}
        >
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Box sx={{ display: 'inline-flex' }} marginBottom={'14px'}>
              <Typography variant='caption' fontWeight={500}>{`${t(
                'Desktop Image',
              )} ${activeTab + 1}`}</Typography>
              <Typography
                variant='body2'
                ml={'2px'}
                color='var(--error-text-color)'
              >
                *
              </Typography>
            </Box>
            <Box display={'flex'} flexWrap={'wrap'} gap={'14px'}>
              <Button
                text='Select From Stock'
                backgroundColor='var(--transparent)'
                textColor='var(--primary-button-background-color)'
                width='fit-content'
                minwidth={157}
                onClick={() => {
                  setStockImageFlag('smallDesktopImage');
                  setSelectFromStockModal(!selectFromStockModal);
                }}
              />
              <Button
                text='Custom Upload'
                backgroundColor='var(--transparent)'
                textColor='var(--primary-button-background-color)'
                width='fit-content'
                minwidth={157}
                onClick={() => {
                  setCustomImageFlag('smallDesktopImage');
                  setCustomUploadModal(!customUploadModal);
                }}
              />
            </Box>
            {formik?.touched?.fourSmallRectangles?.[activeTab]
              ?.smallDesktopImage &&
              formik?.errors?.fourSmallRectangles?.[activeTab]
                ?.smallDesktopImage && (
                <Typography
                  variant='caption'
                  mt={1}
                  color='var(--error-text-color)'
                >
                  {
                    formik?.errors?.fourSmallRectangles[activeTab]
                      ?.smallDesktopImage
                  }
                </Typography>
              )}

            {(formik?.values?.fourSmallRectangles[activeTab]?.smallDesktopImage
              ?.fileView ||
              formik?.values?.fourSmallRectangles[activeTab]?.smallDesktopImage
                ?.uploadedFileView ||
              formik?.values?.fourSmallRectangles[activeTab]?.smallDesktopImage
                ?.image) && (
              <UploadedFileView
                src={
                  formik?.values?.fourSmallRectangles[activeTab]
                    ?.smallDesktopImage?.image ||
                  formik?.values?.fourSmallRectangles[activeTab]
                    ?.smallDesktopImage?.fileView ||
                  formik?.values?.fourSmallRectangles[activeTab]
                    ?.smallDesktopImage?.uploadedFileView
                }
                alt='Desktop Image'
                loading={desktopStockImageLoading}
                setLoading={setDesktopStockImageLoading}
                onClick={() => removeSelectedImage('smallDesktopImage')}
                height={'11rem'}
                marginTop={14}
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Box sx={{ display: 'inline-flex' }} marginBottom={'14px'}>
              <Typography variant='caption' fontWeight={500}>{`${t(
                'Mobile Image',
              )} ${activeTab + 1}`}</Typography>
              <Typography
                variant='body2'
                ml={'2px'}
                color='var(--error-text-color)'
              >
                *
              </Typography>
            </Box>
            <Box display={'flex'} flexWrap={'wrap'} gap={'14px'}>
              <Button
                text='Select From Stock'
                backgroundColor='var(--transparent)'
                textColor='var(--primary-button-background-color)'
                width='fit-content'
                minwidth={157}
                onClick={() => {
                  setStockImageFlag('smallMobileImage');
                  setSelectFromStockModal(!selectFromStockModal);
                }}
              />
              <Button
                text='Custom Upload'
                backgroundColor='var(--transparent)'
                textColor='var(--primary-button-background-color)'
                width='fit-content'
                minwidth={157}
                onClick={() => {
                  setCustomImageFlag('smallMobileImage');
                  setCustomUploadModal(!customUploadModal);
                }}
              />
            </Box>
            {formik?.touched?.fourSmallRectangles?.[activeTab]
              ?.smallMobileImage &&
              formik?.errors?.fourSmallRectangles?.[activeTab]
                ?.smallMobileImage && (
                <Typography
                  variant='caption'
                  mt={1}
                  color='var(--error-text-color)'
                >
                  {
                    formik?.errors?.fourSmallRectangles[activeTab]
                      ?.smallMobileImage
                  }
                </Typography>
              )}
            {(formik?.values?.fourSmallRectangles[activeTab]?.smallMobileImage
              ?.fileView ||
              formik?.values?.fourSmallRectangles[activeTab]?.smallMobileImage
                ?.uploadedFileView ||
              formik?.values?.fourSmallRectangles[activeTab]?.smallMobileImage
                ?.image) && (
              <UploadedFileView
                src={
                  formik?.values?.fourSmallRectangles[activeTab]
                    ?.smallMobileImage?.image ||
                  formik?.values?.fourSmallRectangles[activeTab]
                    ?.smallMobileImage?.fileView ||
                  formik?.values?.fourSmallRectangles[activeTab]
                    ?.smallMobileImage?.uploadedFileView
                }
                alt='Desktop Image'
                loading={desktopStockImageLoading}
                setLoading={setDesktopStockImageLoading}
                onClick={() => removeSelectedImage('smallMobileImage')}
                height={'11rem'}
                marginTop={14}
              />
            )}
          </Grid>
        </Grid>
        {(_size(formik?.values?.fourSmallRectangles) > 4 ||
          formik?.values?.fourSmallRectangles[activeTab]?.smallDesktopImage ||
          formik?.values?.fourSmallRectangles[activeTab]?.smallMobileImage ||
          formik?.values?.fourSmallRectangles[activeTab]?.id) && (
          <Stack alignItems={'end'}>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Delete'
              backgroundColor={'#F1416C'}
              textColor={'#FFFFFF'}
              borderColor={'#F1416C'}
              onClick={() => setDeleteModal(true)}
            />
          </Stack>
        )}
      </Stack>
      {/* link option */}
      <RadioButton
        formik={formik}
        list={organizationCheckList?.dashboard?.linkType}
        label={'Image Link Type'}
        name={`fourSmallRectangles[${activeTab}].iconLinkType`}
        size={'small'}
        value={formik?.values?.fourSmallRectangles[activeTab]?.iconLinkType}
      />
      <Stack direction={{ xs: 'column', sm: 'row' }} gap={'24px'}>
        {formik?.values?.fourSmallRectangles[activeTab]?.iconLinkType == 0 ? (
          <Input
            formik={formik}
            type='text'
            name={`fourSmallRectangles[${activeTab}].externalLink`}
            value={formik?.values?.fourSmallRectangles[activeTab]?.externalLink}
            label='Image Link'
            fieldTouched={
              !_isEmpty(formik?.touched) &&
              formik?.touched?.fourSmallRectangles &&
              formik?.touched?.fourSmallRectangles[activeTab]?.externalLink
            }
            fieldError={
              !_isEmpty(formik?.errors) &&
              formik?.errors?.fourSmallRectangles &&
              formik?.errors?.fourSmallRectangles[activeTab]?.externalLink
            }
            onBlur={() =>
              formik.setFieldValue(
                `fourSmallRectangles[${activeTab}].externalLink`,
                addHttpURL(
                  formik?.values?.fourSmallRectangles[activeTab]?.externalLink,
                ),
              )
            }
            required
          />
        ) : (
          <SelectBox
            list={interLinksList}
            loading={isLoading}
            onDropdownOpen={() => dispatch(setInterLinksList(getListQuery))}
            formik={formik}
            name={`fourSmallRectangles[${activeTab}].internalLink`}
            value={formik?.values?.fourSmallRectangles[activeTab]?.internalLink}
            label='Image Link'
            fieldTouched={
              !_isEmpty(formik?.touched) &&
              formik?.touched?.fourSmallRectangles &&
              formik?.touched?.fourSmallRectangles[activeTab]?.internalLink
            }
            fieldError={
              !_isEmpty(formik?.errors) &&
              formik?.errors?.fourSmallRectangles &&
              formik?.errors?.fourSmallRectangles[activeTab]?.internalLink
            }
            optionKey='linktitle'
            mb={'0'}
            required
          />
        )}
        {!_isEmpty(campaignActivityList) && (
          <SelectBox
            list={campaignActivityList}
            loading={isLoading}
            formik={formik}
            name={`fourSmallRectangles[${activeTab}].square_img_activity`}
            value={
              formik?.values?.fourSmallRectangles[activeTab]
                ?.square_img_activity
            }
            label='Activity Link'
            optionKey='activity_name'
            groupBy='campaign_name'
            mb={'0'}
          />
        )}
      </Stack>
      {/* display Based on  */}
      <RadioButton
        formik={formik}
        list={organizationCheckList?.dashboard?.displayBasedOn}
        label={'Display Based On'}
        name={`fourSmallRectangles[${activeTab}].displayBasedOn`}
        size={'small'}
        value={formik?.values?.fourSmallRectangles[activeTab]?.displayBasedOn}
        onChange={(value: any) => {
          if (value == 0) {
            formik.setFieldValue(
              `fourSmallRectangles[${activeTab}].fromDate`,
              NULL,
            );
            formik.setFieldValue(
              `fourSmallRectangles[${activeTab}].toDate`,
              NULL,
            );
          }
        }}
      />
      {(formik?.values?.fourSmallRectangles[activeTab]?.displayBasedOn == 1 ||
        formik?.values?.fourSmallRectangles[activeTab]?.displayBasedOn ==
          2) && (
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name={`fourSmallRectangles[${activeTab}].fromDate`}
            value={formik?.values?.fourSmallRectangles[activeTab]?.fromDate}
            label='From Date'
            fieldTouched={
              !_isEmpty(formik?.touched) &&
              formik?.touched?.fourSmallRectangles &&
              formik?.touched?.fourSmallRectangles[activeTab]?.fromDate
            }
            fieldError={
              !_isEmpty(formik?.errors) &&
              formik?.errors?.fourSmallRectangles &&
              formik?.errors?.fourSmallRectangles[activeTab]?.fromDate
            }
            maxDate={formik?.values?.fourSmallRectangles[activeTab]?.toDate}
            disablePast
            required
          />
          {formik?.values?.fourSmallRectangles[activeTab]?.displayBasedOn ==
            2 && (
            <DatePicker
              formik={formik}
              name={`fourSmallRectangles[${activeTab}].toDate`}
              value={formik?.values?.fourSmallRectangles[activeTab]?.toDate}
              label='To Date'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.fourSmallRectangles &&
                formik?.touched?.fourSmallRectangles[activeTab]?.toDate
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.fourSmallRectangles &&
                formik?.errors?.fourSmallRectangles[activeTab]?.toDate
              }
              minDate={formik?.values?.fourSmallRectangles[activeTab]?.fromDate}
              disablePast
              required
            />
          )}
        </Stack>
      )}
    </Fragment>
  );
};

export default FourSmallRectangles;
