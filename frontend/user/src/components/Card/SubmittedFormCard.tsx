// Libraries
import { useEffect, useState, Fragment } from 'react';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _trim from 'lodash/trim';
import _isEmpty from 'lodash/isEmpty';
import _uniqBy from 'lodash/uniqBy';

// Material-UI Components
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ViewPrivateFile from '@/components/Modal/viewPrivateFile';

// Common Components
import ChipStyled from '@/components/Chip';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import DiologPopup from '@/components/Dialog';

// Images
import { CalendarSvg } from '@/images/module';

// Utils
import { PRIVATE_BUCKET_IMAGE_TYPE, NULL } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import IconButtonStyled from '@/components/IconButton';
import ButtonStyled from '@/components/Button';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import _throttle from 'lodash/throttle';
import ModalStyled from '@/components/Modal';
import ViewPrivateFileSection from '@/components/UploadedFileView/viewPrivateFileSection';
import { ChallengeLoader } from '@/app/(module)/(challenge)/join-challenges/ChallengeLoader';
import RenderHTMLText from '../HTMLText';
import { useTranslation } from '@/contexts/LangContext';
import { ViewFormSkeleton } from './FormSkeleton';

// for flex glow
const CustomGrid = styled(Grid)`
  flex: 0 1 auto;
`;
const CustomBox = styled(Box)`
  flex: 0 1 auto;
`;

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  height: 100%;
  flex: 1;
`;

const SubmittedFormCard = ({
  loading,
  paginate,
  sortingData,
  importRequestList,
  refreshTableData,
  setLoading,
  setPaginationLoading,
  paginationLoading,
  type,
}: any) => {
  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const { user } = useAuth();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [content, setContent] = useState('');
  const [selectedRow, setSelectedRow] = useState(null);
  const [deleteRowid, setDeleteRow] = useState(null);
  const [getOneId, setGetOneId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState<string | null>(null);
  const [viewModal, setViewModal] = useState<boolean>(false);
  const [viewPrivateFile, setViewPrivateFile] = useState<boolean>(false);
  const [fileDetails, setFileDetails] = useState<object | null>(NULL);
  const uniqueList = _uniqBy(importRequestList, 'id');
  const [FilteredRowsrows, setFilteredRows] = useState<any>({});
  const [fetched, setFetched] = useState(false);
  const [viewLoading, setViewLoading] = useState(false);
  const [getOneLoading, setGetOneLoading] = useState(false);
  const isImageCheck = (fileName: any) =>
    /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName);

  useEffect(() => {
    if (!loading) {
      setFetched(true);
    }
  }, [loading]);
  const handleScroll = _throttle(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;

    if (paginate.page < paginate.pages) {
      if (
        scrollTop + clientHeight >= scrollHeight - 10 &&
        !loading &&
        paginate.page < paginate.pages
      ) {
        if (paginate.page + 1 !== paginate.page) {
          refreshTableData(true, paginate.page + 1, sortingData);
        } else {
          setPaginationLoading(false);
        }
      }
    } else {
      setPaginationLoading(false);
    }
  }, 300);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  const deleteRow = async (id: any) => {
    setDeleteOpen(false);
    setViewLoading(true);
    try {
      const endpoint =
        type === 'activity'
          ? 'activitytracker/submit-forms/delete'
          : type === 'health'
          ? 'health-checkup/user-forms/delete'
          : 'reimbursement/submit-forms/delete';
      const response = await getListQuery(endpoint, {
        id,
        org_id: user?.org_id,
        user_id: user?.id,
        role_id: 0,
      });
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setViewLoading(false);
        refreshTableData();
      }
    } catch (error) {
      setViewLoading(false);
      serverErrorToast(error);
    }
  };

  const handleClickOpen = (row: any) => {
    setOpen(true);
    setSelectedRow(row?.status);
    setOpen(true);
    setContent(row?.decline_reason);
  };
  const handleDeleteOpen = (row: any) => {
    setDeleteRow(row?.id);
    setFormTitle(row?.createForm?.title);
    setDeleteOpen(true);
  };

  const handleClose = () => {
    setDeleteOpen(false);
    setOpen(false);
  };

  const handleViewForm = (row: any) => {
    setViewModal(true);
    setGetOneId(row?.id);
    setFormTitle(row?.createForm?.title);
    fetchData({ id: row?.id });
  };

  const fetchData = async ({ id }: any) => {
    setGetOneLoading(true);
    const endPoint =
      type === 'activity'
        ? 'activitytracker/submit-forms/get-one'
        : type === 'reimbursement'
        ? 'reimbursement/submit-forms/get-one'
        : 'health-checkup/user-forms/get-one';
    try {
      const response: any = await getListQuery(endPoint, {
        user_id: user?.id,
        org_id: user?.org_id,
        id: id,
      });
      if (response?.data?.success === 1) {
        setGetOneLoading(false);
        setFilteredRows(response?.data?.data);
      }
    } catch (error) {
      setGetOneLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivityLabel = (row: any) => {
    const activityLabel =
      row?.status === 0
        ? 'Pending Review'
        : row.approval_type === 1 && row.status !== 2
        ? // ? 'Auto Approved'
          'Approved'
        : row.status === 2
        ? // ? `${row?.approval_type === 1 ? 'Auto ' : ''}Not Approved`
          `Not Approved`
        : 'Approved';

    const healthActivityLabel =
      row?.status === 1
        ? 'Pending Review'
        : row?.status === 2
        ? 'Approved'
        : row?.status === 3 && 'Declined';

    const reimbursementActivityLabel =
      row.status === 1
        ? // ? `${row.approval_type === 1 ? 'Auto ' : ''}Approved`
          `Approved`
        : row.status === 2
        ? // ? `${row.approval_type === 1 ? 'Auto ' : ''}Not Approved`
          `Not Approved`
        : 'Pending Review';

    return type === 'health'
      ? healthActivityLabel
      : type === 'reimbursement'
      ? reimbursementActivityLabel
      : activityLabel;
  };

  const ViewForm = () => {
    const label = getActivityLabel(FilteredRowsrows);
    return (
      <>
        <Grid container spacing={2}>
          <Grid size={{ xs: 6 }}>
            <Grid py={1}>
              <Typography
                variant='caption'
                color='var(--module-card-light-text-color)'
              >
                {t('Title')}
              </Typography>

              <Typography>
                {type === 'health'
                  ? FilteredRowsrows?.formInstructions?.form
                  : FilteredRowsrows?.createForm?.title}
              </Typography>
            </Grid>
            {type !== 'health' && (
              <Grid py={1}>
                <Typography
                  variant='caption'
                  color='var(--module-card-light-text-color)'
                >
                  {t('Completion Date')}
                </Typography>

                <Typography>{FilteredRowsrows?.activity_date}</Typography>
              </Grid>
            )}
            {type === 'reimbursement' && (
              <Grid py={1}>
                <Typography
                  variant='caption'
                  color='var(--module-card-light-text-color)'
                >
                  {t('Amount')} ($)
                </Typography>

                <Typography>$ {FilteredRowsrows?.reim_amount || 0}</Typography>
              </Grid>
            )}
            <Grid py={1}>
              <Typography
                variant='caption'
                color='var(--module-card-light-text-color)'
              >
                {t('Attachment')}
              </Typography>
              <ViewPrivateFileSection
                type={
                  type === 'health'
                    ? PRIVATE_BUCKET_IMAGE_TYPE.HEALTH_FORM
                    : type === 'reimbursement'
                    ? PRIVATE_BUCKET_IMAGE_TYPE.REIMBURSEMENT_FORM
                    : PRIVATE_BUCKET_IMAGE_TYPE.ACTIVITY_FORM
                }
                fileUrl={
                  type === 'health'
                    ? isImageCheck(
                        FilteredRowsrows?.UserFormsAttachmentsDto?.name
                      )
                      ? FilteredRowsrows?.UserFormsAttachmentsDto?.name
                      : FilteredRowsrows?.zip_filename
                    : FilteredRowsrows?.attachments
                }
                displayPdf={true}
                width={250}
                height={100}
              />
            </Grid>
          </Grid>
          <Grid size={{ xs: 6 }}>
            {type !== 'health' && (
              <Grid py={1}>
                <Typography
                  variant='caption'
                  color='var(--module-card-light-text-color)'
                >
                  {t('Activity')}
                </Typography>

                <Typography>
                  {FilteredRowsrows?.activity?.activity_name}
                </Typography>
              </Grid>
            )}
            <Grid py={1}>
              <Typography
                variant='caption'
                color='var(--module-card-light-text-color)'
              >
                {t('Submitted Date')}
              </Typography>

              <Typography>{FilteredRowsrows?.added_date}</Typography>
            </Grid>
            <Grid py={1}>
              <Typography
                variant='caption'
                color='var(--module-card-light-text-color)'
              >
                {t('Approval')}
              </Typography>

              <Typography>
                {FilteredRowsrows?.createForm?.approval_type === 1
                  ? t('Auto')
                  : t('Manual')}
              </Typography>
            </Grid>
            <Grid py={1}>
              <Typography
                variant='caption'
                color='var(--module-card-light-text-color)'
              >
                {t('Status')}
              </Typography>

              <Typography>{t(label || '')}</Typography>
            </Grid>
          </Grid>
        </Grid>
        {FilteredRowsrows?.notes && (
          <Grid container>
            <Grid size={{ xs: 12 }} py={1}>
              <Typography
                variant='caption'
                color='var(--module-card-light-text-color)'
              >
                {t('Notes')}
              </Typography>

              <RenderHTMLText text={FilteredRowsrows?.notes} />
            </Grid>
          </Grid>
        )}
      </>
    );
  };

  return (
    <Fragment>
      <ViewPrivateFile
        openModal={viewPrivateFile}
        toggle={() => setViewPrivateFile(!viewPrivateFile)}
        fileDetails={fileDetails}
        setFileDetails={setFileDetails}
      />
      <DiologPopup
        open={open}
        handleClose={handleClose}
        title={
          type === 'health'
            ? selectedRow === 2
              ? 'Approved'
              : 'Declined'
            : selectedRow === 2
            ? 'Not Approved'
            : 'Approved'
        }
        content={content}
        titleMarginTop='50px'
      />
      <DeleteConfirmationModal
        openModal={deleteOpen}
        title={formTitle || 'Form'}
        loading={loading}
        toggle={handleClose}
        deleteRecord={() => deleteRow(deleteRowid)}
      />
      <ModalStyled
        open={viewModal}
        onClose={() => setViewModal(false)}
        title={formTitle || 'View Form'}
        titleName={formTitle || 'View Form'}
        width={700}
        closeButton
      >
        {getOneLoading ? (
          <ViewFormSkeleton
            showNotes={type !== 'health' ? true : false}
            showAmount={type === 'reimbursement' ? true : false}
            showActivity={type !== 'health' ? true : false}
            showCompletionDate={type !== 'health' ? true : false}
          />
        ) : (
          <ViewForm />
        )}
      </ModalStyled>
      <Stack onScroll={handleScroll}>
        <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
          {loading ? (
            <ChallengeLoader />
          ) : _isEmpty(uniqueList) ? (
            <Grid size={{ xs: 12 }} textAlign={'center'} mt={2}>
              <NoDataFoundSvg
                line1='No Data'
                line2='Available'
                width='25rem'
                height='25rem'
              />
            </Grid>
          ) : (
            <Fragment>
              {_map(uniqueList, (row: any, index: any) => {
                const label = getActivityLabel(row);
                const isImageAttachment =
                  row?.attachments !== 'null' &&
                  row?.attachments !== ' ' &&
                  row?.attachments !== '';

                const isImage = isImageCheck(
                  row?.UserFormsAttachmentsDto?.name
                );
                return (
                  <Grid
                    size={{ xs: 12, sm: 6, md: 6, lg: 4 }}
                    key={row?.id || index}
                  >
                    <StyledBox
                      id={row?.id}
                      bgcolor={'var(--module-card-back-color)'}
                      borderRadius='10px'
                      height={'100%'}
                    >
                      <CustomBox>
                        <Box borderRadius='10px 0' width={'fit-content'}>
                          <ChipStyled
                            label={label}
                            className={
                              label === 'Not Approved'
                                ? 'not-approved'
                                : label === 'Pending Review'
                                ? 'pending'
                                : ''
                            }
                            radius='10px 0'
                            padding='0.5rem 1rem'
                            fontSize='1rem'
                            weight={500}
                            textWrap={'nowrap'}
                          />
                        </Box>
                      </CustomBox>
                      <CustomGrid
                        p={'1.5rem'}
                        paddingTop={'1rem'}
                        pb={0}
                        container
                        spacing={{ xs: 1, md: 2 }}
                        flexDirection={{ xs: 'row-reverse', sm: 'row' }}
                      >
                        <Grid size={{ xs: isImageAttachment ? 8 : 12 }}>
                          <Typography
                            fontSize='1.125rem'
                            fontWeight={500}
                            mt={1}
                          >
                            {type === 'health'
                              ? row?.formInstructions?.form
                              : row?.createForm?.title}
                          </Typography>
                          {type !== 'health' && (
                            <Typography
                              fontSize='0.875rem'
                              mt={1}
                              color='var(--light-color)'
                            >
                              {t('Activity')} : {row?.activity?.activity_name}
                            </Typography>
                          )}
                          {type === 'reimbursement' && (
                            <Typography
                              variant='caption'
                              fontWeight={400}
                              mt={1}
                              className='word-break'
                              color='var(--light-color)'
                            >
                              {t('Amount')} : $ {row?.reim_amount || '0'}
                            </Typography>
                          )}
                          <Typography
                            variant='caption'
                            fontWeight={400}
                            mt={1}
                            className='word-break'
                            color='var(--light-color)'
                          >
                            <IconButtonStyled ml='-6px'>
                              <CalendarSvg fillColor='var(--light-color)' />
                            </IconButtonStyled>{' '}
                            {t('Submitted Date')} : {row?.added_date}
                          </Typography>
                          {type !== 'health' && (
                            <Typography
                              variant='caption'
                              fontWeight={400}
                              mt={1}
                              className='word-break'
                              color='var(--light-color)'
                            >
                              <IconButtonStyled ml='-6px'>
                                <CalendarSvg fillColor='var(--light-color)' />
                              </IconButtonStyled>{' '}
                              {t('Completion Date')} : {row?.activity_date}
                            </Typography>
                          )}
                        </Grid>
                        {isImageAttachment && (
                          <Grid
                            size={{ xs: 4 }}
                            justifyContent={'center'}
                            display={'flex'}
                          >
                            <Box
                              width={{
                                xs: '80px',
                                md: '100px',
                              }}
                              height={{
                                xs: '80px',
                                md: '100px',
                              }}
                            >
                              <ViewPrivateFileSection
                                displayPdf={true}
                                type={
                                  type === 'health'
                                    ? PRIVATE_BUCKET_IMAGE_TYPE.HEALTH_FORM
                                    : type === 'reimbursement'
                                    ? PRIVATE_BUCKET_IMAGE_TYPE.REIMBURSEMENT_FORM
                                    : PRIVATE_BUCKET_IMAGE_TYPE.ACTIVITY_FORM
                                }
                                fileUrl={
                                  type === 'health'
                                    ? isImage
                                      ? row?.UserFormsAttachmentsDto?.name
                                      : row?.zip_filename
                                    : row?.attachments
                                }
                                height={100}
                                width={100}
                                svgHeight={{ xs: '80px', md: '100px' }}
                                svgWidth={{ xs: '80px', md: '100px' }}
                                dowenloadIcon={false}
                                borderColor='transparent'
                                className='image-border-radius-50 image-width-auto-max-width '
                              />
                            </Box>
                          </Grid>
                        )}
                      </CustomGrid>
                      <CustomGrid
                        container
                        spacing={2}
                        mt={{ xs: 2, sm: 2, md: 'auto' }}
                        p={'1.5rem'}
                        pt={'1rem'}
                      >
                        {row?.decline_reason && (
                          <ButtonStyled
                            text='Read Comment'
                            width='fit-content'
                            onClick={() => handleClickOpen(row)}
                          />
                        )}
                        <ButtonStyled
                          onClick={() => {
                            handleViewForm(row);
                          }}
                          text='View'
                          width='fit-content'
                        />
                        {row?.status !== 3 ? (
                          <ButtonStyled
                            className='outline-primary'
                            text='Delete'
                            onClick={() => handleDeleteOpen(row)}
                            width='fit-content'
                            textColor='var(--error-text-color)'
                            borderColor='var(--error-text-color)'
                          />
                        ) : null}
                      </CustomGrid>
                    </StyledBox>
                  </Grid>
                );
              })}
              {paginationLoading && <ChallengeLoader number={3} />}
            </Fragment>
          )}
        </Grid>
      </Stack>
    </Fragment>
  );
};

export default SubmittedFormCard;
