// Libraries
import { useEffect } from 'react';
import Box from '@mui/material/Box';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import SingleButton from '@/components/CheckBox/singleButton';

// Utils
import { UNDEFINED } from '@common/constants/defaults';
import {
  DATA_MANAGER_FORM_CHECK_LIST_TEXT,
  DATA_MANAGER_FORM_STEP_TYPE,
} from '@common/constants/form';
import { formCustomizationTypeList } from '@common/mocks/defaults';

const IdStep = ({
  formik,
  setStepType,
  setCurrentFormType,
  showVerifyCheckList,
  verifyCheckList,
  setVerifyCheckList,
  showDates,
  userCodeVerify,
  setUserCodeVerify,
  delayedQuery,
  validUserCodes,
  physicianUser,
}: any) => {
  useEffect(() => {
    setStepType(DATA_MANAGER_FORM_STEP_TYPE[0]);
  }, []);

  return (
    <Box>
      <Input
        formik={formik}
        type='text'
        name='patientMemberID'
        label={
          physicianUser ? 'Patient/member ID' : `Enter Patient's Member ID`
        }
        marginBottom={15}
        required={physicianUser}
        disabled={!physicianUser}
        isVerify={physicianUser ? userCodeVerify : UNDEFINED}
        isVerifyIcon={physicianUser || UNDEFINED}
        onChange={
          physicianUser
            ? (value: string) => {
                setUserCodeVerify(false);
                delayedQuery(value);
              }
            : UNDEFINED
        }
        onKeyDown={
          physicianUser
            ? (event: any) => {
                if (event.key === 'Enter') {
                  validUserCodes(formik?.values?.patientMemberID);
                  delayedQuery.cancel();
                }
              }
            : UNDEFINED
        }
      />
      {!physicianUser && (
        <SelectBox
          list={formCustomizationTypeList}
          formik={formik}
          name='providerType'
          label='Provider Type'
          placeHolder='-Select Provider Type-'
          onChange={(value: any) => setCurrentFormType(value?.id)}
          optionKey='name'
          marginBottom={15}
          required
        />
      )}
      <Input
        formik={formik}
        type='text'
        name='firstName'
        label={physicianUser ? 'First Name' : 'Provider First Name'}
        marginBottom={15}
        disabled={physicianUser}
        required={!physicianUser}
      />
      <Input
        formik={formik}
        type='text'
        name='lastName'
        label={physicianUser ? 'Last Name' : 'Provider Last Name'}
        marginBottom={15}
        disabled={physicianUser}
        required={!physicianUser}
      />
      {physicianUser ? (
        <Input
          formik={formik}
          type='text'
          name='signature'
          label='Signature'
          marginBottom={
            showVerifyCheckList[1] || showVerifyCheckList[2] ? 15 : 0
          }
        />
      ) : (
        <Box>
          <DatePicker
            formik={formik}
            name='physicianDate'
            label='Physician Date'
            marginBottom={15}
            disableFuture
            required
          />
          <Input
            formik={formik}
            type='number'
            name='officePhone'
            label='Office Phone'
            maxLength={10}
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='email'
            label='Email'
            marginBottom={
              showVerifyCheckList[1] || showVerifyCheckList[2] ? 15 : 0
            }
            required
          />
        </Box>
      )}
      <Box>
        {showVerifyCheckList[1] && (
          <SingleButton
            title={`${DATA_MANAGER_FORM_CHECK_LIST_TEXT[0]} ${
              showDates?.startDate
            }${showDates?.endDate ? ` And ${showDates.endDate}.` : '.'}`}
            checked={verifyCheckList[1]}
            onClick={() =>
              setVerifyCheckList((prev: any) => ({ ...prev, 1: !prev[1] }))
            }
            marginBottom={showVerifyCheckList[2] ? 2 : 0}
          />
        )}
        {showVerifyCheckList[2] && (
          <SingleButton
            title={DATA_MANAGER_FORM_CHECK_LIST_TEXT[1]}
            checked={verifyCheckList[2]}
            onClick={() =>
              setVerifyCheckList((prev: any) => ({ ...prev, 2: !prev[2] }))
            }
          />
        )}
      </Box>
    </Box>
  );
};

export default IdStep;
