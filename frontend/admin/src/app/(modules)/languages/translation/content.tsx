// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';
import _mapValues from 'lodash/mapValues';
import _keyBy from 'lodash/keyBy';
import _filter from 'lodash/filter';
import _noop from 'lodash/noop';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';

// Common Components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import Table from './table';
import AddTextModal from './addTextModal';
import CommonDropDowns from './commonDropDowns';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  TRANSLATION_TEXT_VALUE_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const BoxStyled = styled(Box)`
  width: 100%;
  height: 100%;
`;

const Filters = ({ loading, selectedModuleDetails, subModulesList }: any) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [addTextModal, setAddTextModal] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState<boolean | number>(false);
  const [languagesListLoading, setLanguagesListLoading] = useState(false);
  const [subMenusList, setSubMenusList] = useState(EMPTY_ARRAY);
  const [textsList, setTextsList] = useState<any>(EMPTY_ARRAY);
  const [languagesList, setLanguagesList] = useState<any[]>(EMPTY_ARRAY);

  const [initialValues] = useState<any>({
    subMenu: NULL,
    text: NULL,
    language: NULL,
    organization: NULL,
    department: NULL,
    location: NULL,
    translate: EMPTY_ARRAY,
    upcomingActivities: NULL,
    submitForm: NULL,
    submittedForm: NULL,
    submittedFormUser: NULL,
    activity: NULL,
    question: NULL,
    ehaOrganization: NULL,
    trackerFood: NULL,
    event: NULL,
    survey: NULL,
    challenge: NULL,
    challengeActivity: NULL,
    campaign: NULL,
    campaignsCategory: NULL,
    quiz: NULL,
    quizCategory: NULL,
    video: NULL,
  });

  const getLanguages = async () => {
    setLanguagesListLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.availableLanguages?.list,
        {
          order: 'ASC',
          order_by: 'weight',
        }
      );
      if (response?.data?.success) {
        const removeEnglish = _filter(
          response?.data?.data,
          (item) => item.id !== 1
        );
        setLanguagesList(removeEnglish);
        if (_size(removeEnglish) > 0)
          formik.setFieldValue('language', removeEnglish[0] || NULL);
        setLanguagesListLoading(false);
        return removeEnglish[0] || NULL;
      }
      setLanguagesListLoading(false);
      serverErrorToast(response);
      return NULL;
    } catch (error) {
      setLanguagesListLoading(false);
      serverErrorToast(error);
      return NULL;
    }
  };

  useEffect(() => {
    getLanguages();
  }, []);

  useEffect(() => {
    const fetchLanguagesAndRefresh = async () => {
      if (subModulesList) {
        setSubMenusList(subModulesList || EMPTY_ARRAY);
        if (_size(subModulesList) > 0) {
          formik.setFieldValue('subMenu', subModulesList[0] || NULL);
          setTextList(subModulesList[0]?.type);
          let firstLanguage: any = languagesList;
          if (_isEmpty(languagesList)) {
            firstLanguage = await getLanguages();
          } else {
            firstLanguage = formik?.values?.language;
          }
          refresh(
            subModulesList[0]?.value,
            subModulesList[0]?.type,
            firstLanguage?.title
          );
        }
      }
    };
    fetchLanguagesAndRefresh();
  }, [subModulesList]);

  const getText = (type: number) =>
    ({
      1: TRANSLATION_TEXT_VALUE_TYPE.STATIC,
      2: TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC,
    }[type] ?? TRANSLATION_TEXT_VALUE_TYPE.STATIC); // default to static

  const commonDropDownsFormikFields = [
    'SurveyPopup',
    'UpcomingActivities',
    'SubmitForm',
    'SubmittedForms',
    'Assessment',
    'Activities',
    'Events',
    'Category',
    'MyChallenges',
    'Campaigns',
    'Quizzes',
    'MyPlan',
    'Media',
    'Fitnessvideos',
    'Emotionalwellbeing',
    'Department',
    'Location',
  ];

  const formikFieldMap: Record<string, string> = {
    SurveyPopup: 'surveyPopup',
    UpcomingActivities: 'upcomingActivities',
    SubmitForm: 'submitForm',
    SubmittedForms: 'submittedForm',
    Activities: 'activity',
    Events: 'event',
    Category: 'eventCategory',
    MyChallenges: 'challenge',
    Campaigns: 'campaign',
    Quizzes: 'quiz',
    MyPlan: 'plan',
    Media: 'media',
    Fitnessvideos: 'fitnessVideo',
    Emotionalwellbeing: 'emotionalWellbeing',
    Department: 'department',
    Location: 'location',
  };

  const setDefaultValues = (subMenuValue: string, values: any) => {
    if (subMenuValue === 'Assessment' && values?.organization?.id === 'hra')
      return formik?.values?.question?.id;
    if (subMenuValue === 'Assessment' && values?.organization?.id === 'eha')
      return formik?.values?.ehaOrganization?.id;
    if (subMenuValue === 'MyPlan') return formik?.values?.plan?.assign_plan?.id;
    const field = formikFieldMap[subMenuValue];
    return field ? values?.[field]?.id : UNDEFINED;
  };

  const refresh = async (
    subMenuValue?: any,
    type?: any,
    language?: any,
    orgId?: any,
    id?: any,
    subId?: any
  ) => {
    const requestIds = {
      org_id: type === 2 && orgId ? orgId : UNDEFINED,
      id:
        _includes(commonDropDownsFormikFields, subMenuValue) && type === 2
          ? id || setDefaultValues(subMenuValue, formik?.values)
          : UNDEFINED,
      sub_id: subId || UNDEFINED,
    };
    if (
      TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC === getText(type) &&
      !requestIds?.org_id &&
      !requestIds?.id &&
      !requestIds?.sub_id
    ) {
      return formik.setFieldValue('translate', EMPTY_ARRAY);
    }
    setTableLoading(true);
    const responseBody = {
      menu: [selectedModuleDetails?.menu],
      sub_menu: { [selectedModuleDetails?.menu]: [subMenuValue] },
      type: getText(type),
      language: language || 'English',
      ...requestIds,
    };
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.read,
        responseBody
      );
      if (response?.data?.success) {
        formik.setFieldValue('translate', response?.data?.data || EMPTY_ARRAY);
        setButtonLoading(false);
        return setTableLoading(false);
      }
      setButtonLoading(false);
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const setTextList = (type: number) => {
    const typeMap: any = {
      1: {
        id: 1,
        title: `${TRANSLATION_TEXT_VALUE_TYPE.STATIC} Text`,
      },
      2: {
        id: 2,
        title: `${TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC} Text`,
      },
    };

    const defaultList = [typeMap[1], typeMap[2]];
    const selected = typeMap[type] ?? typeMap[1];
    const defaultStaticText = {
      id: 1,
      title: `${TRANSLATION_TEXT_VALUE_TYPE.STATIC} Text`,
    };
    setTextsList(type === 1 || type === 2 ? [selected] : defaultList);
    formik.setFieldValue(
      'text',
      type === 1 || type === 2 ? selected : defaultStaticText // default to static
    );
  };

  const addNewText = (data: any) => {
    formik.setFieldValue('translate', [
      { type: data?.key, english: data?.value, translate: EMPTY_STRING },
      ...formik?.values?.translate,
    ]);
    const element = document.getElementById('translate-list');
    if (element) {
      element.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const excludedSubMenus = ['Nutrition', 'Activity', 'Category', 'Categories'];

  const subMenuFieldMap: Record<string, string> = {
    Nutrition: 'trackerFood.NDB_No',
    Activity: 'challengeActivity.id',
    Category: 'campaignsCategory.id',
    Categories: 'quizCategory.id',
  };

  const getExcludedSubMenuValue = (subMenuValue: string, formikValues: any) => {
    const path = subMenuFieldMap[subMenuValue];
    const value = _get(formikValues, path ?? EMPTY_STRING);
    return subMenuValue === 'Nutrition' && value
      ? String(Number(value))
      : value ?? UNDEFINED;
  };

  const getSubId = (subMenuValue: string, formikValues: any) => {
    if (subMenuValue === 'SubmittedForms')
      return formikValues?.submittedFormUser?.id;
    if (subMenuValue === 'Fitnessvideos' && formikValues?.video)
      return formikValues?.video?.id;
    return UNDEFINED;
  };

  const setValues = (values: any) => {
    const { subMenu, text, organization } = values;
    const isDynamicText =
      text?.title === `${TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC} Text`;
    const subMenuValue = subMenu?.value;
    return {
      org_id: isDynamicText
        ? _includes(excludedSubMenus, subMenuValue) &&
          !_includes(['Events'], selectedModuleDetails?.menu)
          ? getExcludedSubMenuValue(subMenuValue, values)
          : organization?.id
        : UNDEFINED,
      id:
        _includes(commonDropDownsFormikFields, subMenuValue) && isDynamicText
          ? setDefaultValues(subMenuValue, values)
          : UNDEFINED,
      sub_id: getSubId(subMenuValue, values),
    };
  };

  const autoTranslate = async () => {
    if (_isEmpty(formik?.values?.translate))
      return errorToast(
        'English word not found. Please wait a few seconds and try again, or contact the administrator if the issue persists.'
      );
    setButtonLoading(1);
    setTableLoading(true);
    try {
      const ids = setValues(formik?.values);
      const response: any = await addUpdateQuery(
        endpoints?.languages?.translation?.autoTranslation,
        {
          menu: selectedModuleDetails?.menu,
          sub_menu: formik?.values?.subMenu?.value,
          type:
            formik?.values?.text?.title ===
            `${TRANSLATION_TEXT_VALUE_TYPE.STATIC} Text`
              ? `${TRANSLATION_TEXT_VALUE_TYPE.STATIC} Text`
              : `${TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC} Text`,
          target_lang: formik?.values?.language?.title,
          ...ids,
        }
      );
      if (response?.data?.success) {
        successToast('Auto translation has been done successfully.');
        refresh(
          formik?.values?.subMenu?.value,
          formik?.values?.text?.id,
          formik?.values?.language?.title,
          ids?.org_id,
          ids?.id,
          ids?.sub_id
        );
        setButtonLoading(false);
        return setTableLoading(false);
      }
      setButtonLoading(false);
      setTableLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      if (_isEmpty(values?.translate))
        return errorToast(
          'English word not found. Please wait a few seconds and try again, or contact the administrator if the issue persists.'
        );
      setButtonLoading(2);
      try {
        const createObject = _mapValues(
          _keyBy(values?.translate, 'type'),
          'translate'
        );
        const ids = setValues(values);
        const response: any = await addUpdateQuery(
          endpoints?.languages?.translation?.create,
          {
            menu: selectedModuleDetails?.menu,
            sub_menu: values?.subMenu?.value,
            type:
              values?.text?.title ===
              `${TRANSLATION_TEXT_VALUE_TYPE.STATIC} Text`
                ? `${TRANSLATION_TEXT_VALUE_TYPE.STATIC} Text`
                : `${TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC} Text`,
            target_lang: values?.language?.title,
            ...ids,
            file: JSON.stringify(createObject),
          }
        );
        if (response?.data?.success) {
          successToast('Translations has been saved successfully.');
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const tableLayout = () => {
    const { organization, text, subMenu, question } = formik?.values || {};

    const isHRA = organization?.id === 'hra';
    const isEHA = organization?.id === 'eha';
    const isText2 = text?.id === 2;
    const isAssessment = subMenu?.value === 'Assessment';

    let activeTable: string | null = NULL;

    if (subMenu?.value === 'CovidPopup' && isText2) {
      activeTable = 'covidPopup';
    } else if (subMenu?.value === 'SurveyPopup' && isText2) {
      activeTable = 'surveyPopup';
    } else if (
      isHRA &&
      isText2 &&
      isAssessment &&
      _includes(['1', '2', '3', '4', '5'], question?.id)
    ) {
      activeTable = 'questionnaire';
    } else if (
      isHRA &&
      isText2 &&
      isAssessment &&
      _includes(['assessment_text'], question?.id)
    ) {
      activeTable = 'assessmentText';
    } else if (
      isHRA &&
      isText2 &&
      isAssessment &&
      _includes(['biometrocs_text'], question?.id)
    ) {
      activeTable = 'biometricsText';
    } else if (isEHA && isText2) {
      activeTable = 'eha';
    } else if (subMenu?.value === 'Nutrition' && isText2) {
      activeTable = 'nutrition';
    } else if (subMenu?.value === 'MyChallenges' && isText2) {
      activeTable = 'myChallenges';
    } else if (subMenu?.value === 'Campaigns' && isText2) {
      activeTable = 'campaign';
    } else if (subMenu?.value === 'Quizzes' && isText2) {
      activeTable = 'quizzes';
    } else if (subMenu?.value === 'MyPlan' && isText2) {
      activeTable = 'myPlan';
    } else if (subMenu?.value === 'Media' && isText2) {
      activeTable = 'media';
    } else if (subMenu?.value === 'Emotionalwellbeing' && isText2) {
      activeTable = 'emotionalWellbeing';
    } else if (subMenu?.value === 'QuickLink' && isText2) {
      activeTable = 'folderQuickLink';
    }
    return activeTable;
  };

  const isCampaignMenu =
    selectedModuleDetails?.menu === 'Campaign' &&
    formik?.values?.subMenu?.value === 'Category';

  const commonDropDownGridSize =
    !isCampaignMenu &&
    _includes(commonDropDownsFormikFields, formik?.values?.subMenu?.value);

  return (
    <BoxStyled>
      <AddTextModal
        openModal={addTextModal}
        toggle={() => setAddTextModal(!addTextModal)}
        menu={selectedModuleDetails?.menu}
        subMenu={formik?.values?.subMenu?.value}
        language={formik?.values?.language?.title}
        addNewText={addNewText}
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={2} marginBottom={3.7}>
          <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
            <Typography variant='h2'>Translation</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 10, lg: 10 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <SelectBox
                list={subMenusList}
                formik={formik}
                name='subMenu'
                placeHolder='-Select-'
                optionKey='menu'
                onChange={(value: any) => {
                  setTextList(value?.type);
                  refresh(
                    value?.value,
                    value?.type,
                    formik?.values?.language?.title
                  );
                }}
                loading={loading}
                width={182}
                disableClearable
              />
            </Box>
            <Box>
              <SelectBox
                list={textsList}
                formik={formik}
                name='text'
                placeHolder='-Select-'
                optionKey='title'
                onChange={(value: any) =>
                  refresh(
                    formik?.values?.subMenu?.value,
                    value?.id,
                    formik?.values?.language?.title
                  )
                }
                loading={loading}
                width={182}
                disableClearable
              />
            </Box>
            <Box>
              <SelectBox
                list={languagesList}
                formik={formik}
                name='language'
                placeHolder='-Select-'
                optionKey='title'
                onChange={(value: any) => {
                  const ids = setValues(formik?.values);
                  refresh(
                    formik?.values?.subMenu?.value,
                    formik?.values?.text?.id,
                    value?.title,
                    ids?.org_id,
                    ids?.id,
                    ids?.sub_id
                  );
                }}
                loading={languagesListLoading}
                width={182}
                disableClearable
              />
            </Box>
            {formik?.values?.text?.id === 1 && (
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Add Text'
                  onClick={() => setAddTextModal(!addTextModal)}
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  width={100}
                />
              </Box>
            )}
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Auto Translate'
                onClick={autoTranslate}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading === 1}
                width={140}
              />
            </Box>
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Save'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading === 2}
                width={75}
              />
            </Box>
          </Grid>
        </Grid>
        {formik?.values?.text?.title ===
          `${TRANSLATION_TEXT_VALUE_TYPE.DYNAMIC} Text` && (
          <Grid container alignItems='center' spacing={1.3} marginBottom={3.7}>
            <Grid
              size={{
                xs: 12,
                sm: 12,
                md: 12,
                lg: 12,
                // md: commonDropDownGridSize ? 8 : 6,
                // lg: commonDropDownGridSize ? 8 : 6,
              }}
            >
              <Stack direction='row' gap={2}>
                <CommonDropDowns
                  excludedSubMenus={excludedSubMenus}
                  currentSidebarMenu={selectedModuleDetails?.menu}
                  formik={formik}
                  refresh={refresh}
                />
              </Stack>
            </Grid>
            {/* <Grid
              size={{
                xs: 12,
                sm: 12,
                md: commonDropDownGridSize ? 4 : 6,
                lg: commonDropDownGridSize ? 4 : 6,
              }}
              sx={StatusSectionStyled}
            >
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Refresh Data'
                onClick={() => {
                  setButtonLoading(3);
                  refresh(
                    formik?.values?.subMenu?.value,
                    formik?.values?.text?.id,
                    formik?.values?.language?.title,
                    formik?.values?.organization?.id
                  );
                }}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading === 3}
                width={130}
              />
            </Grid> */}
          </Grid>
        )}
        <Table
          formik={formik}
          loading={tableLoading}
          refresh={_noop}
          activeTable={tableLayout()}
        />
      </Form>
    </BoxStyled>
  );
};

export default Filters;
