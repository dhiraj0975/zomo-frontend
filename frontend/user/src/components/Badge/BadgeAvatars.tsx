'use client';

import React, { Fragment, useState } from 'react';
import styled from '@emotion/styled';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import EditIcon from '@mui/icons-material/Edit';
import MenuItem from '@mui/material/MenuItem';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import StyledDropZone from '@/components/DropZone';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import FallbackImage from '../FallBackImage';
import { getUserMeta } from '@/utils/localStorage';
import useAuth from '@/contexts/useAuth';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setProfileData } from '@/redux/slices/userProfileSlice';
import useMediaQuery from '@mui/material/useMediaQuery';

const SmallAvatar: any = styled(Avatar)({
  width: 22,
  height: 22,
  border: `1px solid #bdbdbd`,
  backgroundColor: 'var(--primary-button-background-color)',
  color: 'white',
  cursor: 'pointer',
});

function BadgeAvatars({
  user,
  type,
  setNewProfile,
}: {
  user: any;
  type?: any;
  setNewProfile?: any;
}) {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const router = useRouter();
  const { updateUserProfile } = useAuth();
  const { profileData } = useSelector((state: RootState) => state.userProfile);

  const [open, setOpen] = useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);
  const [popupOpen, setPopupUpOpen] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<any>(null);
  const [fileInfo, setFileInfo] = useState<any>(null);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [imageOpLoading, setImageOpLoading] = useState(false);
  const userMeta = getUserMeta();

  const formik = useFormik({
    initialValues: { profile_image: NULL },
    onSubmit: async (values: any) => {
      if (!values?.file) {
        return setErrorMessage('Profile Image is required');
      }
      setLoading(true);
      try {
        const data = new FormData();
        data.append('profile_image', values.file?.file);
        data.append('id', user?.id);
        data.append('status', user?.status);
        data.append('user_id', user?.id);
        data.append('org_id', user?.org_id);

        const response = await addUpdateQuery('/user/update', data, 'put');
        if (response?.data?.success === 1) {
          setFile(null);
          setPopupUpOpen(false);
          setImageOpLoading(false);
          setUploadedFile(response?.data?.data?.profile_image);
          successToast(response?.data?.message);
          setErrorMessage('');
          setFileInfo(null);
          if (type === 'edit-profile') {
            if (values?.file) {
              const updatedValue = {
                ...userMeta,
                profile_image: `${
                  response?.data?.data?.profile_image
                }?${new Date().getTime()}`,
              };
              updateUserProfile(updatedValue);
              dispatch(
                setProfileData({
                  ...profileData,
                  ...response?.data.data,
                })
              );
            }
          } else {
            setNewProfile(response?.data?.data?.profile_image);
          }
        } else {
          setFile(null);
          setPopupUpOpen(false);
          setImageOpLoading(false);
          setErrorMessage('');
          setFileInfo(null);
        }
      } catch (error) {
        setImageOpLoading(false);
        serverErrorToast(error);
      } finally {
        setImageOpLoading(false);
        setLoading(false);
      }
    },
  });

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }

    prevOpen.current = open;
  }, [open]);

  const handleImageClickOpen = () => {
    setImageOpLoading(true);
    setPopupUpOpen(true);
  };

  const handleFileUpload = (files: any, fileInfo: any) => {
    setFile(files);
    formik.setFieldValue('file', files);
  };

  const handleFileDelete = () => {
    setUploadedFile(null);
  };

  const yourUploadFunction: any = (files: any, fileInfo: any) => {
    setUploadedFile(files);
    setFileInfo(fileInfo);
    formik.setFieldValue('file', files);
    setErrorMessage('');
    setFile(files);
  };

  return (
    <Fragment>
      <ModalStyled
        open={popupOpen}
        onClose={() => {
          setPopupUpOpen(false), setImageOpLoading(false);
        }}
        title='Upload Image'
        width={600}
      >
        <StyledDropZone
          formik={formik}
          fileView={file}
          error={errorMessage}
          height={103}
          width='auto'
          borderRadius={8}
          deleteFile={handleFileDelete}
          uploadedFile={uploadedFile}
          fileInfo={fileInfo}
          name='profile_image'
          uploadFile={yourUploadFunction}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg', '.JPEG'],
          }}
          helperText={'JPG, JPEG, PNG(max. 2MB)'}
          errorMsg='The User could not be saved. Image type png, jpg, jpeg only. Please select valid image type.'
          errorToastMsg={
            'The User could not be saved. Image size is to big. Please select Max. 2MB image file.'
          }
        />
        <Stack direction={'row'} mt={'24px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            onClick={formik.handleSubmit}
            text='Save'
            loading={loading}
            width={119}
          />
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={() => {
              setPopupUpOpen(false);
              setImageOpLoading(false);
              setFile(null);
              formik.resetForm();
              setPopupUpOpen(false);
              setImageOpLoading(false);
              setErrorMessage('');
              handleFileDelete();
              setFileInfo(null);
            }}
          />
        </Stack>
      </ModalStyled>
      <Stack direction='row' spacing={2}>
        <Box position='relative' onClick={handleToggle}>
          <FallbackImage
            src={user?.profile_image || '/images/logo/company/avatar_0001.png'}
            fallbackSrc={'/images/logo/company/avatar_0001.png'}
            fallbackSrcSize={{ width: 67, height: 67 }}
            alt='Profile Image'
            width={67}
            height={67}
            sx={{
              cursor: 'pointer',
              borderRadius: '50%',
              objectFit: 'cover',
              width: isMobile || isTablet ? '60px' : '67px',
              height: isMobile || isTablet ? '60px' : '67px',
            }}
          />
          <SmallAvatar
            sx={{ position: 'absolute', bottom: '5px', right: '0px' }}
            ref={anchorRef}
          >
            <EditIcon sx={{ width: '15px', height: '15px' }} />
          </SmallAvatar>
        </Box>

        <Popper
          open={open}
          anchorEl={anchorRef.current}
          role={undefined}
          placement='bottom-start'
          transition
          disablePortal
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin:
                  placement === 'bottom-start' ? 'left top' : 'left bottom',
              }}
            >
              <Paper>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList
                    autoFocusItem={open}
                    id='composition-menu'
                    aria-labelledby='composition-button'
                    onKeyDown={handleListKeyDown}
                  >
                    <MenuItem onClick={handleImageClickOpen}>
                      {t('Upload Image')}
                    </MenuItem>

                    <MenuItem
                      onClick={() => {
                        setAvatarLoading(true);
                        type === 'edit-profile'
                          ? router.push('/edit-profile/edit-avatar')
                          : router.push(
                              `/edit-profile/edit-avatar?user_id=${user?.id}`
                            );
                      }}
                    >
                      {avatarLoading ? (
                        <CircularProgress size={20} />
                      ) : (
                        t('Select Avatar')
                      )}
                    </MenuItem>
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </Stack>
    </Fragment>
  );
}

export default BadgeAvatars;
