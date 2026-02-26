export const activityTrackerReviewSearchByList = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'ID' },
  { id: 'title', name: 'Title' },
  { id: 'name', name: 'Name' },
  { id: 'activities', name: 'Activities' },
];

export const activityTrackerSearchByList = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'ID' },
  { id: 'activities', name: 'Activities' },
  { id: 'activity_type', name: 'Activity Type' },
];

export const activityTrackerCheckList = {
  activityDate: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  attachments: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  approval: [
    { name: 'Manual', value: 0 },
    { name: 'Auto', value: 1 },
  ],
  createForm: [
    { key: 'attachment_req', name: 'Attachment Required', isCheck: 0 },
    {
      key: 'multiple_selection',
      name: 'Allow multiple submission of single activities',
      isCheck: 0,
    },
  ],
  category: [
    { key: 'qty_req', name: 'Quantity Required', isCheck: 0 },
    { key: 'reqby_usr', name: 'Required By User', isCheck: 0 },
    { key: 'reqby_spouse', name: 'Required By Spouse', isCheck: 0 },
    {
      key: 'max_freto_earn_point',
      name: 'Max Frequency To Earn Points',
      isCheck: 0,
    },
    { key: 'point_for_each', name: 'Points For Each', isCheck: 0 },
    { key: 'max_point_per_cham', name: 'Max Points Per Campaign', isCheck: 0 },
  ],
};
