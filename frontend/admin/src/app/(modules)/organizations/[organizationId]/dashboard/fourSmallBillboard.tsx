// Libraries
import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';

// Common Components
import Tabs from '@/components/Tabs';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import UploadedFileView from '@/components/UploadedFileView';
import CropImageModal from '@/components/CropImageModal';
import SelectFromStockModal from './selectFromSquareStockImageModal';
import CustomUploadModal from './customUploadModal';

// Utils
import { BUTTON_VARIANT_TYPE, NULL } from '@common/constants/defaults';
import { addHttpURL } from '@common/helpers/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { organizationCheckList } from '@common/mocks/organizations';

const FourSmallBillboard = ({
  formik,
  fourSmallBillboardActiveTab,
  setFourSmallBillboardActiveTab,
  fourSmallBillboardImageTabsList,
  setFourSmallBillboardImageTabsList,
  addNewFourSmallBillboard,
  removeFourSmallBillboard,
  imageLinkTypeSelectLoading,
  internalLinksList,
  getInternalLinksList,
}: any) => {
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [selectFromStockModal, setSelectFromStockModal] = useState(false);
  const [customUploadModal, setCustomUploadModal] = useState(false);
  const [cropImageModal, setCropImageModal] = useState(false);
  const [stockImageFlag, setStockImageFlag] = useState('smallDesktopImage');
  const [customImageFlag, setCustomImageFlag] = useState('smallMobileImage');

  const [desktopStockImageLoading, setDesktopStockImageLoading] =
    useState(true);
  const [mobileStockImageLoading, setMobileStockImageLoading] = useState(true);

  const [newCustomImage, setNewCustomImage] = useState(NULL);

  const addNewImage = () => {
    setFourSmallBillboardImageTabsList([
      ...fourSmallBillboardImageTabsList,
      `Image ${_size(fourSmallBillboardImageTabsList) + 1}`,
    ]);
    addNewFourSmallBillboard();
  };

  const handleTabChange = (value: number) => {
    setFourSmallBillboardActiveTab(value);
  };

  // Use for custom image save crop image
  const saveCustomImage = (file: any) => {
    setNewCustomImage(NULL);
    formik.setFieldValue(
      `fourSmallBillboard[${fourSmallBillboardActiveTab}][${customImageFlag}]`,
      file
    );
  };

  // Use for stock image save
  const saveStockImage = (image: any) => {
    formik.setFieldValue(
      `fourSmallBillboard[${fourSmallBillboardActiveTab}][${stockImageFlag}]`,
      image
    );
  };

  // Use for stock image remove
  const removeSelectedImage = (version: string) => {
    formik.setFieldValue(
      `fourSmallBillboard[${fourSmallBillboardActiveTab}][${version}]`,
      NULL
    );
  };

  const removeImageTab = () => {
    setDeleteConfirmationModal(!deleteConfirmationModal);
    if (_size(fourSmallBillboardImageTabsList) < 5)
      return removeFourSmallBillboard(recordId?.currentTab, recordId?.id, true);
    removeFourSmallBillboard(recordId?.currentTab, recordId?.id);
    if (fourSmallBillboardActiveTab > 0)
      setFourSmallBillboardActiveTab(fourSmallBillboardActiveTab - 1);
    let newList = _filter(
      fourSmallBillboardImageTabsList,
      (list) => list !== `Image ${fourSmallBillboardActiveTab + 1}`
    );
    setFourSmallBillboardImageTabsList(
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
        title={`image ${fourSmallBillboardActiveTab + 1}`}
      />
      <SelectFromStockModal
        openModal={selectFromStockModal}
        toggle={() => setSelectFromStockModal(!selectFromStockModal)}
        saveStockImage={saveStockImage}
      />
      <CustomUploadModal
        openModal={customUploadModal}
        toggle={() => setCustomUploadModal(!customUploadModal)}
        setNewCustomImage={(file: any) => {
          setNewCustomImage(file);
          setCustomUploadModal(!customUploadModal);
          setCropImageModal(!cropImageModal);
        }}
      />
      <CropImageModal
        openModal={cropImageModal}
        toggle={() => setCropImageModal(!cropImageModal)}
        file={newCustomImage}
        setCroppedImage={saveCustomImage}
        customAspect={750 / 306}
      />
      <Box className='flex-align-center' gap={3} marginBottom={2.5}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add New Image'
          onClick={addNewImage}
          width={150}
        />
        <Tabs
          list={fourSmallBillboardImageTabsList}
          activeTab={fourSmallBillboardActiveTab}
          handleTabChange={handleTabChange}
          error={
            formik?.touched?.fourSmallBillboard &&
            formik?.errors?.fourSmallBillboard
          }
        />
      </Box>
      <Grid container alignItems='center' spacing={2} marginBottom={2}>
        <Grid size={{ xs: 4, sm: 4, md: 4, lg: 4 }}>
          <Typography variant='h2' fontSize={20}>
            {fourSmallBillboardImageTabsList[fourSmallBillboardActiveTab]}
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          className='flex-justify-flex-end'
        >
          <Box>
            {(formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.id ||
              fourSmallBillboardActiveTab > 3) && (
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Delete'
                backgroundColor='var(--color-text-error)'
                borderColor='var(--color-text-error)'
                onClick={() => {
                  setRecordId({
                    currentTab: fourSmallBillboardActiveTab,
                    id: formik?.values?.fourSmallBillboard[
                      fourSmallBillboardActiveTab
                    ]?.id,
                  });
                  setDeleteConfirmationModal(!deleteConfirmationModal);
                }}
                width={84}
              />
            )}
          </Box>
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
                Desktop Image {fourSmallBillboardActiveTab + 1}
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
                  setStockImageFlag('smallDesktopImage');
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
                  setCustomImageFlag('smallDesktopImage');
                  setCustomUploadModal(!customUploadModal);
                }}
                width={144}
              />
            </Box>
          </Stack>
          {!_isEmpty(formik?.touched) &&
            !_isEmpty(formik?.errors) &&
            formik?.errors?.fourSmallBillboard &&
            formik?.errors?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.smallDesktopImage &&
            !formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.smallDesktopImage && (
              <Typography marginTop={0.625} color='var(--color-text-error)'>
                {
                  formik?.errors?.fourSmallBillboard[
                    fourSmallBillboardActiveTab
                  ]?.smallDesktopImage
                }
              </Typography>
            )}
          <UploadedFileView
            show={
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallDesktopImage?.image ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallDesktopImage?.fileView ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallDesktopImage?.uploadedFileView
            }
            src={
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallDesktopImage?.image ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallDesktopImage?.fileView ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallDesktopImage?.uploadedFileView
            }
            alt='Desktop Image'
            imageClassName='image-width-auto-max-width'
            loading={desktopStockImageLoading}
            setLoading={setDesktopStockImageLoading}
            onClick={() => removeSelectedImage('smallDesktopImage')}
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
                Mobile Image {fourSmallBillboardActiveTab + 1}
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
                  setStockImageFlag('smallMobileImage');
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
                  setCustomImageFlag('smallMobileImage');
                  setCustomUploadModal(!customUploadModal);
                }}
                width={144}
              />
            </Box>
          </Stack>
          {!_isEmpty(formik?.touched) &&
            !_isEmpty(formik?.errors) &&
            formik?.errors?.fourSmallBillboard &&
            formik?.errors?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.smallMobileImage &&
            !formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.smallMobileImage && (
              <Typography marginTop={0.625} color='var(--color-text-error)'>
                {
                  formik?.errors?.fourSmallBillboard[
                    fourSmallBillboardActiveTab
                  ]?.smallMobileImage
                }
              </Typography>
            )}
          <UploadedFileView
            show={
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallMobileImage?.image ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallMobileImage?.fileView ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallMobileImage?.uploadedFileView
            }
            src={
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallMobileImage?.image ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallMobileImage?.fileView ||
              formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                ?.smallMobileImage?.uploadedFileView
            }
            alt='Mobile Image'
            imageClassName='image-width-auto-max-width'
            loading={mobileStockImageLoading}
            setLoading={setMobileStockImageLoading}
            onClick={() => removeSelectedImage('smallMobileImage')}
            marginTop={15}
          />
        </Grid>
      </Grid>
      <RadioGroupButtons
        label='Image Link Type'
        list={organizationCheckList?.dashboard?.linkType}
        checked={
          formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
            ?.imageLinkType
        }
        onClick={(value: any) =>
          formik.setFieldValue(
            `fourSmallBillboard[${fourSmallBillboardActiveTab}].imageLinkType`,
            value
          )
        }
        marginBottom={2}
      />
      {formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
        ?.imageLinkType?.value === 0 ? (
        <Input
          formik={formik}
          type='text'
          name={`fourSmallBillboard[${fourSmallBillboardActiveTab}].externalLink`}
          value={
            formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.externalLink
          }
          label='Image Link'
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.fourSmallBillboard &&
            formik?.touched?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.externalLink
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.fourSmallBillboard &&
            formik?.errors?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.externalLink
          }
          onBlur={() =>
            formik.setFieldValue(
              `fourSmallBillboard[${fourSmallBillboardActiveTab}].externalLink`,
              addHttpURL(
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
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
          name={`fourSmallBillboard[${fourSmallBillboardActiveTab}].internalLink`}
          value={
            formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.internalLink
          }
          label='Image Link'
          fieldTouched={
            !_isEmpty(formik?.touched) &&
            formik?.touched?.fourSmallBillboard &&
            formik?.touched?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.internalLink
          }
          fieldError={
            !_isEmpty(formik?.errors) &&
            formik?.errors?.fourSmallBillboard &&
            formik?.errors?.fourSmallBillboard[fourSmallBillboardActiveTab]
              ?.internalLink
          }
          onDropdownOpen={getInternalLinksList}
          loading={imageLinkTypeSelectLoading}
          optionKey='linktitle'
          marginBottom={15}
          required
        />
      )}
      <RadioGroupButtons
        label='Display Based On'
        list={organizationCheckList?.dashboard?.displayBasedOn}
        checked={
          formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
            ?.displayBasedOn
        }
        onClick={(value: any) =>
          formik.setFieldValue(
            `fourSmallBillboard[${fourSmallBillboardActiveTab}].displayBasedOn`,
            value
          )
        }
        marginBottom={2}
      />
      <Grid container columnSpacing={2.5}>
        {(formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
          ?.displayBasedOn?.value === 1 ||
          formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
            ?.displayBasedOn?.value === 2) && (
          <Grid
            size={{
              xs: 12,
              sm:
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.displayBasedOn?.value === 2
                  ? 6
                  : 12,
              md:
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.displayBasedOn?.value === 2
                  ? 6
                  : 12,
            }}
          >
            <DatePicker
              formik={formik}
              name={`fourSmallBillboard[${fourSmallBillboardActiveTab}].fromDate`}
              value={
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.fromDate
              }
              label='From Date'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.fourSmallBillboard &&
                formik?.touched?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.fromDate
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.fourSmallBillboard &&
                formik?.errors?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.fromDate
              }
              maxDate={
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.displayBasedOn?.value === 2
                  ? setDatePickerFormat(
                      formik?.values?.fourSmallBillboard[
                        fourSmallBillboardActiveTab
                      ]?.toDate
                    )
                  : NULL
              }
              marginBottom={15}
              disablePast
              required
            />
          </Grid>
        )}
        {formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
          ?.displayBasedOn?.value === 2 && (
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name={`fourSmallBillboard[${fourSmallBillboardActiveTab}].toDate`}
              value={
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.toDate
              }
              label='To Date'
              fieldTouched={
                !_isEmpty(formik?.touched) &&
                formik?.touched?.fourSmallBillboard &&
                formik?.touched?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.toDate
              }
              fieldError={
                !_isEmpty(formik?.errors) &&
                formik?.errors?.fourSmallBillboard &&
                formik?.errors?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.toDate
              }
              minDate={setDatePickerFormat(
                formik?.values?.fourSmallBillboard[fourSmallBillboardActiveTab]
                  ?.fromDate
              )}
              marginBottom={15}
              disablePast
              required
            />
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default FourSmallBillboard;
