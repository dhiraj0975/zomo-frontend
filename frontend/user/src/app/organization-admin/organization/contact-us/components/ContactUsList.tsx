import CardStyled from '@/components/Card';
import { Fragment, useState } from 'react';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { usePathname, useRouter } from 'next/navigation';
import useMediaQuery from '@mui/material/useMediaQuery';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  deleteContactSupport,
  getContactSupportData,
} from '@/redux/actions/oragnizationActions/organization';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import { useTranslation } from '@/contexts/LangContext';
import ViewMore from '@/components/ViewMore';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { useApiQueries } from '@/api';

const ContactUsList = ({ formik }: any) => {
  const { deleteQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const router = useRouter();
  const pathname = usePathname();
  const { orgSupportsLoading, orgSupports } = useSelector(
    (state: RootState) => state.organization
  );
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [recordId, setRecordId] = useState<any>(null);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const dispatch = useDispatch();
  const { user } = useAuth();

  if (orgSupportsLoading) {
    return <CircularProgress size={20} color='inherit' />;
  }

  const handleRecordDelete = async () => {
    setDeleteLoading(true);
    const res = await deleteContactSupport(deleteQuery, { id: recordId });

    if (res?.success === 1) {
      setDeleteLoading(false);
      successToast(res?.message);
      dispatch(getContactSupportData(getListQuery, { org_id: user.org_id }));
      setOpenDeleteModal(!openDeleteModal);
      router.replace(ORG_ROUTE.CONTACT_US);
      formik.resetForm();
    } else {
      setDeleteLoading(false);
      serverErrorToast(res);
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this contact support?'}
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={handleRecordDelete}
      />
      <Grid
        container
        marginTop={0}
        marginLeft={0}
        width={'100%'}
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 6, md: 8, lg: 12 }}
      >
        {_map(orgSupports, (item, index) => (
          <Grid
            key={item.id}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 4,
            }}
          >
            <CardStyled
              height={'100%'}
              backgroundColor={'var(--module-card-back-color)'}
            >
              <Box
                display={'flex'}
                flexDirection={'row'}
                justifyContent={'space-between'}
                mb={'24px'}
                gap={'24px'}
              >
                {item.org_id !== 0 && (
                  <Fragment>
                    <Typography
                      variant='h4'
                      fontWeight={500}
                      width={isMobile ? '199px' : '100%'}
                      sx={{
                        wordBreak: 'break-all',
                      }}
                    >
                      {item.title || '---'}
                    </Typography>
                    <Box display={'flex'} alignItems={'center'}>
                      <ActionButton
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => {
                          setRecordId(item.id);
                          setOpenDeleteModal(!openDeleteModal);
                        }}
                      />
                      <ActionButton
                        icon={<EditSvg />}
                        title='Edit'
                        link={`${pathname}?editId=${item.id}`}
                      />
                    </Box>
                  </Fragment>
                )}
              </Box>
              {item.org_id !== 0 && item.cname && (
                <Typography
                  variant='caption'
                  fontWeight={400}
                  sx={{
                    wordBreak: 'break-all',
                  }}
                >
                  <Typography variant='caption1' fontWeight={500}>
                    {t('Primary Contact Person')}
                  </Typography>{' '}
                  : {item.cname || '---'}
                </Typography>
              )}
              {item.ph_number && (
                <Typography
                  variant='caption'
                  fontWeight={400}
                  mt={1}
                  sx={{
                    wordBreak: 'break-all',
                  }}
                >
                  <Typography variant='caption1' fontWeight={500}>
                    {item.org_id !== 0 ? t('Phone number') : t('Contact')}
                  </Typography>{' '}
                  : {item.ph_number || '---'}
                </Typography>
              )}
              {item.email && (
                <Typography variant='caption' fontWeight={400} mt={1}>
                  <Typography variant='caption1' fontWeight={500}>
                    {t('Email')}
                  </Typography>{' '}
                  :{' '}
                  <Box
                    component='a'
                    color='var(--link-color) !important'
                    href={item.email ? `mailto:${item.email}` : ''}
                    sx={{
                      wordBreak: 'break-all',
                    }}
                  >
                    {item.email || '---'}
                  </Box>
                </Typography>
              )}
              {item.org_id !== 0 && item.date_desc && (
                <Typography
                  variant='caption'
                  fontWeight={400}
                  mt={1}
                  sx={{
                    wordBreak: 'break-all',
                  }}
                >
                  <Typography variant='caption1' fontWeight={500}>
                    {t('Hours of Operation')}
                  </Typography>{' '}
                  : {item.date_desc || '---'}
                </Typography>
              )}
              {item.org_id !== 0 && item.message && (
                <ViewMore
                  description={item.message}
                  maxChar={200}
                  weight={400}
                  title={item.title}
                  marginTop={1}
                />
              )}
            </CardStyled>
          </Grid>
        ))}
      </Grid>
    </Fragment>
  );
};

export default ContactUsList;
