// Libraries
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import Image from 'next/image';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Modal from '@/components/Modal';

// Utils
import { EMPTY_OBJECT, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const ImageBox = styled(Box)`
  border: 2px solid var(--color-transparent);
  box-sizing: content-box;
  height: 70px;

  &:hover {
    border-color: var(--color-button-background-alt);
  }

  &&.active-stock-image {
    border-color: var(--color-button-background-alt);
  }
`;

const SelectFromStockImageModal = ({
  openModal,
  toggle,
  saveStockImage,
  type,
}: any) => {
  const { getListQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [loading, setLoading] = useState(false);
  const [stockImagesList, setStockImagesList] = useState<object | any>(
    EMPTY_OBJECT
  );
  const [stockImage, setStockImage] = useState<object | any>(NULL);

  const save = async () => {
    saveStockImage(stockImage);
    setStockImage(NULL);
    toggle();
  };

  const getImagesList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        '/company/dashboard/stock-images'
      );
      if (response?.data?.success) {
        setStockImagesList(response?.data?.data);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal && _size(stockImagesList) === 0) {
      getImagesList();
    }
  }, [openModal]);

  const imagesList =
    type === 'largeDesktopImage'
      ? stockImagesList?.web
      : stockImagesList?.mobile;

  return (
    <Modal
      open={openModal}
      width={745}
      onClose={toggle}
      onSave={save}
      title='Select Stock Image'
      yesButtonText='Save'
      yesButtonDisabled={!stockImage}
      yesButtonLoading={loading}
      content={
        <Box display='flex' flexWrap='wrap' columnGap={2} rowGap={2.5}>
          {_size(imagesList) > 0
            ? _map(imagesList, (list: any, index) => (
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={8}
                  onClick={() => setStockImage(list)}
                  className='cursor-pointer'
                  key={index}
                >
                  <ImageBox
                    className={clsx(
                      stockImage?.name === list?.name && 'active-stock-image'
                    )}
                  >
                    <Image
                      src={list?.image}
                      width={153}
                      height={70}
                      alt='Stock Image'
                      priority
                    />
                  </ImageBox>
                </Stack>
              ))
            : !loading && (
                <Typography
                  textAlign='center'
                  width='100%'
                  fontSize={18}
                  color='var(--color-text-error)'
                >
                  No stock images found
                </Typography>
              )}
        </Box>
      }
    />
  );
};

export default SelectFromStockImageModal;
