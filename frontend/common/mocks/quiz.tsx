export const questionTypeList = [
  { id: 'TrueFalse', title: 'True False' },
  { id: 'MultipleQuestion', title: 'Multiple Question' },
  { id: 'MultipleChoice', title: 'Multiple Choice' },
  { id: 'MultipleResponse', title: 'Multiple Response' },
  { id: 'MatchingDropDown', title: 'Matching Drop-Down' },
  { id: 'Hotspot', title: 'Hotspot' },
  { id: 'FillInTheBlanks', title: 'Fill In The Blanks' },
  { id: 'MatchingDragDrop', title: 'Matching Drag & Drop' },
];

export const quizCheckList = {
  trueFalseSelectAnswer: [
    { name: 'True', value: 1 },
    { name: 'False', value: 0 },
  ],
  questionsPage: [
    { name: 'Multiple Questions Per Page', value: 1 },
    { name: 'One Question Per Page', value: 0 },
    { name: 'Display By Section', value: 2 },
  ],
  allowRetakes: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  timer: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  publishResult: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  isPopup: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  isWebinar: [
    { name: 'Webinars', value: 1 },
    { name: 'External Link', value: 0 },
  ],
  scheduleCheckList: [
    {
      key: 'is_hire',
      name: 'Please click on the check box if you would like to enable the dates to shift based on each users hire date.',
      isCheck: 0,
    },
    { key: 'is_timezone', name: 'Base On User Timezone Wise.', isCheck: 0 },
  ],
};
