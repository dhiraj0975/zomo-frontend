'use client';

import ActivityFromPopup from '@/components/GlobalPopupModel/activityFromPopup';
import EventReminder from '@/components/GlobalPopupModel/eventReminder';
import HealthFormPopup from '@/components/GlobalPopupModel/healthFormPopup';
import InformationPopup from '@/components/GlobalPopupModel/informationPopup';
import LoginAgreement from '@/components/GlobalPopupModel/loginAgreement';
import PointLeaderboardPopup from '@/components/GlobalPopupModel/pointLeaderboardPopup';
import Questionnaire from '@/components/GlobalPopupModel/questionnaire';
import ReimbursementPopup from '@/components/GlobalPopupModel/reimbursementPopup';
import RelayRaceChallenge from '@/components/GlobalPopupModel/relayRaceChallenge';
import SpouseAuthRegOption from '@/components/GlobalPopupModel/spouseAuthRegOption';
import SurveyPopup from '@/components/GlobalPopupModel/surveyPopup';
import TokenReceivedChallenge from '@/components/GlobalPopupModel/tokenReceivedChallenge';
import GlobalModel from '@/components/Modal/GlobalModel';
import useAuth from '@/contexts/useAuth';
import _find from 'lodash/find';
import _map from 'lodash/map';

// Libraries
import ROLE from '@common/constants/roles';
import { Fragment, useEffect, useState } from 'react';
import ComentPop from '@/components/Dialog';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Covid19Question from '@/components/GlobalPopupModel/Covid19Question';
import CovidPassPostAproAndDisap from '@/components/GlobalPopupModel/covidPassPostAproAndDisap';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { getLoginResponse } from '@/utils/localStorage';
import { checkRole } from '@common/helpers/defaults';
import useMediaQuery from '@mui/material/useMediaQuery';
import MoveMoreCompletion from '@/components/GlobalPopupModel/moveMoreCompletion';
import { RootState, useSelector } from '@/redux/store';

function PopupModels({ children }: { children: React.ReactNode }) {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const [letopenModal, setLetOpenModal] = useState(false);
  const [popupsBody, setpopupsBody] = useState<any>(null);

  const { user, isAuthenticated, updateUserProfile, userRole, logout } =
    useAuth();
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const [popupDetails, setPopupDetails] = useState<any>({});
  const [activePopupName, setActivePopupName] = useState<
    string | undefined | any
  >(undefined);
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const loginApiData = getLoginResponse();
  const [open, setOpen] = useState(false);
  const [secondPopupData, setSecondPopupData] = useState<any>({});
  const [popupType, setPopupType] = useState<any>({});
  const isRegisteredOrSpouse = checkRole(
    [ROLE.REGISTERED, ROLE.SPOUSE],
    userRole
  );
  const { AllPopupHandler } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const loadPopupStaus = async (store: boolean, popupName?: any) => {
    try {
      let popup_name; // Declare the variable
      // Set the popup_name if popupName is provided
      if (popupName) {
        popup_name = popupName;
      }
      // Call the API with the popup_name if needed
      const response = await getListQuery('/user/get-popup-status-new', {
        popup_name,
      });
      if (response?.data?.success === 1) {
        setPopupDetails(response?.data?.data);
        // store the popup status in local storage
        if (response?.data?.data === 'All Popup Done') {
          localStorage.setItem('popupDisplay', '1'); // Convert the number to a string
        } else {
          localStorage.setItem('popupDisplay', '0'); // Convert the number to a string
        }
      }
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const isLoginPopup =
      loginApiData?.editEmailPassword === 1 ||
      loginApiData?.first_login_by === 1 ||
      (loginApiData?.editEmailSpaouseRequired === 1 &&
        loginApiData?.editEmailSpaouse === 1)
        ? true
        : false;

    const canShowPopup =
      isRegisteredOrSpouse &&
      isAuthenticated &&
      loginApiData?.editEmailPassword !== 1 &&
      loginApiData?.first_login_by !== 1 &&
      (loginApiData?.editEmailSpaouseRequired !== 1 ||
        loginApiData?.editEmailSpaouse !== 1);

    if (canShowPopup) {
      if (
        (!isLoginPopup || (isLoginPopup && AllPopupHandler?.status === true)) &&
        (localStorage.getItem('popupDisplay') === '0' ||
          (!localStorage.getItem('popupDisplay') &&
            loginApiData?.pass_key_login_by !== 1))
      ) {
        loadPopupStaus(true);
      }
    }
  }, [isAuthenticated, userRole, AllPopupHandler]);

  const [popupWidth, setPopupWidth] = useState(500);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [bgColor, setBgColor] = useState('var(--card-background-color)');
  const [shadow, setShadow] = useState('0px 4px 12px rgba(0, 0, 0, 0.1)');

  const setpopupUpdate = async (payload: any) => {
    setLoading(true);
    try {
      const response = await addUpdateQuery('/user/update-popup', {
        popup_name: activePopupName,
        user_id: user?.id,
        org_id: user?.org_id,
        ...payload,
      });
      if (response?.data?.success === 1) {
        setLoading(false);
        successToast('Popup updated successfully');
        loadPopupStaus(true);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const handlePopups = (popupDetails: any) => {
    let popupOpened = false;
    const popupName = popupDetails?.popup_name;
    if (popupName) {
      switch (popupName) {
        case 'loginaggrement':
          setPopupWidth(isLaptop ? 1660 : 1000);
          setpopupsBody(
            <LoginAgreement
              close={() => {
                loadPopupStaus(false, 'loginaggrement');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              userData={user}
              popupDetails={popupDetails?.details}
              logOutFunc={logout}
            />
          );
          setActivePopupName('loginaggrement');
          popupOpened = true;
          break;

        case 'covidPassport': //done
          setPopupWidth(550);
          setpopupsBody(
            <CovidPassPostAproAndDisap
              close={() => {
                loadPopupStaus(false, 'covidPassport');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
              userData={user}
              popupDetails={popupDetails?.details}
            />
          );
          setActivePopupName('covidPassport');
          popupOpened = true;
          break;

        case 'covidVaccinePopup': //done
          setPopupWidth(800);
          setpopupsBody(
            <Covid19Question
              close={() => {
                setLetOpenModal(false);
              }}
              onCovidPassportUpdate={() => {
                loadPopupStaus(false, 'covidVaccinePopup');
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              userData={user}
              symptom_traker_setting={
                popupDetails?.details?.symptom_traker_question
              }
              popupDetails={popupDetails?.details}
              logOutFunc={logout}
              covidVaccinQuestion={popupDetails?.details?.covid_vaccin_question}
              sndPopupData={(data: any) => setSecondPopupData(data)}
              setSecondPopupOpen={() => {
                setOpen(true), setLetOpenModal(false);
              }}
            />
          );

          setActivePopupName('covidQuestionsPopup');
          popupOpened = true;
          break;
        case 'agreement':
          setPopupWidth(isLaptop ? 1660 : 800);
          setpopupsBody(
            <SpouseAuthRegOption
              close={() => {
                loadPopupStaus(false, 'agreement');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              popupDetails={popupDetails?.details}
              userData={user}
              logOutFunc={logout}
            />
          );
          setActivePopupName('agreement');
          popupOpened = true;
          break;
        case 'event_remider_popup': //done
          setPopupWidth(550);
          setpopupsBody(
            <EventReminder
              close={() => {
                loadPopupStaus(false, 'event_remider_popup');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              popupDetails={popupDetails?.details}
              userData={user}
            />
          );
          setActivePopupName('event_remider_popup');
          popupOpened = true;
          break;
        case 'Questionnaireuser': //done
          setPopupWidth(750);
          setpopupsBody(
            <Questionnaire
              close={() => {
                loadPopupStaus(false, 'Questionnaireuser');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              popupDetails={popupDetails?.details}
              userData={user}
              logOutFunc={logout}
            />
          );
          setActivePopupName('Questionnaireuser');
          popupOpened = true;
          break;
        case 'information_popup': //done
          setPopupWidth(750);
          setpopupsBody(
            <InformationPopup
              close={() => {
                loadPopupStaus(false, 'information_popup');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              userData={user}
              popupDetails={popupDetails?.details}
            />
          );
          setActivePopupName('information_popup');
          popupOpened = true;
          break;
        case 'health_popup': //done
          setpopupsBody(
            <HealthFormPopup
              close={() => {
                loadPopupStaus(false, 'health_popup');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
              popupDetails={popupDetails?.details}
            />
          );
          setActivePopupName('health_popup');
          popupOpened = true;
          break;
        case 'activity_popup': //done
          setpopupsBody(
            <ActivityFromPopup
              close={() => {
                loadPopupStaus(false, 'activity_popup');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
              popupDetails={popupDetails?.details}
              userData={user}
            />
          );
          setActivePopupName('activity_popup');
          popupOpened = true;
          break;
        case 'reimbursement_form': //done
          setpopupsBody(
            <ReimbursementPopup
              close={() => {
                loadPopupStaus(false, 'reimbursement_form');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
              popupDetails={popupDetails?.details}
            />
          );
          setActivePopupName('reimbursement_form');
          popupOpened = true;
          break;
        case 'TokenReceivedPopup': // done
          setpopupsBody(
            <TokenReceivedChallenge
              close={() => {
                loadPopupStaus(false, 'TokenReceivedPopup');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
              popupDetails={popupDetails}
              loadPopupStaus={loadPopupStaus}
            />
          );
          setActivePopupName('TokenReceivedPopup');
          popupOpened = true;
          break;
        case 'challengeRelayRace':
          setpopupsBody(
            <RelayRaceChallenge
              close={() => {
                {
                  loadPopupStaus(false, 'challengeRelayRace');
                  setLetOpenModal(false);
                }
              }}
              userData={user}
              userOrgId={user?.org_id}
              popupDetails={popupDetails?.details}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
            />
          );

          setActivePopupName('challengeRelayRace');
          popupOpened = true;
          break;
        case 'UserServeyPopupShow': //done
          setPopupWidth(750);
          setpopupsBody(
            <SurveyPopup
              close={() => {
                loadPopupStaus(false, 'UserServeyPopupShow');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              userData={user}
              userOrgId={popupDetails?.org_id}
              popupDetails={popupDetails?.details}
              logOutFunc={logout}
              setpopupUpdate={(payload: any) => setpopupUpdate(payload)}
              sndPopupData={(data: any) => setSecondPopupData(data)}
              setSecondPopupOpen={() => {
                setOpen(true),
                  setLetOpenModal(false),
                  setPopupType('UserServeyPopupShow');
              }}
            />
          );
          setActivePopupName('UserServeyPopupShow');
          popupOpened = true;
          break;
        case 'loginpointsleaderboardpopup': //done
          setpopupsBody(
            <PointLeaderboardPopup
              close={() => {
                loadPopupStaus(false, 'loginpointsleaderboardpopup');
                setLetOpenModal(false);
              }}
              bgColor={setBgColor('var(--card-background-color)')}
              shadow={setShadow('0px 4px 12px rgba(0, 0, 0, 0.1)')}
              popupDetails={popupDetails?.details}
              userData={user}
              userOrgId={popupDetails?.org_id}
              loading={loading}
            />
          );
          setActivePopupName('loginpointsleaderboardpopup');
          popupOpened = true;
          break;
        case 'challengeMoveMore': //done
          setpopupsBody(
            <MoveMoreCompletion
              close={() => {
                {
                  loadPopupStaus(false, 'challengeMoveMore');
                  setLetOpenModal(false);
                }
              }}
              userData={user}
              userOrgId={user?.org_id}
              popupDetails={popupDetails?.details}
              bgColor={setBgColor('transparent')}
              shadow={setShadow('none')}
            />
          );
          setActivePopupName('challengeMoveMore');
          popupOpened = true;
          break;
        default:
          break;
      }
    }
    if (popupOpened) {
      setLetOpenModal(true);
    }
  };

  useEffect(() => {
    if (popupDetails && Object.keys(popupDetails).length > 0) {
      handlePopups(popupDetails);
    }
  }, [popupDetails]);

  return (
    <Fragment>
      <ComentPop
        open={open}
        UserServeyPopupShow={popupType === 'UserServeyPopupShow' ? true : false}
        handleClose={() => {
          setOpen(false),
            loadPopupStaus(
              false,
              popupType === 'UserServeyPopupShow'
                ? 'UserServeyPopupShow'
                : 'covidVaccinePopup'
            ),
            setLetOpenModal(false);
        }}
        title={
          popupType === 'UserServeyPopupShow'
            ? secondPopupData?.messagestatus === 2
              ? 'Not Approved'
              : 'Approved'
            : secondPopupData?.covid_details?.messagestatus === 2
            ? 'Not Approved'
            : 'Approved'
        }
        contentText={
          popupType === 'UserServeyPopupShow'
            ? secondPopupData?.messagetitle || secondPopupData?.message
            : secondPopupData?.covid_details?.pf_text ||
              secondPopupData?.message
        }
        contentDesc={
          popupType === 'UserServeyPopupShow'
            ? secondPopupData?.messagedis
            : secondPopupData?.covid_details?.pf_desc
        }
        content={' '}
        displayTitle={false}
      />
      {isAuthenticated &&
        checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) && (
          <GlobalModel
            width={popupWidth || 800}
            openModal={letopenModal}
            boxShadow={shadow}
            backgroundColor={bgColor || 'var(--card-background-color)'}
          >
            {popupsBody}
          </GlobalModel>
        )}
      {children}
    </Fragment>
  );
}

export default PopupModels;
