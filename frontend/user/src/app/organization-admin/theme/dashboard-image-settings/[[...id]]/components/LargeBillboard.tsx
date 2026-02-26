// common component
import Button from '@/components/Button';
import Tabs, { TabItem } from '@/components/Tabs';
import Typography from '@mui/material/Typography';
import RadioButton from '@/components/RadioButton';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import CropImageModal from '@/components/CropImageModal';
import SelectStockImageModal from './SelectStockImageModal';
import CustomUploadModal from './CustomUploadModal';

//utils
import { organizationCheckList } from '@common/mocks/organizations';
import { eligibilityList, visibilityList } from '@common/mocks/defaults';
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { addHttpURL } from '@common/helpers/defaults';

// libraries

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import React, { Fragment, useState } from 'react';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import _find from 'lodash/find';

//icons
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import UploadedFileView from '@/components/UploadedFileView';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setInterLinksList } from '@/redux/slices/commonSlice';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';

interface LargeBillboardProps {
  formik: any;
  activeTab: number;
  setActiveTab: (value: number) => void;
  addNewLargeBillBoard: () => void;
  addNewImagesTab: TabItem[];
  setAddNewImagesTab: (value: TabItem[]) => void;
  removeLargeBillBoard: (index: number, id: string | number) => void;
}

const LargeBillboard = ({
  formik,
  activeTab,
  setActiveTab,
  addNewImagesTab,
  setAddNewImagesTab,
  addNewLargeBillBoard,
  removeLargeBillBoard,
}: LargeBillboardProps) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();

  const serverErrorToast = useServerToast();

  //stock Images Selection
  const [selectFromStockModal, setSelectFromStockModal] = useState(false);
  const [stockImageFlag, setStockImageFlag] = useState('largeDesktopImage');
  const [customUploadModal, setCustomUploadModal] = useState(false);
  const [customImageFlag, setCustomImageFlag] = useState('largeMobileImage');
  const [cropImageModal, setCropImageModal] = useState(false);

  const { isLoading, interLinksList } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const [visibilitySelectLoading, setVisibilitySelectLoading] = useState(false);
  const [healthPlanSelectLoading, setHealthPlanSelectLoading] = useState(false);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [healthPlansList, setHealthPlansList] = useState(EMPTY_ARRAY);

  const [desktopStockImageLoading, setDesktopStockImageLoading] =
    useState(true);
  const [mobileStockImageLoading, setMobileStockImageLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);

  const [croppableImage, setCroppedImage] = useState(NULL);

  const getDepartmentsList = async () => {
    setVisibilitySelectLoading(true);
    try {
      const response: any = await getListQuery('/department/list', {
        company_id: `${user.org_id}`,
      });
      if (response?.data?.success === 1) {
        setDepartmentsList(response?.data?.data);
        return setVisibilitySelectLoading(false);
      }
      setVisibilitySelectLoading(false);
      serverErrorToast(response?.data);
    } catch (error) {
      setVisibilitySelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async () => {
    setVisibilitySelectLoading(true);
    try {
      const response: any = await getListQuery('/location/list', {
        company_id: `${user.org_id}`,
      });
      if (response?.data?.success === 1) {
        setLocationsList(response?.data?.data);
        return setVisibilitySelectLoading(false);
      }
      setVisibilitySelectLoading(false);
      serverErrorToast(response?.data);
    } catch (error) {
      setVisibilitySelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getHealthPlansList = async () => {
    setHealthPlanSelectLoading(true);
    try {
      const response: any = await getListQuery('/user/get-health-plan', {
        org_id: `${user.org_id}`,
      });
      if (response?.data?.success === 1) {
        let healthPlans: any = _map(response?.data?.data, (list) => {
          return { id: list, name: list };
        });
        setHealthPlansList(healthPlans);
        return setHealthPlanSelectLoading(false);
      }
      setHealthPlanSelectLoading(false);
      serverErrorToast(response?.data);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const addNewImage = () => {
    setAddNewImagesTab([
      ...addNewImagesTab,
      { label: `Image ${_size(addNewImagesTab) + 1}` },
    ]);
    addNewLargeBillBoard();
  };

  const handleTabChange = (index: number) => {
    setActiveTab(index);
  };

  const saveStockImage = (image: any) => {
    formik.setFieldValue(
      `largeBillboard[${activeTab}][${stockImageFlag}]`,
      image
    );
  };

  const setNewCustomImage = (file: any) => {
    setCroppedImage(file);
    setCustomUploadModal(!customUploadModal);
    setCropImageModal(!cropImageModal);
  };

  const saveCustomImage = (file: any) => {
    formik.setFieldValue(
      `largeBillboard[${activeTab}][${customImageFlag}]`,
      file
    );
  };

  const removeImage = (index: number, id: number) => {
    removeLargeBillBoard(index, id);
    setActiveTab(activeTab === 0 ? 0 : activeTab - 1);
    let newList = _filter(addNewImagesTab, (list, i) => i !== index);
    if (!_isEmpty(newList)) {
      return setAddNewImagesTab(
        _map(newList, (image, index) => {
          return { label: `Image ${index + 1}` };
        })
      );
    } else {
      return setAddNewImagesTab([{ label: `Image 1` }]);
    }
  };

  // Use for stock image remove
  const removeSelectedImage = (version: string) => {
    formik.setFieldValue(`largeBillboard[${activeTab}][${version}]`, NULL);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteModal}
        content={'Are you sure that you want to delete this image tab?'}
        toggle={() => setDeleteModal(!deleteModal)}
        deleteRecord={() => {
          setDeleteModal(false);
          removeImage(activeTab, formik?.values?.largeBillboard[activeTab]?.id);
        }}
      />
      <SelectStockImageModal
        openModal={selectFromStockModal}
        toggle={() => setSelectFromStockModal(!selectFromStockModal)}
        saveStockImage={saveStockImage}
        type={stockImageFlag}
      />
      <CustomUploadModal
        openModal={customUploadModal}
        toggle={() => setCustomUploadModal(!customUploadModal)}
        setNewCustomImage={setNewCustomImage}
        type={customImageFlag}
      />
      <CropImageModal
        openModal={cropImageModal}
        toggle={() => {
          setCropImageModal(!cropImageModal);
        }}
        file={croppableImage}
        setCroppedImage={saveCustomImage}
        customAspect={customImageFlag === 'largeMobileImage' ? 750 / 530 : NULL}
      />
      {/* Add Image Tab */}
      <Grid container rowSpacing={2} columnSpacing={3}>
        <Grid size={{ xs: 12, md: 2.5, lg: 1.6 }}>
          <Button
            text='Add New Image'
            onClick={addNewImage}
            minwidth={'160px'}
            padding={'10px 15px'}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 9.5, lg: 10.4 }}>
          <Tabs
            list={addNewImagesTab}
            activeTab={activeTab}
            error={
              formik?.touched?.largeBillboard && formik?.errors?.largeBillboard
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

      {/* Image Upload */}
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
                'Desktop Image'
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
                  setStockImageFlag('largeDesktopImage');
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
                  setCustomImageFlag('largeDesktopImage');
                  setCustomUploadModal(!customUploadModal);
                }}
              />
            </Box>
            {formik?.touched?.largeBillboard?.[activeTab]?.largeDesktopImage &&
              formik?.errors?.largeBillboard?.[activeTab]
                ?.largeDesktopImage && (
                <Typography
                  variant='caption'
                  mt={1}
                  color='var(--error-text-color)'
                >
                  {formik?.errors?.largeBillboard[activeTab]?.largeDesktopImage}
                </Typography>
              )}
            {(formik?.values?.largeBillboard[activeTab]?.largeDesktopImage
              ?.fileView ||
              formik?.values?.largeBillboard[activeTab]?.largeDesktopImage
                ?.image ||
              formik?.values?.largeBillboard[activeTab]?.largeDesktopImage
                ?.uploadedFileView) && (
              <UploadedFileView
                src={
                  formik?.values?.largeBillboard[activeTab]?.largeDesktopImage
                    ?.image ||
                  formik?.values?.largeBillboard[activeTab]?.largeDesktopImage
                    ?.fileView ||
                  formik?.values?.largeBillboard[activeTab]?.largeDesktopImage
                    ?.uploadedFileView
                }
                alt='Desktop Image'
                loading={desktopStockImageLoading}
                setLoading={setDesktopStockImageLoading}
                onClick={() => removeSelectedImage('largeDesktopImage')}
                height={'11rem'}
                marginTop={14}
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
            <Box sx={{ display: 'inline-flex' }} marginBottom={'14px'}>
              <Typography variant='caption' fontWeight={500}>{`${t(
                'Mobile Image'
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
                  setStockImageFlag('largeMobileImage');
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
                  setCustomImageFlag('largeMobileImage');
                  setCustomUploadModal(!customUploadModal);
                }}
              />
            </Box>
            {formik?.touched?.largeBillboard?.[activeTab]?.largeMobileImage &&
              formik?.errors?.largeBillboard?.[activeTab]?.largeMobileImage && (
                <Typography
                  variant='caption'
                  mt={1}
                  color='var(--error-text-color)'
                >
                  {formik?.errors?.largeBillboard[activeTab]?.largeMobileImage}
                </Typography>
              )}
            {(formik?.values?.largeBillboard[activeTab]?.largeMobileImage
              ?.fileView ||
              formik?.values?.largeBillboard[activeTab]?.largeMobileImage
                ?.image ||
              formik?.values?.largeBillboard[activeTab]?.largeMobileImage
                ?.uploadedFileView) && (
              <UploadedFileView
                src={
                  formik?.values?.largeBillboard[activeTab]?.largeMobileImage
                    ?.image ||
                  formik?.values?.largeBillboard[activeTab]?.largeMobileImage
                    ?.fileView ||
                  formik?.values?.largeBillboard[activeTab]?.largeMobileImage
                    ?.uploadedFileView
                }
                alt='Mobile Image'
                loading={mobileStockImageLoading}
                setLoading={setMobileStockImageLoading}
                onClick={() => removeSelectedImage('largeMobileImage')}
                height={'11rem'}
                marginTop={14}
              />
            )}
          </Grid>
        </Grid>
        {(_size(formik?.values?.largeBillboard) > 1 ||
          formik?.values?.largeBillboard[activeTab]?.largeDesktopImage ||
          formik?.values?.largeBillboard[activeTab]?.largeMobileImage ||
          formik?.values?.largeBillboard[activeTab]?.id) && (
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
      <Fragment>
        <RadioButton
          formik={formik}
          list={organizationCheckList?.dashboard?.linkType}
          label={'Image Link Type'}
          name={`largeBillboard[${activeTab}].imageLinkType`}
          size={'small'}
          value={formik?.values?.largeBillboard[activeTab]?.imageLinkType}
        />

        <Stack direction={{ xs: 'column', sm: 'row' }} gap={'24px'}>
          {formik?.values?.largeBillboard[activeTab]?.imageLinkType == 0 ? (
            <Input
              formik={formik}
              type='text'
              name={`largeBillboard[${activeTab}].externalLink`}
              value={formik?.values?.largeBillboard[activeTab]?.externalLink}
              label='Image Link'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.largeBillboard &&
                formik?.touched?.largeBillboard[activeTab]?.externalLink
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.largeBillboard &&
                formik?.errors?.largeBillboard[activeTab]?.externalLink
              }
              onBlur={() =>
                formik.setFieldValue(
                  `largeBillboard[${activeTab}].externalLink`,
                  addHttpURL(
                    formik?.values?.largeBillboard[activeTab]?.externalLink
                  )
                )
              }
              required
            />
          ) : (
            <SelectBox
              list={interLinksList}
              loading={isLoading}
              formik={formik}
              onDropdownOpen={() => dispatch(setInterLinksList(getListQuery))}
              name={`largeBillboard[${activeTab}].internalLink`}
              value={formik?.values?.largeBillboard[activeTab]?.internalLink}
              label='Image Link'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.largeBillboard &&
                formik?.touched?.largeBillboard[activeTab]?.internalLink
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.largeBillboard &&
                formik?.errors?.largeBillboard[activeTab]?.internalLink
              }
              optionKey='linktitle'
              mb={'0'}
              required
            />
          )}
          <Input
            formik={formik}
            type='number'
            name={`largeBillboard[${activeTab}].imageOrder`}
            value={formik?.values?.largeBillboard[activeTab]?.imageOrder}
            label='Image Order'
            fieldTouched={
              !_isEmpty(formik?.touched) &&
              formik?.touched?.largeBillboard &&
              formik?.touched?.largeBillboard[activeTab]?.imageOrder
            }
            fieldError={
              !_isEmpty(formik?.errors) &&
              formik?.errors?.largeBillboard &&
              formik?.errors?.largeBillboard[activeTab]?.imageOrder
            }
          />
        </Stack>
      </Fragment>

      {/* display based on */}
      <Fragment>
        <RadioButton
          formik={formik}
          list={organizationCheckList?.dashboard?.displayBasedOn}
          label={'Display Based On'}
          name={`largeBillboard[${activeTab}].displayBasedOn`}
          size={'small'}
          value={formik?.values?.largeBillboard[activeTab]?.displayBasedOn}
          onChange={(value: any) => {
            if (value == 0) {
              formik.setFieldValue(
                `largeBillboard[${activeTab}].fromDate`,
                NULL
              );
              formik.setFieldValue(`largeBillboard[${activeTab}].toDate`, NULL);
            }
          }}
        />
        {(formik?.values?.largeBillboard[activeTab]?.displayBasedOn == 1 ||
          formik?.values?.largeBillboard[activeTab]?.displayBasedOn == 2) && (
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            gap={{ xs: '16px', sm: '24px' }}
          >
            <DatePicker
              formik={formik}
              name={`largeBillboard[${activeTab}].fromDate`}
              value={formik?.values?.largeBillboard[activeTab]?.fromDate}
              label='From Date'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.largeBillboard &&
                formik?.touched?.largeBillboard[activeTab]?.fromDate
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.largeBillboard &&
                formik?.errors?.largeBillboard[activeTab]?.fromDate
              }
              maxDate={formik?.values?.largeBillboard[activeTab]?.toDate}
              disablePast
              required
            />
            {formik?.values?.largeBillboard[activeTab]?.displayBasedOn == 2 && (
              <DatePicker
                formik={formik}
                name={`largeBillboard[${activeTab}].toDate`}
                value={formik?.values?.largeBillboard[activeTab]?.toDate}
                label='To Date'
                fieldTouched={
                  !_isEmpty(formik?.touched) &&
                  formik?.touched?.largeBillboard &&
                  formik?.touched?.largeBillboard[activeTab]?.toDate
                }
                fieldError={
                  !_isEmpty(formik?.errors) &&
                  formik?.errors?.largeBillboard &&
                  formik?.errors?.largeBillboard[activeTab]?.toDate
                }
                minDate={formik?.values?.largeBillboard[activeTab]?.fromDate}
                disablePast
                required
              />
            )}
          </Stack>
        )}
      </Fragment>

      {/* eligibility & visibility */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        gap={{ xs: '16px', sm: '24px' }}
      >
        <SelectBox
          list={eligibilityList}
          formik={formik}
          name={`largeBillboard[${activeTab}].eligibility`}
          value={formik?.values?.largeBillboard[activeTab]?.eligibility}
          label='Eligibility'
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[activeTab]?.eligibility
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[activeTab]?.eligibility
          }
          optionKey='name'
          disableClearable
          required
          mb={'0'}
        />
        <SelectBox
          list={visibilityList}
          formik={formik}
          name={`largeBillboard[${activeTab}].visibility`}
          value={formik?.values?.largeBillboard[activeTab]?.visibility}
          label='Visibility'
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[activeTab]?.visibility
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[activeTab]?.visibility
          }
          optionKey='name'
          disableClearable
          required
          mb={'0'}
        />
      </Stack>

      {/* departments & locations */}
      {formik?.values?.largeBillboard[activeTab]?.visibility?.id === 1 && (
        <SelectBox
          list={departmentsList}
          formik={formik}
          onDropdownOpen={getDepartmentsList}
          name={`largeBillboard[${activeTab}].departments`}
          value={formik?.values?.largeBillboard[activeTab]?.departments}
          label='Departments'
          placeHolder='Select Departments'
          optionKey='dept_name'
          loading={visibilitySelectLoading}
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[activeTab]?.departments
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[activeTab]?.departments
          }
          mb={'0'}
          multiple
          required
        />
      )}
      {formik?.values?.largeBillboard[activeTab]?.visibility?.id === 2 && (
        <SelectBox
          list={locationsList}
          formik={formik}
          onDropdownOpen={getLocationsList}
          name={`largeBillboard[${activeTab}].locations`}
          value={formik?.values?.largeBillboard[activeTab]?.locations}
          label='Locations'
          placeHolder='Select Locations'
          optionKey='location_name'
          loading={visibilitySelectLoading}
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[activeTab]?.locations
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[activeTab]?.locations
          }
          mb={'0'}
          multiple
          required
        />
      )}

      {/* healthplan */}
      <Fragment>
        <RadioButton
          formik={formik}
          list={organizationCheckList?.dashboard?.healthPlan}
          label={'Health Plan'}
          name={`largeBillboard[${activeTab}].healthPlan`}
          size={'small'}
          value={formik?.values?.largeBillboard[activeTab]?.healthPlan}
        />
        {formik?.values?.largeBillboard[activeTab]?.healthPlan === 1 && (
          <SelectBox
            list={healthPlansList}
            onDropdownOpen={getHealthPlansList}
            formik={formik}
            name={`largeBillboard[${activeTab}].selectHealthPlans`}
            value={formik?.values?.largeBillboard[activeTab]?.selectHealthPlans}
            label='Select a Health Plans'
            placeHolder='Select Health Plans'
            optionKey='name'
            loading={healthPlanSelectLoading}
            fieldTouched={
              !_isEmpty(formik?.touched) &&
              formik?.touched?.largeBillboard &&
              formik?.touched?.largeBillboard[activeTab]?.selectHealthPlans
            }
            fieldError={
              !_isEmpty(formik?.errors) &&
              formik?.errors?.largeBillboard &&
              formik?.errors?.largeBillboard[activeTab]?.selectHealthPlans
            }
            multiple
            required
            mb={'0'}
          />
        )}
      </Fragment>
    </Fragment>
  );
};

export default LargeBillboard;
