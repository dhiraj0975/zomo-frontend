import ModalStyled from '@/components/Modal';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import { BUTTON_TYPE, EMPTY_ARRAY } from '@common/constants/defaults';
import Button from '@/components/Button';
import DropZone from '@/components/DropZone';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import useAuth from '@/contexts/useAuth';
import Typography from '@mui/material/Typography';
import IconButtonStyled from '@/components/IconButton';
import { DeleteSvg } from '@/images/module';
import { addAssets } from '@/redux/actions/oragnizationActions/communication';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';

const AddAssetsModal = ({ openModal, toggle }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [loading, setLoading] = useState(false);

  const validationschema = Yup.object().shape({
    file: Yup.array()
      .min(1, 'Please select at least 1 file')
      .max(10, "Can't upload more than 10 files"),
  });

  const formik = useFormik({
    initialValues: {
      file: EMPTY_ARRAY,
    },
    validationSchema: validationschema,
    onSubmit: async (values) => {
      setLoading(true);
      const formData = new FormData();
      formData.append('org_id', user.org_id);
      _map(values.file, (file: any) => {
        formData.append('files', file);
      });

      const res = await addAssets(addUpdateQuery, formData);

      if (res?.success === 1) {
        successToast(res?.message);
        closeModal();
      } else {
        serverErrorToast(res);
      }
      setLoading(false);
    },
  });

  const closeModal = () => {
    toggle();
    if (_size(formik.values.file) > 0) {
      formik.setFieldValue('file', EMPTY_ARRAY);
    }
  };

  return (
    <ModalStyled
      title={'Add Assets Item'}
      open={openModal}
      width={800}
      onClose={closeModal}
    >
      <Box
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
        flexDirection={'column'}
        gap={'24px'}
        component={'form'}
        onSubmit={formik.handleSubmit}
      >
        <DropZone
          minWidth={'100%'}
          helperText={'PNG/JPEG Only (max. 10MB) (max 10 files allowed)'}
          uploadedFile={formik.values.file}
          uploadFile={(file: any) => formik.setFieldValue('file', file)}
          accept={{
            'image/*': ['.jpeg', '.jpg', '.png'],
          }}
          error={formik.touched.file && formik.errors.file}
          maxFile={10}
          multiple
          maxSize={10}
        />

        {/* preview */}
        {_size(formik.values.file) > 0 && (
          <Stack gap={'14px'} width={'100%'}>
            {_map(formik.values.file, (file: any, index: number) => (
              <Stack
                width={'100%'}
                direction={'row'}
                alignItems={'center'}
                justifyContent={'space-between'}
              >
                <Typography>{file?.name}</Typography>
                <IconButtonStyled
                  onClick={() => {
                    formik.setFieldValue(
                      'file',
                      _filter(
                        formik.values.file,
                        (_: any, i: any) => i !== index
                      )
                    );
                  }}
                >
                  <DeleteSvg />
                </IconButtonStyled>
              </Stack>
            ))}
          </Stack>
        )}
        <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Upload'
            width={119}
            mr={10}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={closeModal}
          />
        </Stack>
      </Box>
    </ModalStyled>
  );
};

export default AddAssetsModal;
