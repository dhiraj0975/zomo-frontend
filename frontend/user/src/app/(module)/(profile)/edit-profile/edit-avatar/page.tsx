'use client';

import React, { useEffect, useRef, useState } from 'react';
import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import {
  BoyProfileSmallSvg,
  GirlProfileSmallSvg,
} from '@/images/module/profileModule';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useRouter, useSearchParams } from 'next/navigation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { getUserMeta } from '@/utils/localStorage';
import useAuth from '@/contexts/useAuth';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  getProfileDetails,
  setProfileData,
} from '@/redux/slices/userProfileSlice';
import { useTranslation } from '@/contexts/LangContext';
import {
  FemaleAFRO2Svg,
  FemaleASIAN2Svg,
  FemaleCAUCASIAN2Svg,
  FemaleLATIN2Svg,
  MaleAFROSvg,
  MaleASIANSvg,
  MaleCAUCASIANSvg,
  MaleLATINSvg,
  IndianMaleSvg,
  IndianFemaleSvg,
  IndianMiddleEasternManSvg,
  IndianMiddleEasternWomenSvg,
} from './zomoAvatarSvgs';
import RightLayout from './RightLayout';
import { StatciData } from './ColorPaletsMockdata';
import ControlledAccordions from '@/components/Accordion';
import useLangTranslation from '@/contexts/useLangTranslation';

const StyledBox = styled(Box)`
  border-radius: 16px;
  min-height: 642px;
`;

const StyledProfileBox = styled(Box)<{ selected: boolean }>`
  border-radius: 10px;
  margin-top: 16px;
  padding-left: 9px;
  max-height: 60px;
  height: 100%;
  cursor: pointer;
  border: ${({ selected }) =>
    selected ? ' 2px solid var(--theme-color)' : '2px solid #D8D8D8'};
  background-color: ${({ selected }) =>
    selected ? 'var(--primary-button-back-opacity)' : ''};
  display: flex;
  align-items: flex-end;

  &:hover {
    box-shadow: 0px 0px 4px 1px var(--skeletan-color);
    scale: 1.02;
    transition: 0.2s;
    background-color: var(--primary-button-back-opacity);
  }
`;
const AvatarsBox = styled(Box)<{ selected: boolean }>`
  border-radius: 8px;
  max-height: 116px;
  min-height: 116px;
  height: 100%;
  cursor: pointer;
  border: ${({ selected }) =>
    selected ? ' 2px solid var(--theme-color)' : '2px solid #D8D8D8'};
  background-color: ${({ selected }) =>
    selected ? 'var(--primary-button-back-opacity)' : ''};
  display: flex;
  justify-content: center;
  align-items: flex-end;

  &:hover {
    box-shadow: 0px 0px 4px 1px var(--skeletan-color);
    scale: 1.02;
    transition: 0.2s;
    background-color: var(--primary-button-back-opacity);
  }
`;

const EditAvatar = () => {
  const { addUpdateQuery, getDetails } = useApiQueries();
  const { updateUserProfile, user } = useAuth();
  const [selectedProfileId, setSelectedProfileId] = useState<number | null>(1);
  const [selectedCards, setSelectedCards] = useState<{
    [key: number]: number | null;
  }>({});
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {
      Dashboard: ['Profile'],
    },
  });
  const [colorState, setColorState] = useState<any>({
    shirtColor: '#D0F8EC',
    bgColor: '#F4F4F4',
    skinColor: '#E2E2E8',
    hairColor: '#1E1E1E',
    accessoriesColor: '#249884',
  });
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [rightSideSection, setRightSideSection] = useState<boolean>(false);
  const [rightSideData, setRightSideData] = useState<any>(NULL);
  const [expandedSectionId, setExpandedSectionId] = useState<
    number | null | any
  >(null);
  const router = useRouter();
  const [cancelLoading, setCancelLoading] = useState<boolean>(false);
  const { shirtColor, skinColor, hairColor, accessoriesColor, bgColor } =
    colorState;
  const svgContainerRef: any = useRef(null);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const userMeta = getUserMeta();
  const params = useSearchParams();
  const user_id = params.get('user_id') || NULL;
  const from = params.get('from') || NULL;
  const [selectedAvatarId, setSelectedAvatarId] = useState<any>(1);
  const isDesktop = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const { profileData } = useSelector((state: RootState) => state.userProfile);
  const [expanded, setExpanded] = useState<any>(true);

  const handleChange = (panel: string) => (event: any, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
    setLoading(false);
  };
  const maleAvatars = [
    {
      svg: MaleAFROSvg,
      colors: {
        shirtColor: '#D0F8EC',
        bgColor: '#F4F4F4',
        skinColor: '#E2E2E8',
        hairColor: '#1E1E1E',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: MaleASIANSvg,
      colors: {
        shirtColor: '#1E353A',
        bgColor: '#F4F4F4',
        skinColor: '#F7F7FC',
        hairColor: '#2E2E2E',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: MaleCAUCASIANSvg,
      colors: {
        shirtColor: '#249884',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#707070',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: MaleLATINSvg,
      colors: {
        shirtColor: '#192D30',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#37373A',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: IndianMaleSvg,
      colors: {
        shirtColor: '#192D30',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#37373A',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: IndianMiddleEasternManSvg,
      colors: {
        shirtColor: '#192D30',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#37373A',
        accessoriesColor: '#249884',
      },
    },
  ];
  const femaleAvatars = [
    {
      svg: FemaleAFRO2Svg,
      colors: {
        shirtColor: '#D0F8EC',
        bgColor: '#F4F4F4',
        skinColor: '#E2E2E8',
        hairColor: '#1E1E1E',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: FemaleASIAN2Svg,
      colors: {
        shirtColor: '#1E353A',
        bgColor: '#F4F4F4',
        skinColor: '#F7F7FC',
        hairColor: '#2E2E2E',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: FemaleCAUCASIAN2Svg,
      colors: {
        shirtColor: '#249884',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#707070',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: FemaleLATIN2Svg,
      colors: {
        shirtColor: '#192D30',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#37373A',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: IndianFemaleSvg,
      colors: {
        shirtColor: '#192D30',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#37373A',
        accessoriesColor: '#249884',
      },
    },
    {
      svg: IndianMiddleEasternWomenSvg,
      colors: {
        shirtColor: '#192D30',
        bgColor: '#F4F4F4',
        skinColor: '#F5F5FF',
        hairColor: '#37373A',
        accessoriesColor: '#249884',
      },
    },
  ];

  const [selectedAvatar, setSelectedAvatar] = useState<
    React.ElementType | null | any
  >(null);

  useEffect(() => {
    if (!_isEmpty(profileData)) {
      setSelectedProfileId(
        (prev) => profileData?.settings?.avatar_gender || prev
      );
      profileData?.settings?.avatar_gender == 1
        ? setSelectedAvatar(
            () =>
              maleAvatars?.[profileData?.settings?.avatar_icon - 1]?.svg || null
          )
        : setSelectedAvatar(
            () =>
              femaleAvatars?.[profileData?.settings?.avatar_icon - 1]?.svg ||
              null
          );

      setSelectedAvatarId(
        (prev: any) => profileData?.settings?.avatar_icon || prev
      );
      setColorState((prev: any) => ({
        skinColor: profileData?.settings?.avatar_skin_tone || prev?.skinColor,
        hairColor: profileData?.settings?.avatar_hair_color || prev?.hairColor,
        shirtColor:
          profileData?.settings?.avatar_tshirt_color || prev?.shirtColor,
        accessoriesColor:
          profileData?.settings?.avatar_accessories_color ||
          prev?.accessoriesColor,
        bgColor:
          profileData?.settings?.avatar_background_color || prev?.bgColor,
      }));
    }
  }, [profileData]);

  const handleProfileClick = (id: number) => {
    setSelectedProfileId(id);
    id == 1
      ? setSelectedAvatar(
          () => maleAvatars[selectedAvatarId - 1 || 0]?.svg || null
        )
      : setSelectedAvatar(
          () => femaleAvatars[selectedAvatarId - 1 || 0]?.svg || null
        );
  };

  const handleAvatarCardClick = (
    id: number,
    SvgComponent: React.ElementType,
    colors: any
  ) => {
    setSelectedAvatarId(id);
    setSelectedAvatar(() => SvgComponent);
    setColorState(colors);
  };

  const handleCardClick = (
    profileId: number,
    cardId: number,
    colorCode: string
  ) => {
    setSelectedCards((prev) => ({ ...prev, [profileId]: cardId }));
    setColorState((prev: any) => ({
      ...prev,
      [StatciData.find((item: any) => item?.id === profileId)?.name || '']:
        colorCode,
    }));
  };

  const handleReset = () => {
    setSelectedProfileId(1);
    setSelectedCards({});
    selectedProfileId
      ? setColorState(maleAvatars[selectedAvatarId - 1 || 0]?.colors)
      : setColorState(femaleAvatars[selectedAvatarId - 1 || 0]?.colors);
    setLoading(false);
    setRightSideSection(false);
  };

  const handleSeeAll = (item: any) => {
    setRightSideSection(true);
    setRightSideData(item);
    setExpandedSectionId(item?.id);
  };

  const handleSeeLess = () => {
    setRightSideSection(false);
    setRightSideData(NULL);
    setExpandedSectionId(null);
  };

  useEffect(() => {
    if (_isEmpty(profileData)) dispatch(getProfileDetails(getDetails));
  }, []);

  const handleSubmitClick = async () => {
    const svgElement = svgContainerRef.current?.querySelector('svg');

    if (svgElement) {
      try {
        // Serialize the SVG into a string
        const svgData = new XMLSerializer().serializeToString(svgElement);

        // Create a Blob and a temporary URL for the SVG
        const svgBlob = new Blob([svgData], {
          type: 'image/svg+xml;charset=utf-8',
        });
        const url = URL.createObjectURL(svgBlob);

        // Create an image element to load the SVG
        const img = new Image();
        img.onload = async () => {
          // Create a canvas element
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;

          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Failed to get canvas context');

          // Draw the SVG onto the canvas
          ctx.drawImage(img, 0, 0);

          // Convert canvas to PNG Blob
          canvas.toBlob(
            async (pngBlob) => {
              if (!pngBlob) throw new Error('Failed to create PNG Blob');

              // Upload the PNG Blob using FormData
              const formData = new FormData();
              formData.append('profile_image', pngBlob, 'profile-image.png');
              formData.append('id', user_id ? user_id : userMeta?.id);
              formData.append('user_id', user?.id);
              formData.append('org_id', user?.org_id);

              try {
                setLoading(true);
                const response = await addUpdateQuery(
                  '/user/update',
                  formData,
                  'put'
                );
                const resUserSetting = await addUpdateQuery(
                  '/user/settings/update',
                  {
                    id: profileData?.settings?.id,
                    user_id: profileData?.id,
                    org_id: user?.org_id,
                    avatar_gender: selectedProfileId,
                    avatar_icon: selectedAvatarId,
                    avatar_skin_tone: colorState?.skinColor,
                    avatar_hair_color: colorState?.hairColor,
                    avatar_tshirt_color: colorState?.shirtColor,
                    avatar_accessories_color: colorState?.accessoriesColor,
                    avatar_background_color: colorState?.bgColor,
                  },
                  'put'
                );
                if (
                  response?.data?.success === 1 &&
                  resUserSetting?.data?.success === 1
                ) {
                  setLoading(false);
                  successToast(response?.data?.message);
                  if (!user_id) {
                    updateUserProfile({
                      ...userMeta,
                      ...response?.data?.data,
                      profile_image: `${
                        response?.data?.data?.profile_image
                      }?${new Date().getTime()}`,
                    });
                    dispatch(
                      setProfileData({
                        ...profileData,
                        ...response?.data?.data,
                        profile_image: `${
                          response?.data?.data?.profile_image
                        }?${new Date().getTime()}`,
                        settings: {
                          ...profileData?.settings,
                          ...resUserSetting?.data?.data,
                        },
                      })
                    );
                  }
                  router.back();
                } else {
                  serverErrorToast(response?.data);
                }
              } catch (error) {
                setLoading(false);
                serverErrorToast(error);
              } finally {
                setLoading(false);
              }
            },
            'image/png', // Desired output format
            1.0 // Quality (ignored for PNG)
          );

          // Clean up the temporary URL
          URL.revokeObjectURL(url);
        };

        img.src = url;
      } catch (error) {
        serverErrorToast(error);
      }
    }
  };

  const leftSideSection = () => {
    return (
      <StyledBox
        mt={{ xs: '0px', md: '24px' }}
        sx={{
          boxShadow: {
            xs: 'none',
            md: '0px 0px 4px 1px var(--skeletan-color)',
          },
        }}
      >
        <Box padding='1.25rem'>
          <Typography
            variant='caption'
            fontWeight={400}
            display={{ xs: 'none', md: 'block' }}
          >
            {t('Choose one')}
          </Typography>
          <Grid container spacing={{ xs: 2, md: 3 }}>
            <Grid size={{ xs: 6, md: 6 }}>
              <StyledProfileBox
                selected={selectedProfileId == 1}
                onClick={() => handleProfileClick(1)}
                position='relative'
                gap={{ xs: 1, md: 0, lg: 2 }}
              >
                <BoyProfileSmallSvg
                  size={!isDesktop && selectedProfileId == 1 ? 70 : 52}
                />
                <Typography
                  variant='body1'
                  fontWeight={500}
                  mb={2}
                  color={
                    selectedProfileId == 1
                      ? 'var(--theme-color)'
                      : 'var(--icon-default-color)'
                  }
                >
                  {t('Men')}
                </Typography>
              </StyledProfileBox>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <StyledProfileBox
                selected={selectedProfileId == 2}
                onClick={() => handleProfileClick(2)}
                position='relative'
              >
                <GirlProfileSmallSvg
                  size={!isDesktop && selectedProfileId == 2 ? 70 : 52}
                />
                <Typography
                  variant='body1'
                  fontWeight={500}
                  mb={2}
                  color={
                    selectedProfileId == 2
                      ? 'var(--theme-color)'
                      : 'var(--icon-default-color)'
                  }
                >
                  {t('Women')}
                </Typography>
              </StyledProfileBox>
            </Grid>
          </Grid>
        </Box>
        <Divider
          sx={{
            backgroundColor: 'var(--divider-color)',
            marginBottom: '1.25rem',
          }}
        />
        <Box padding='0 1.25rem '>
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {_map(
              selectedProfileId == 1 ? maleAvatars : femaleAvatars,
              (SvgComponent, index) => (
                <Grid key={index} size={{ lg: 6, md: 6, sm: 6, xs: 6 }}>
                  <AvatarsBox
                    selected={selectedAvatarId == index + 1}
                    onClick={() =>
                      handleAvatarCardClick(
                        index + 1,
                        SvgComponent.svg,
                        SvgComponent.colors
                      )
                    }
                  >
                    <SvgComponent.svg size={101} />
                  </AvatarsBox>
                </Grid>
              )
            )}
          </Grid>
        </Box>
      </StyledBox>
    );
  };

  const rightSideSectionContent = () => {
    return (
      <StyledBox
        display={'flex'}
        flexDirection={{ xs: 'column', md: 'row', lg: 'row' }}
        gap={0.2}
      >
        <Box padding='1.25rem'>
          <Box
            minHeight={441}
            minWidth={{
              xs: '100%',
              sm: '100%',
              md: '100%',
              lg: rightSideSection ? '100%' : 464,
            }}
            width={{ xs: '100%', sm: '100%', md: '100%', lg: 700 }}
            borderRadius={'16px'}
            border='1px solid #D8D8D8'
            display='flex'
            justifyContent='center'
            alignItems='flex-end'
            ref={svgContainerRef}
          >
            {React.createElement(selectedAvatar || MaleAFROSvg, {
              size: 390,
              shirtColor,
              skinColor,
              hairColor,
              accessoriesColor,
              bgColor,
            })}
          </Box>
          <Box>
            <Box
              mt={{ xs: 2, md: 4 }}
              sx={{ display: 'flex', justifyContent: 'space-between' }}
            >
              <Button
                className='outline-primary'
                onClick={handleReset}
                text='Reset'
              />

              <Box>
                <Button
                  className='outline-primary'
                  loading={cancelLoading}
                  onClick={() => {
                    setCancelLoading(true);
                    handleReset();
                    router.back();
                  }}
                  text={'Cancel'}
                  mr={10}
                />
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Save Changes'
                  effect='progress'
                  onClick={() => handleSubmitClick()}
                />
              </Box>
            </Box>
          </Box>
        </Box>
        <RightLayout
          expandedSectionId={expandedSectionId}
          handleSeeAll={handleSeeAll}
          handleSeeLess={handleSeeLess}
          handleCardClick={handleCardClick}
          selectedCards={selectedCards}
        />
      </StyledBox>
    );
  };
  return (
    <CardStyled IncardTitle='Create Avatar'>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Box display={{ xs: 'none', sm: 'none', md: 'block', lg: 'block' }}>
            {leftSideSection()}
          </Box>
          <Box display={{ md: 'none', lg: 'none' }}>
            <ControlledAccordions
              title={'Choose Avatar'}
              fontSize='14px'
              id='individual'
              maxHeight={'100%'}
              sx={{
                marginTop: '10px',
                padding: { xs: '0px 8px', md: '12px 20px' },
              }}
              onChange={handleChange}
            >
              {leftSideSection()}
            </ControlledAccordions>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>{rightSideSectionContent()}</Grid>
      </Grid>
    </CardStyled>
  );
};

export default EditAvatar;
