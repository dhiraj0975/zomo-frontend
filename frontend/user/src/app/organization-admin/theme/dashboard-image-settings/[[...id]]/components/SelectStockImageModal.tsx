// Libraries
import { Fragment, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _size from 'lodash/size';
import clsx from 'clsx';
import Image from 'next/image';

// Utils
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { getDashboardStockImages } from '@/redux/actions/oragnizationActions/themeSettings';
import { useServerToast } from '@/utils/serverError';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import _isEmpty from 'lodash/isEmpty';
import { useApiQueries } from '@/api';

const ImageBox = styled(Box)`
  border: 2px solid var(--transparent);
  height: auto;

  &:hover {
    border-color: var(--primary-button-background-color);
  }

  &&.active-stock-image {
    border-color: var(--primary-button-background-color);
  }
`;

const SelectStockImageModal = ({
  openModal,
  toggle,
  saveStockImage,
  type,
}: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const [stockImage, setStockImage] = useState<{
    image: string;
    name: string;
  } | null>(NULL);
  const [stockImageList, setStockImageList] = useState<any>();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();

  const save = async () => {
    saveStockImage(stockImage);
    setStockImage(NULL);
    toggle();
  };

  useEffect(() => {
    if (openModal && _size(stockImageList) === 0) {
      getStockImages();
    }
  }, [openModal]);

  const getStockImages = async () => {
    setLoading(true);
    const res = await getDashboardStockImages(
      getListQuery,
      type === 'small' && { type: 'square' }
    );

    if (res?.success === 1) {
      setStockImageList(res?.data);
    } else {
      setStockImageList(NULL);
      serverErrorToast(res);
    }

    setLoading(false);
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={toggle}
      onSave={save}
      title={'Select Stock Image'}
      closeButton={true}
      stickyHeader
    >
      <Grid container spacing={2} justifyContent='center'>
        {loading ? (
          <Fragment>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Skeleton variant='rectangular' width={'100%'} height={70} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Skeleton variant='rectangular' width={'100%'} height={70} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Skeleton variant='rectangular' width={'100%'} height={70} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Skeleton variant='rectangular' width={'100%'} height={70} />
            </Grid>
          </Fragment>
        ) : _isEmpty(stockImageList) ? (
          <Typography
            fontWeight={500}
            width={'100%'}
            textAlign={'center'}
            color={'var(--error-text-color)'}
          >
            {t('No stock images found')}
          </Typography>
        ) : (
          _map(
            type != 'small'
              ? type === 'largeMobileImage'
                ? stockImageList?.mobile
                : stockImageList?.web
              : stockImageList,
            (list: any, index) => (
              <Grid
                size={{ xs: 12, sm: 6, md: 3 }}
                key={index}
                onClick={() => setStockImage(list)}
                className='cursor-pointer'
              >
                <ImageBox
                  className={clsx(
                    stockImage?.name === list?.name && 'active-stock-image'
                  )}
                >
                  <Image
                    src={list?.image}
                    width={1000}
                    height={100}
                    className={'image-width-auto-max-block'}
                    alt={`Stock Image ${list?.name}`}
                  />
                </ImageBox>
              </Grid>
            )
          )
        )}
      </Grid>

      <Box
        mt={'16px'}
        display={'flex'}
        flexDirection={'row'}
        gap={'14px'}
        justifyContent={'center'}
      >
        <Button
          type={BUTTON_TYPE.BUTTON}
          loading={loading}
          text='Upload'
          width={119}
          mr={10}
          onClick={save}
        />
        <Button className='outline-primary' text='Cancel' onClick={toggle} />
      </Box>
    </Modal>
  );
};

export default SelectStockImageModal;
