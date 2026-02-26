// Libraries
import { useTranslation } from '@/contexts/LangContext';
import { VariantType, useSnackbar } from 'notistack';
import { REQUEST_CANCELED, SERVER_ERROR } from '@common/constants/defaults';

export const useErrorToast = (variant: VariantType) => {
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();
  const showSnackBar = (error: any) => {
    enqueueSnackbar(t(error), { variant });
  };
  return showSnackBar;
};

export const useServerToast = () => {
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();
  const showSnackBar = (error: any) => {
    if (!error) return;
    if (error === REQUEST_CANCELED || error?.status === 204) return;
    enqueueSnackbar(
      t(
        error?.response?.data?.message ||
          error?.response?.data?.error_code ||
          error?.message ||
          error?.data?.message ||
          error?.error_code ||
          SERVER_ERROR
      ),
      {
        variant: 'error',
      }
    );
  };
  return showSnackBar;
};
