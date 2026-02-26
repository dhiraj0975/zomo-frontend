import React from 'react';

// Icons
import {
  ReactionSvg1,
  ReactionSvg2,
  ReactionSvg3,
  ReactionSvg4,
  ReactionSvg5,
  ReactionSvg6,
} from '../icons/chatSvg';
import {
  CoachIcon,
  HealthCheckupProgramIcon,
  QuickLinkIcon,
  ActivityTrackerIcon,
  ReimbursementsIcon,
  ActivityIcon,
  QuestionsIcon,
  ChallengesIcon,
  EmotionalWellBeingIcon,
  FitnessVideosIcon,
  TrackersIcon,
  BiometricResultsIcon,
  EventIcon,
  MyPlanIcon,
  DocterSvg,
  DashboardIcon,
  TobaccoSvg,
  HealthScreeningSVG,
} from '../icons/activity';

export const translationAssessmentsList = [
  { id: 'hra', title: 'HRA' },
  { id: 'eha', title: 'EHA' },
];

export const formCustomizationTypeList = [
  { id: 1, title: 'Physician Visit Form' },
  { id: 2, title: 'Dental Visit Form' },
  { id: 3, title: 'Optometry/ Ophthalmology Visit Form' },
  { id: 5, title: 'Biometric Screening Form' },
  { id: 6, title: 'Age/Gender Preventive Screening Form' },
];

export const frequencyType = [
  { id: 'D', title: 'Daily' },
  { id: 'W', title: 'Weekly' },
  { id: 'M', title: 'Monthly' },
  { id: 'Y', title: 'Yearly' },
  { id: 'U', title: 'Unlimited' },
];

export const openType = [
  { id: 0, title: 'Default' },
  { id: 4, title: 'Popup Without Link' },
  { id: 1, title: 'Popup With Internal Link' },
  { id: 5, title: 'Popup With External Link' },
  { id: 2, title: 'Internal Link' },
  { id: 3, title: 'External Link' },
];

export const optionsFrequencyType = [
  { id: 'OY', title: 'Once Per Year' },
  { id: 'TY', title: 'Twice Per Year' },
];

export const countryList = [
  { id: 'United States', name: 'United States' },
  { id: 'Canada', name: 'Canada' },
];

export const importRequestUserSearchByList = [
  { id: 1, title: 'Organization Name' },
];

export const statusList = [
  { id: 2, title: 'All' },
  { id: 1, title: 'Active' },
  { id: 0, title: 'Inactive' },
];

export const importRequestStatusList = [
  { id: 2, title: 'All' },
  { id: 1, title: 'Completed' },
  { id: 0, title: 'In progress' },
];

export const approvalsList = [
  { id: 2, title: 'All' },
  { id: 1, title: 'Auto' },
  { id: 0, title: 'Manual' },
];

export const commonStatusList = [
  { id: 3, title: 'All' },
  { id: 1, title: 'Approved' },
  { id: 0, title: 'Pending' },
  { id: 2, title: 'Decline' },
];

export const eligibilitySettingList = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Eligible' },
  { id: 2, name: 'Not Eligible' },
  { id: 7, name: 'All User' },
  { id: 8, name: 'All Spouse' },
  { id: 3, name: 'Eligible Users' },
  { id: 4, name: 'Not Eligible Users' },
  { id: 5, name: 'Eligible Spouse' },
  { id: 6, name: 'Not Eligible Spouse' },
];

export const templatesTypeList = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Regular' },
  { id: 2, name: 'System Messages' },
  { id: 3, name: 'Challenge' },
  { id: 4, name: 'Incentive' },
  { id: 5, name: 'Quiz' },
  { id: 6, name: 'Event' },
  { id: 7, name: 'Common Challenge' },
];

export const statusOptions = [
  { id: 'all', value: 'All' },
  { id: '0', value: 'Pending' },
  { id: '1', value: 'Approved' },
  { id: '2', value: 'Not Approved' },
];

export const healthFromStatusOptions = [
  { id: '0', value: 'All' },
  { id: '1', value: 'Pending' },
  { id: '2', value: 'Approved' },
  { id: '3', value: 'Declined' },
];

export const pageLimitList: any[] = [
  { id: 10, name: '10' },
  { id: 25, name: '25' },
  { id: 50, name: '50' },
  { id: 100, name: '100' },
];

export const eligibilityList: any[] = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Eligible' },
  { id: 2, name: 'Not Eligible' },
  { id: 3, name: 'Eligible Users' },
  { id: 4, name: 'Not Eligible Users' },
  { id: 5, name: 'Eligible Spouse' },
  { id: 6, name: 'Not Eligible Spouse' },
];

export const visibilitySearchByList = [
  { id: 'all', name: 'All' },
  { id: 0, name: 'Global' },
  { id: 1, name: 'Organization Specific' },
];

export const visibilityList: any[] = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Department' },
  { id: 2, name: 'Location' },
];

export const yesNo: any = [
  { name: 'Yes', value: 'Yes' },
  { name: 'No', value: 'No' },
];

export const searchByList = {
  userSearchByList: [
    { id: 'user_id', name: 'User Id' },
    { id: 'username', name: 'User Name' },
    { id: 'full_name', name: 'Full Name' },
  ],
  surveySearchByList: [
    { id: 1, name: 'Active' },
    { id: 0, name: 'Deactive' },
  ],
};

export const chatReactionData = [
  { id: 'reac-1', reaction: <ReactionSvg1 /> },
  { id: 'reac-2', reaction: <ReactionSvg2 /> },
  { id: 'reac-3', reaction: <ReactionSvg3 /> },
  { id: 'reac-4', reaction: <ReactionSvg4 /> },
  { id: 'reac-5', reaction: <ReactionSvg5 /> },
  { id: 'blank', reaction: '' },
  { id: 'reac-6', reaction: <ReactionSvg6 /> },
];

export const mediaCheckLists = {
  LayoutTypeRadio: [
    { value: 0, name: 'Block Layout' },
    { value: 1, name: 'Tab Layout' },
    { value: 2, name: 'Left Layout' },
  ],
  displayTypeRadio: [
    { value: 0, name: 'Block' },
    { value: 1, name: 'Video' },
    { value: 2, name: 'Document' },
  ],
  displayTypeList: [
    { value: 0, name: 'Image' },
    { value: 1, name: 'Video' },
    { value: 2, name: 'Document' },
  ],
};

export const nutritionMealTime = [
  { id: '1', title: 'Breakfast' },
  { id: '2', title: 'Morning Snack' },
  { id: '3', title: 'Lunch' },
  { id: '4', title: 'Afternoon Snack' },
  { id: '5', title: 'Dinner' },
  { id: '7', title: 'Anytime' },
];

export const questionTypeList: any[] = [
  { id: 'TrueFalse', title: 'True False' },
  { id: 'MultipleQuestion', title: 'Multiple Question' },
  { id: 'MultipleChoice', title: 'Multiple Choice' },
  { id: 'MultipleResponse', title: 'Multiple Response' },
  { id: 'MatchingDropDown', title: 'Matching Drop-Down' },
  { id: 'Hotspot', title: 'Hotspot' },
  { id: 'FillInTheBlanks', title: 'Fill In The Blanks' },
  { id: 'MatchingDragDrop', title: 'Matching Drag & Drop' },
];

export const stepsList = [
  { id: 'steps', value: 'Steps' },
  { id: 'meters', value: 'Meters' },
  { id: 'km', value: 'Kilometers' },
  { id: 'mile', value: 'Miles' },
  { id: 'yards', value: 'Yards' },
];

export const timeFormate = [
  { id: 'am', title: 'AM', value: 'AM' },
  { id: 'pm', title: 'PM', value: 'PM' },
];

export const trackersMeasurement = [
  { value: 1, name: 'Imperial (lb/inch)' },
  { value: 2, name: 'Metric (kg/cm)' },
];

export const categoryIconMap: any = {
  1: HealthCheckupProgramIcon,
  2: TrackersIcon,
  3: FitnessVideosIcon,
  4: CoachIcon,
  5: BiometricResultsIcon,
  6: HealthScreeningSVG,
  7: TobaccoSvg,
  8: ChallengesIcon,
  9: DashboardIcon,
  10: HealthScreeningSVG,
  20: DocterSvg,
  21: EventIcon,
  36: QuestionsIcon,
  40: ActivityTrackerIcon,
  43: QuickLinkIcon,
  54: EmotionalWellBeingIcon,
  57: MyPlanIcon,
  58: FitnessVideosIcon,
  66: MyPlanIcon,
  67: MyPlanIcon,
  68: DocterSvg,
  71: FitnessVideosIcon,
  74: FitnessVideosIcon,
  75: EmotionalWellBeingIcon,
  77: EventIcon,
  78: EventIcon,
  79: ChallengesIcon,
  82: ReimbursementsIcon,
  83: ActivityIcon,
  85: DocterSvg,
  91: DocterSvg,
};
