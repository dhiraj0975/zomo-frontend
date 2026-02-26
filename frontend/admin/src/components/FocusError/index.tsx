import { useEffect } from 'react';
import _findIndex from 'lodash/findIndex';
import _find from 'lodash/find';
import _size from 'lodash/size';

// Utils
import { UNDEFINED, NULL } from '@common/constants/defaults';

const FocusError = ({ formik }: any) => {
  const { errors, isSubmitting, isValidating } = formik;

  const nestedArrayErrors = (errors: any, basePath: string[] = []) => {
    if (typeof errors === 'string') return;

    for (let key in errors) {
      if (errors[key] !== UNDEFINED) {
        if (typeof errors[key] === 'string') {
          // Construct the selector path
          const fullPath = [...basePath, key].join('.');
          const selector = `[name="${fullPath}"]`;
          const errorElement = document.querySelector(selector) as HTMLElement;
          if (errorElement) {
            errorElement.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
              inline: 'center',
            });
            errorElement.focus({ preventScroll: true });
          }
          return;
        } else if (Array.isArray(errors[key])) {
          // Handle arrays
          const index = _findIndex(errors[key], (value) => value !== UNDEFINED);
          if (index !== -1) {
            nestedArrayErrors(errors[key][index], [
              ...basePath,
              `${key}[${index}]`,
            ]);
          }
        } else {
          // Recurse into objects
          nestedArrayErrors(errors[key], [...basePath, key]);
        }
      }
    }
  };

  useEffect(() => {
    if (isSubmitting && !isValidating) {
      let keys = Object.keys(errors);
      if (_size(keys) > 0) {
        nestedArrayErrors(errors);
      }
    }
  }, [errors, isSubmitting, isValidating]);

  return NULL;
};

export default FocusError;
