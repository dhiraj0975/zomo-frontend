// Libraries
import { useEffect } from 'react';
import _map from 'lodash/map';

// Utils
import {
  setAddFormSession,
  getAddFormSession,
  removeAddFormSession,
} from '@/utils/localStorage';
import { formatDateInSession } from '@common/helpers/date';

const useFormSession = (
  formik: any,
  stateValues: Record<string, any>,
  stateSetters: Record<string, Function>,
  particularUser?: boolean,
  validUserCodes?: (userCode: string) => void
) => {
  const setParticularDates = (data: any, save?: boolean) =>
    particularUser
      ? {}
      : {
          physicianDate: formatDateInSession(data?.physicianDate, save),
          confirmDateOfVisitFirstTime: formatDateInSession(
            data?.confirmDateOfVisitFirstTime,
            save
          ),
          confirmDateOfVisitSecondTime: formatDateInSession(
            data?.confirmDateOfVisitSecondTime,
            save
          ),
          confirmDateOfVisit: formatDateInSession(
            data?.confirmDateOfVisit,
            save
          ),
        };

  const setDates = (data: any, save?: boolean) => ({
    ...setParticularDates(data, save),
    ageGenderList: _map(data?.ageGenderList, (item: any) => ({
      ...item,
      date: formatDateInSession(item?.date, save),
    })),
  });

  const setDataBeforeRefresh = (data: any) => {
    return {
      formik: {
        ...data,
        ...setDates(data),
      },
      ...stateValues,
    };
  };

  useEffect(() => {
    const savedData = getAddFormSession();
    if (savedData) {
      // Restore form values
      validUserCodes?.(savedData?.formik?.patientMemberID);
      formik.setValues({
        ...savedData?.formik,
        ...setDates(savedData?.formik, true),
      });
      // Restore state values dynamically
      Object.entries(stateSetters).forEach(([key, setter]) => {
        if (savedData[key] !== undefined) {
          setter(savedData[key]);
        }
      });
      removeAddFormSession();
    }
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => {
      setAddFormSession(setDataBeforeRefresh(formik.values));
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [formik.values, ...Object.values(stateValues)]); // Track only the keys from stateValues
};

export default useFormSession;
