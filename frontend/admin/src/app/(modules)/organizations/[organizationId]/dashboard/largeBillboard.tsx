// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import Tabs from '@/components/Tabs';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import CropImageModal from '@/components/CropImageModal';
import UploadedFileView from '@/components/UploadedFileView';
import SelectFromStockModal from './selectFromStockImageModal';
import CustomUploadModal from './customUploadModal';

// Utils
import { addHttpURL } from '@common/helpers/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { BUTTON_VARIANT_TYPE, NULL } from '@common/constants/defaults';
import {
  eligibilityList,
  visibilityList,
  organizationCheckList,
} from '@common/mocks/organizations';

const LargeBillBoard = ({
  formik,
  largeBillboardActiveTab,
  setLargeBillboardActiveTab,
  largeBillboardImageTabsList,
  setLargeBillboardImageTabsList,
  addNewBillBoardImage,
  removeBillBoardImage,
  imageLinkTypeSelectLoading,
  visibilitySelectLoading,
  healthPlanSelectLoading,
  internalLinksList,
  departmentsList,
  locationsList,
  healthPlansList,
  getInternalLinksList,
  getDepartmentsList,
  getLocationsList,
  getHealthPlansList,
}: any) => {
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [selectFromStockModal, setSelectFromStockModal] = useState(false);
  const [customUploadModal, setCustomUploadModal] = useState(false);
  const [cropImageModal, setCropImageModal] = useState(false);
  const [stockImageFlag, setStockImageFlag] = useState('largeDesktopImage');
  const [customImageFlag, setCustomImageFlag] = useState('largeMobileImage');

  const [desktopStockImageLoading, setDesktopStockImageLoading] =
    useState(true);
  const [mobileStockImageLoading, setMobileStockImageLoading] = useState(true);

  const [newCustomImage, setNewCustomImage] = useState(NULL);

  const addNewImage = () => {
    setLargeBillboardImageTabsList([
      ...largeBillboardImageTabsList,
      `Image ${_size(largeBillboardImageTabsList) + 1}`,
    ]);
    addNewBillBoardImage();
  };

  const handleTabChange = (value: number) => {
    setLargeBillboardActiveTab(value);
  };

  // Use for custom image save crop image
  const saveCustomImage = (file: any) => {
    setNewCustomImage(NULL);
    formik.setFieldValue(
      `largeBillboard[${largeBillboardActiveTab}][${customImageFlag}]`,
      file
    );
  };

  // Use for stock image save
  const saveStockImage = (image: any) => {
    formik.setFieldValue(
      `largeBillboard[${largeBillboardActiveTab}][${stockImageFlag}]`,
      image
    );
  };

  // Use for stock image remove
  const removeSelectedImage = (version: string) => {
    formik.setFieldValue(
      `largeBillboard[${largeBillboardActiveTab}][${version}]`,
      NULL
    );
  };

  const removeImageTab = () => {
    setDeleteConfirmationModal(!deleteConfirmationModal);
    if (_size(largeBillboardImageTabsList) === 1)
      return removeBillBoardImage(recordId?.currentTab, recordId?.id, true);
    removeBillBoardImage(recordId?.currentTab, recordId?.id);
    if (largeBillboardActiveTab > 0)
      setLargeBillboardActiveTab(largeBillboardActiveTab - 1);
    let newList = _filter(
      largeBillboardImageTabsList,
      (list) => list !== `Image ${largeBillboardActiveTab + 1}`
    );
    setLargeBillboardImageTabsList(
      _map(newList, (image, index) => {
        return `Image ${index + 1}`;
      })
    );
  };

  return (
    <Box>
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={removeImageTab}
        setRecordId={setRecordId}
        title={`image ${largeBillboardActiveTab + 1}`}
      />
      <SelectFromStockModal
        openModal={selectFromStockModal}
        toggle={() => setSelectFromStockModal(!selectFromStockModal)}
        saveStockImage={saveStockImage}
        type={stockImageFlag}
      />
      <CustomUploadModal
        openModal={customUploadModal}
        toggle={() => setCustomUploadModal(!customUploadModal)}
        setNewCustomImage={(file: any) => {
          setNewCustomImage(file);
          setCustomUploadModal(!customUploadModal);
          setCropImageModal(!cropImageModal);
        }}
        type={customImageFlag}
      />
      <CropImageModal
        openModal={cropImageModal}
        toggle={() => setCropImageModal(!cropImageModal)}
        file={newCustomImage}
        setCroppedImage={saveCustomImage}
        customAspect={customImageFlag === 'largeMobileImage' ? 750 / 530 : NULL}
      />
      <Box className='flex-align-center' gap={3} marginBottom={2.5}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add New Image'
          onClick={addNewImage}
          width={150}
        />
        <Tabs
          list={largeBillboardImageTabsList}
          activeTab={largeBillboardActiveTab}
          handleTabChange={handleTabChange}
          error={
            formik?.touched?.largeBillboard && formik?.errors?.largeBillboard
          }
        />
      </Box>
      <Grid container alignItems='center' spacing={2} marginBottom={2}>
        <Grid size={{ xs: 4, sm: 4, md: 4, lg: 4 }}>
          <Typography variant='h2' fontSize={20}>
            {largeBillboardImageTabsList[largeBillboardActiveTab]}
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          className='flex-justify-flex-end'
        >
          {(formik?.values?.largeBillboard[largeBillboardActiveTab]?.id ||
            largeBillboardActiveTab > 0) && (
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Delete'
                backgroundColor='var(--color-text-error)'
                borderColor='var(--color-text-error)'
                onClick={() => {
                  setRecordId({
                    currentTab: largeBillboardActiveTab,
                    id: formik?.values?.largeBillboard[largeBillboardActiveTab]
                      ?.id,
                  });
                  setDeleteConfirmationModal(!deleteConfirmationModal);
                }}
                width={84}
              />
            </Box>
          )}
        </Grid>
      </Grid>
      <Grid container rowSpacing={2} columnSpacing={4} marginBottom={2}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Stack>
            <Box className='display-inline-flex'>
              <Typography
                marginBottom={1.125}
                color='var(--color-common-text)'
                className='display-inline-flex'
              >
                Desktop Image {largeBillboardActiveTab + 1}
              </Typography>
              <Typography
                fontSize={18}
                marginLeft={0.625}
                marginTop={-0.25}
                color='var(--color-text-error)'
              >
                *
              </Typography>
            </Box>
          </Stack>
          <Stack direction='row' alignItems='center' gap={1.3} flexWrap='wrap'>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Select from Stock'
                backgroundColor='var(--color-transparent)'
                textColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={() => {
                  setStockImageFlag('largeDesktopImage');
                  setSelectFromStockModal(!selectFromStockModal);
                }}
                width={164}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Custom Upload'
                backgroundColor='var(--color-transparent)'
                textColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={() => {
                  setCustomImageFlag('largeDesktopImage');
                  setCustomUploadModal(!customUploadModal);
                }}
                width={144}
              />
            </Box>
          </Stack>
          {!_isEmpty(formik?.touched) &&
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]
              ?.largeDesktopImage &&
            !formik?.values?.largeBillboard[largeBillboardActiveTab]
              ?.largeDesktopImage && (
              <Typography marginTop={0.625} color='var(--color-text-error)'>
                {
                  formik?.errors?.largeBillboard[largeBillboardActiveTab]
                    ?.largeDesktopImage
                }
              </Typography>
            )}
          <UploadedFileView
            show={
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeDesktopImage?.image ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeDesktopImage?.fileView ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeDesktopImage?.uploadedFileView
            }
            src={
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeDesktopImage?.image ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeDesktopImage?.fileView ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeDesktopImage?.uploadedFileView
            }
            alt='Desktop Image'
            imageClassName='image-width-auto-max-width'
            loading={desktopStockImageLoading}
            setLoading={setDesktopStockImageLoading}
            onClick={() => removeSelectedImage('largeDesktopImage')}
            marginTop={15}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Stack>
            <Box className='display-inline-flex'>
              <Typography
                marginBottom={1.125}
                color='var(--color-common-text)'
                className='display-inline-flex'
              >
                Mobile Image {largeBillboardActiveTab + 1}
              </Typography>
              <Typography
                fontSize={18}
                marginLeft={0.625}
                marginTop={-0.25}
                color='var(--color-text-error)'
              >
                *
              </Typography>
            </Box>
          </Stack>
          <Stack direction='row' alignItems='center' gap={1.3} flexWrap='wrap'>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Select from Stock'
                backgroundColor='var(--color-transparent)'
                textColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={() => {
                  setStockImageFlag('largeMobileImage');
                  setSelectFromStockModal(!selectFromStockModal);
                }}
                width={164}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Custom Upload'
                backgroundColor='var(--color-transparent)'
                textColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                onClick={() => {
                  setCustomImageFlag('largeMobileImage');
                  setCustomUploadModal(!customUploadModal);
                }}
                width={144}
              />
            </Box>
          </Stack>
          {!_isEmpty(formik?.touched) &&
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]
              ?.largeMobileImage &&
            !formik?.values?.largeBillboard[largeBillboardActiveTab]
              ?.largeMobileImage && (
              <Typography marginTop={0.625} color='var(--color-text-error)'>
                {
                  formik?.errors?.largeBillboard[largeBillboardActiveTab]
                    ?.largeMobileImage
                }
              </Typography>
            )}
          <UploadedFileView
            show={
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeMobileImage?.image ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeMobileImage?.fileView ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeMobileImage?.uploadedFileView
            }
            src={
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeMobileImage?.image ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeMobileImage?.fileView ||
              formik?.values?.largeBillboard[largeBillboardActiveTab]
                ?.largeMobileImage?.uploadedFileView
            }
            alt='Mobile Image'
            imageClassName='image-width-auto-max-width'
            loading={mobileStockImageLoading}
            setLoading={setMobileStockImageLoading}
            onClick={() => removeSelectedImage('largeMobileImage')}
            marginTop={15}
          />
        </Grid>
      </Grid>
      <RadioGroupButtons
        label='Image Link Type'
        list={organizationCheckList?.dashboard?.linkType}
        checked={
          formik?.values?.largeBillboard[largeBillboardActiveTab]?.imageLinkType
        }
        onClick={(value: any) =>
          formik.setFieldValue(
            `largeBillboard[${largeBillboardActiveTab}].imageLinkType`,
            value
          )
        }
        marginBottom={2}
      />
      {formik?.values?.largeBillboard[largeBillboardActiveTab]?.imageLinkType
        ?.value === 0 ? (
        <Input
          formik={formik}
          type='text'
          name={`largeBillboard[${largeBillboardActiveTab}].externalLink`}
          value={
            formik?.values?.largeBillboard[largeBillboardActiveTab]
              ?.externalLink
          }
          label='Image Link'
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[largeBillboardActiveTab]
              ?.externalLink
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]
              ?.externalLink
          }
          onBlur={() =>
            formik.setFieldValue(
              `largeBillboard[${largeBillboardActiveTab}].externalLink`,
              addHttpURL(
                formik?.values?.largeBillboard[largeBillboardActiveTab]
                  ?.externalLink
              )
            )
          }
          marginBottom={15}
          required
        />
      ) : (
        <SelectBox
          list={internalLinksList}
          formik={formik}
          name={`largeBillboard[${largeBillboardActiveTab}].internalLink`}
          value={
            formik?.values?.largeBillboard[largeBillboardActiveTab]
              ?.internalLink
          }
          label='Image Link'
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[largeBillboardActiveTab]
              ?.internalLink
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]
              ?.internalLink
          }
          onDropdownOpen={getInternalLinksList}
          loading={imageLinkTypeSelectLoading}
          optionKey='linktitle'
          marginBottom={15}
          required
        />
      )}
      <Input
        formik={formik}
        type='number'
        name={`largeBillboard[${largeBillboardActiveTab}].imageOrder`}
        value={
          formik?.values?.largeBillboard[largeBillboardActiveTab]?.imageOrder
        }
        label='Image Order'
        maxLength={2}
        marginBottom={15}
      />
      <RadioGroupButtons
        label='Display Based On'
        list={organizationCheckList?.dashboard?.displayBasedOn}
        checked={
          formik?.values?.largeBillboard[largeBillboardActiveTab]
            ?.displayBasedOn
        }
        onClick={(value: any) =>
          formik.setFieldValue(
            `largeBillboard[${largeBillboardActiveTab}].displayBasedOn`,
            value
          )
        }
        marginBottom={2}
      />
      <Grid container columnSpacing={2.5}>
        {(formik?.values?.largeBillboard[largeBillboardActiveTab]
          ?.displayBasedOn?.value === 1 ||
          formik?.values?.largeBillboard[largeBillboardActiveTab]
            ?.displayBasedOn?.value === 2) && (
          <Grid
            size={{
              xs: 12,
              sm:
                formik?.values?.largeBillboard[largeBillboardActiveTab]
                  ?.displayBasedOn?.value === 2
                  ? 6
                  : 12,
              md:
                formik?.values?.largeBillboard[largeBillboardActiveTab]
                  ?.displayBasedOn?.value === 2
                  ? 6
                  : 12,
            }}
          >
            <DatePicker
              formik={formik}
              name={`largeBillboard[${largeBillboardActiveTab}].fromDate`}
              value={
                formik?.values?.largeBillboard[largeBillboardActiveTab]
                  ?.fromDate
              }
              label='From Date'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.largeBillboard &&
                formik?.touched?.largeBillboard[largeBillboardActiveTab]
                  ?.fromDate
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.largeBillboard &&
                formik?.errors?.largeBillboard[largeBillboardActiveTab]
                  ?.fromDate
              }
              maxDate={
                formik?.values?.largeBillboard[largeBillboardActiveTab]
                  ?.displayBasedOn?.value === 2
                  ? setDatePickerFormat(
                      formik?.values?.largeBillboard[largeBillboardActiveTab]
                        ?.toDate
                    )
                  : NULL
              }
              marginBottom={15}
              disablePast
              required
            />
          </Grid>
        )}
        {formik?.values?.largeBillboard[largeBillboardActiveTab]?.displayBasedOn
          ?.value === 2 && (
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name={`largeBillboard[${largeBillboardActiveTab}].toDate`}
              value={
                formik?.values?.largeBillboard[largeBillboardActiveTab]?.toDate
              }
              label='To Date'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.largeBillboard &&
                formik?.touched?.largeBillboard[largeBillboardActiveTab]?.toDate
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.largeBillboard &&
                formik?.errors?.largeBillboard[largeBillboardActiveTab]?.toDate
              }
              minDate={setDatePickerFormat(
                formik?.values?.largeBillboard[largeBillboardActiveTab]
                  ?.fromDate
              )}
              marginBottom={15}
              disablePast
              required
            />
          </Grid>
        )}
      </Grid>
      <SelectBox
        list={eligibilityList}
        formik={formik}
        name={`largeBillboard[${largeBillboardActiveTab}].eligibility`}
        value={
          formik?.values?.largeBillboard[largeBillboardActiveTab]?.eligibility
        }
        label='Eligibility'
        optionKey='name'
        marginBottom={15}
        disableClearable
      />
      <SelectBox
        list={visibilityList}
        formik={formik}
        name={`largeBillboard[${largeBillboardActiveTab}].visibility`}
        value={
          formik?.values?.largeBillboard[largeBillboardActiveTab]?.visibility
        }
        onChange={(value: any) => {
          if (value?.id === 1 && _size(departmentsList) === 0) {
            getDepartmentsList();
          }
          if (value?.id === 2 && _size(locationsList) === 0) {
            getLocationsList();
          }
        }}
        label='Visibility'
        optionKey='name'
        marginBottom={15}
        disableClearable
      />
      {formik?.values?.largeBillboard[largeBillboardActiveTab]?.visibility
        ?.id === 1 && (
        <SelectBox
          list={departmentsList}
          formik={formik}
          name={`largeBillboard[${largeBillboardActiveTab}].departments`}
          value={
            formik?.values?.largeBillboard[largeBillboardActiveTab]?.departments
          }
          label='Departments'
          placeHolder='-Select Departments-'
          optionKey='dept_name'
          loading={visibilitySelectLoading}
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[largeBillboardActiveTab]
              ?.departments
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]?.departments
          }
          marginBottom={15}
          multiple
          required
        />
      )}
      {formik?.values?.largeBillboard[largeBillboardActiveTab]?.visibility
        ?.id === 2 && (
        <SelectBox
          list={locationsList}
          formik={formik}
          name={`largeBillboard[${largeBillboardActiveTab}].locations`}
          value={
            formik?.values?.largeBillboard[largeBillboardActiveTab]?.locations
          }
          label='Locations'
          placeHolder='-Select Locations-'
          optionKey='location_name'
          loading={visibilitySelectLoading}
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[largeBillboardActiveTab]?.locations
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]?.locations
          }
          marginBottom={15}
          multiple
          required
        />
      )}
      <RadioGroupButtons
        label='Health Plan'
        list={organizationCheckList?.dashboard?.healthPlan}
        checked={
          formik?.values?.largeBillboard[largeBillboardActiveTab]?.healthPlan
        }
        onClick={(value: any) => {
          formik.setFieldValue(
            `largeBillboard[${largeBillboardActiveTab}].healthPlan`,
            value
          );
          if (value?.value === 1 && _size(healthPlansList) === 0) {
            getHealthPlansList();
          }
        }}
        marginBottom={
          formik?.values?.largeBillboard[largeBillboardActiveTab]?.healthPlan
            ?.value === 1
            ? 2
            : 0
        }
      />
      {formik?.values?.largeBillboard[largeBillboardActiveTab]?.healthPlan
        ?.value === 1 && (
        <SelectBox
          list={healthPlansList}
          formik={formik}
          name={`largeBillboard[${largeBillboardActiveTab}].selectHealthPlans`}
          value={
            formik?.values?.largeBillboard[largeBillboardActiveTab]
              ?.selectHealthPlans
          }
          label='Select a Health Plans'
          placeHolder='-Select Health Plans-'
          optionKey='name'
          loading={healthPlanSelectLoading}
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.largeBillboard &&
            formik?.touched?.largeBillboard[largeBillboardActiveTab]
              ?.selectHealthPlans
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.largeBillboard &&
            formik?.errors?.largeBillboard[largeBillboardActiveTab]
              ?.selectHealthPlans
          }
          multiple
          required
        />
      )}
    </Box>
  );
};

export default LargeBillBoard;
