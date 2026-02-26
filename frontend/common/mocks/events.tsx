export const eventCheckList = {
  eventType: [
    { name: 'Internal', value: 0 },
    { name: 'External (With External Link)', value: 1 },
    { name: 'Register without selecting a specific date and time', value: 2 },
  ],
  eventSignUpOption: [
    { name: 'Single Registration', value: 0 },
    {
      name: `Single slot registration at a time. (Users can't select another slot until selected slot time is elapsed)`,
      value: 1,
    },
    {
      name: 'Multiple slot registration. (Users can sign up for another slot at anytime)',
      value: 2,
    },
  ],
  dividingIntoSlotsBy: [
    { name: 'One Timeslot', value: 1 },
    { name: 'Intervals(Minutes)', value: 2 },
    { name: 'No. of Slots', value: 3 },
  ],
  attendeePerSlot: [
    { name: 'No Limit', value: 1 },
    { name: 'Limited to', value: 2 },
  ],
  isThisRecurringEvent: [
    { name: 'Daily', value: 1 },
    { name: 'Weekly', value: 2 },
    { name: 'Bi-weekly', value: 5 },
    { name: 'Monthly', value: 3 },
    { name: 'Yearly', value: 4 },
  ],
  monthly: [
    { name: 'Date Basis', value: 1 },
    { name: 'Day Basis', value: 2 },
  ],
  eventTypeList: [
    { id: 0, name: 'Internal' },
    { id: 1, name: 'Internal (No Join Button)' },
    { id: 2, name: 'External (With External Link)' },
    { id: 3, name: 'Register without selecting a specific date and time' },
  ],
  reminderList: [
    { id: '1', name: 'Before 1 Day' },
    { id: '2', name: 'Before 2 Days' },
    { id: '3', name: 'Before 3 Days' },
    { id: '4', name: 'Before 4 Days' },
    { id: '5', name: 'Before 5 Days' },
    { id: '6', name: 'Before 6 Days' },
    { id: '7', name: 'Before 7 Days' },
    { id: '8', name: 'Before 8 Days' },
    { id: '9', name: 'Before 9 Days' },
    { id: '10', name: 'Before 10 Days' },
  ],
};

export const eventData = [
  {
    id: 1,
    title: 'Event 1',
    location: 'Location 1',
    date: '1 Jan 2024 - 31 Jan 2024',
    status: 'Registration Closed',
    CategoryId: 1, //disable button
  },
  {
    id: 2,
    title: 'Event 2',
    location: 'Location 2',
    date: '1 Jan 2024 - 31 Jan 2024',
    status: 'Join',
    CategoryId: 2,
  },
  {
    id: 3,
    title: 'Event 3',
    location: 'Location 3',
    date: '1 Jan 2024 - 31 Jan 2024',
    status: 'Going',
    CategoryId: 2, // popup button
  },
  {
    id: 4,
    title: 'Event 4',
    location: 'Location 4',
    date: '1 Jan 2024 - 31 Jan 2024',
    status: 'View More',
    CategoryId: 4, //view more button
    subEvents: [
      {
        id: 1,
        title: 'Sub Event 1',
        location: 'Location 1',
        date: '1 Jan 2024 - 31 Jan 2024',
        status: 'Registration Closed',
        CategoryId: 2, // popup button
      },
      {
        id: 2,
        title: 'Sub Event 2',
        location: 'Location 2',
        date: '1 Jan 2024 - 31 Jan 2024',
        status: 'Join',
        CategoryId: 2, // popup button
      },
    ],
  },
  {
    id: 5,
    title: 'Event 5',
    location: 'Location 5',
    date: '1 Jan 2024 - 31 Jan 2024',
    status: 'External Link',
    CategoryId: 3,
    link: 'https://www.google.com',
  },
  {
    id: 6,
    title: 'Event 6',
    location: 'Location 5',
    date: '1 Jan 2024 - 31 Jan 2024',
    status: 'View More',
    CategoryId: 4,
    subEvents: [
      {
        id: 1,
        title: 'Sub Event 3',
        location: 'Location 1',
        date: '1 Jan 2024 - 31 Jan 2024',
        status: 'Registration Closed',
        category: 2,
      },
      {
        id: 2,
        title: 'Sub Event 4',
        location: 'Location 2',
        date: '1 Jan 2024 - 31 Jan 2024',
        status: 'Join',
        category: 2,
      },
    ],
  },
];
