// Utils
import { EMPTY_STRING, NULL } from '../constants/defaults';

export const challengeTypeList = [
  { id: 'Football', title: 'Fantasy Football', activityId: 21 },
  { id: 'Weight_progress', title: 'Weight Loss', activityId: 21 },
];

export const challengeType = [
  { id: 'B', title: 'Biometric Results Challenge' },
  { id: 'A', title: 'Activity Challenge' },
  { id: 'H', title: 'Healthy Habits' },
  { id: 'E', title: 'External Link Challenge' },
  { id: 'R', title: 'Recipe Challenge' },
];

export const activityChallengeTypeList = [
  { id: 'Olympics', title: 'Olympics', activityId: 7 },
  { id: 'Fitness', title: 'Fitness', activityId: 7 },
  { id: 'Hydrate', title: 'Hydrate', activityId: 10 },
  { id: 'Sleep_Tracking', title: 'Sleep Tracking', activityId: 2535 },
  { id: 'Football_step', title: 'Fantasy Football', activityId: 11 },
  { id: 'Trek_step', title: 'Trek Layout', activityId: 11 },
  { id: 'Move_more', title: 'Move More', activityId: 11 },
  {
    id: 'Random_Acts_of_Kindness',
    title: 'Acts of Kindness Challenge',
    activityId: 11,
  },
  { id: 'Relay_race', title: 'Virtual Relay Race', activityId: 11 },
  { id: 'Mile_layout', title: 'Mile Layout', activityId: 11 },
];

export const challengeStatus = [
  { id: 'All', title: 'All Challenges' },
  { id: 1, title: 'Active Challenges' },
  { id: 0, title: 'Inactive Challenges' },
];

export const healthyHabitList = [
  { id: 'Normal', title: 'Week Layout' },
  { id: 'Bingo_layout', title: 'Bingo Layout' },
  {
    id: 'Healthy_habit_activity_layout',
    title: 'Activity Layout',
  },
];

export const challengeIcons = [
  { id: 1, icon: '/images/challenge_icons/sleep_challenge.png' },
  { id: 2, icon: '/images/challenge_icons/step_challenge.png' },
  { id: 3, icon: '/images/challenge_icons/steps_challenge.png' },
  { id: 4, icon: '/images/challenge_icons/stress_less.png' },
  { id: 5, icon: '/images/challenge_icons/team_step_challenge.png' },
  { id: 6, icon: '/images/challenge_icons/trek_layout_challenge.png' },
  {
    id: 7,
    icon: '/images/challenge_icons/trek_layout_commitment_challenge.png',
  },
  { id: 8, icon: '/images/challenge_icons/visit_the_world.png' },
  { id: 9, icon: '/images/challenge_icons/biked_miles_challenge.png' },
  { id: 10, icon: '/images/challenge_icons/bingo_challenge.png' },
  { id: 11, icon: '/images/challenge_icons/biometric_football.png' },
  { id: 12, icon: '/images/challenge_icons/internal_challenge.png' },
  { id: 13, icon: '/images/challenge_icons/fitness_challenge.png' },
  { id: 14, icon: '/images/challenge_icons/football_3step.png' },
  { id: 15, icon: '/images/challenge_icons/healthy_eating_abc.png' },
  { id: 16, icon: '/images/challenge_icons/healthy_habit.png' },
  { id: 17, icon: '/images/challenge_icons/holiday_maintain_dont_gain.png' },
  { id: 18, icon: '/images/challenge_icons/hydrate_challenge.png' },
  { id: 19, icon: '/images/challenge_icons/hydrate_team_challenge.png' },
  { id: 20, icon: '/images/challenge_icons/move_more_challenge.png' },
  { id: 21, icon: '/images/challenge_icons/nourish_your_body.png' },
  { id: 22, icon: '/images/challenge_icons/olympics_challenge.png' },
  { id: 23, icon: '/images/challenge_icons/pay_it_forward.png' },
  {
    id: 24,
    icon: '/images/challenge_icons/random_act_of_kindness_challenge.png',
  },
  { id: 25, icon: '/images/challenge_icons/recipe_challenge.png' },
  { id: 26, icon: '/images/challenge_icons/relay_race_challenge.png' },
  { id: 27, icon: '/images/challenge_icons/weight_progress_team.png' },
];

export const challengeButtonStatus = [
  { id: 1, name: 'Today' },
  { id: 2, name: 'Total Challenge' },
];
export const challengeNoTodayButtonStatus = [
  { id: 2, name: 'Total Challenge' },
];

export const recipeTypeList: any = [
  { id: 1, title: 'Breakfast' },
  { id: 2, title: 'Lunch' },
  { id: 3, title: 'Dinner' },
  { id: 4, title: 'Appetizer' },
  { id: 5, title: 'Dessert' },
  { id: 6, title: 'Snack' },
  { id: 7, title: 'Drink' },
  { id: 8, title: 'Other' },
];

export const activityFeedList = [
  { value: 15, name: 'Walking' },
  { value: 16, name: 'Running' },
  { value: 18, name: 'Swimming' },
  { value: 17, name: 'Cycling' },
];

export const challengeCheckList = {
  yesNo: [
    { name: 'Yes', value: 'Yes' },
    { name: 'No', value: 'No' },
  ],
  join_team_status: [
    { value: 0, name: 'Yes' },
    { value: 1, name: 'No' },
  ],
  group_status: [
    { value: 1, name: 'Yes' },
    { value: 0, name: 'No' },
  ],
  streak_setting: [
    { value: 1, name: 'Yes' },
    { value: 0, name: 'No' },
  ],
  team: [
    { value: 1, name: 'Yes' },
    { value: 2, name: 'No' },
  ],
  individualmeetgoal: [
    { value: 'yes', name: 'Yes' },
    { value: 'no', name: 'No' },
  ],
  linkType: [
    { name: 'External', value: 0 },
    { name: 'Internal', value: 1 },
  ],
  numeric: [
    { name: 'Less Than', value: '<' },
    { name: 'Greater Than', value: '>' },
    { name: 'Equal To', value: '==' },
    { name: 'Between X and Y', value: 'between' },
  ],
  whoToChallege: [
    { id: 'indi', name: 'Select Individuals' },
    { id: 'entorg', name: 'My Entire Organization' },
    { id: 'specdepart', name: 'Specific Department(s)' },
    { id: 'speclocation', name: 'Specific Location(s)' },
  ],
  rank_type: [
    { id: 'average_steps', name: 'Avg. Steps' },
    { id: 'real_steps', name: 'Real Steps' },
    { id: 'touchdown', name: 'Touchdown' },
  ],
  countstepswith: [
    { value: 'realstep', name: 'Device Based Steps Only (Fitbit etc)' },
    {
      value: 'both',
      name: 'Manually Entered Or Device Based Steps (Fitbit etc)',
    },
  ],
  ft_average_per_week: [
    { value: 1, name: 'Avg. Count Per Weeks' },
    { value: 0, name: 'Individual Count 50 Yard Per Weeks' },
    { value: 2, name: 'Check Point Wise' },
  ],
  checkpointstep_type: [
    { value: 0, name: 'Normal Steps' },
    { value: 1, name: 'Cumulative Steps' },
  ],
  checkpointtype: [
    { id: 'miles', name: 'Miles' },
    { id: 'steps', name: 'Steps' },
  ],
  team_created_from: [
    { value: 0, name: 'Organization Admin Side' },
    { value: 1, name: 'User Side' },
  ],
  group_order: [
    { value: 0, name: 'By Avg. Steps Per Person' },
    { value: 1, name: 'By Number Of Participants' },
  ],
  hydrate_group_order: [
    { value: 0, name: 'By Avg. OZ Per Person' },
    { value: 1, name: 'By Number Of Participants' },
  ],
  miles_group_order: [
    { value: 0, name: 'By Avg. Miles Per Person' },
    { value: 1, name: 'By Number Of Participants' },
  ],
  weight_group_order: [
    { value: 0, name: 'By Avg. Weight Loss Per Person' },
    { value: 1, name: 'By Number Of Participants' },
  ],
  sleep_group_order: [
    { value: 0, name: 'By Avg. Sleep Per Person' },
    { value: 1, name: 'By Number Of Participants' },
  ],
  teamproctype: [{ value: 1, name: 'Free Registration and Team Creation' }],
  tr_goaltype: [
    { value: 1, name: 'Daily Goal' },
    { value: 2, name: 'Multiple Commitment Levels' },
  ],
  yardfrequency: [
    { value: 'daily', name: 'Daily' },
    { value: 'weekly', name: 'Weekly' },
    { value: 'monthly', name: 'Monthly' },
  ],
  move_more_rank_type: [
    { id: 'real_steps', name: 'Total Steps' },
    { id: 'average_steps', name: 'Avg. Steps' },
  ],
  move_more_tr_goaltype: [
    { value: 0, name: 'First Week Wise' },
    { value: 1, name: 'Previous Week Wise' },
  ],
  move_more_display: [
    { value: 0, name: 'Week Only' },
    { value: 1, name: 'Locations Only' },
    { value: 2, name: 'Week & Locations' },
  ],
  move_more_goal_type: [
    { id: 0, name: 'Percentage' },
    { id: 1, name: 'Steps' },
  ],
  race_type: [{ id: 3, name: 'Time Elapsed' }],
  race_rank_type: [{ id: 'real_steps', name: 'Real steps' }],
  random_requirement_base_on: [
    { value: 0, name: 'Tokens Given' },
    { value: 1, name: 'Tokens Earned' },
  ],
  goal_base_on: [
    { value: 0, name: 'Total Token' },
    { value: 1, name: 'Avg. Token' },
  ],
  goalbasefrquency: [
    { value: 0, name: 'Daily' },
    { value: 1, name: 'Weekly' },
    { value: 2, name: 'Monthly' },
  ],
  miles_rank_type: [
    { id: 'average_steps', name: 'Avg. Miles' },
    { id: 'real_steps', name: 'Real Miles' },
  ],
  is_nolimit: [
    { id: 0, name: 'Days' },
    { id: 1, name: 'Activities' },
  ],
  healthy_totalgoaltype: [
    { id: 'miles', name: 'Miles' },
    { id: 'points', name: 'Points' },
  ],
  activity_type: [
    { id: 0, name: 'Miles' },
    { id: 1, name: 'Points' },
  ],
  frequency: [
    { value: 0, name: 'Daily' },
    { value: 1, name: 'Weekly' },
    { value: 2, name: 'Monthly' },
    { value: 3, name: 'Yearly' },
  ],
  accessibility: [
    { value: 0, name: 'All' },
    { value: 1, name: 'Only Current' },
    { value: 2, name: 'Current & Backward' },
    { value: 3, name: 'Current & Forward' },
  ],
  bingo_frequency: [
    { value: 'unlimited', name: 'Unlimited' },
    { value: 'daily', name: 'Daily' },
    { value: 'weekly', name: 'Weekly' },
    { value: 'monthly', name: 'Monthly' },
  ],
  weekStepsMockData: [
    {
      week_steps: 0,
      days_week: 0,
      week_no: 1,
    },
  ],
  locationMockData: [
    {
      park_name: EMPTY_STRING,
      steps: NULL,
      order_by: NULL,
      image: [],
      info: EMPTY_STRING,
      website: EMPTY_STRING,
      map: EMPTY_STRING,
      corner: NULL,
    },
  ],
  difficulty_type: [
    { value: 1, name: 'Easy' },
    { value: 2, name: 'Medium' },
    { value: 3, name: 'Hard' },
  ],
  difficulty_setting: [
    { value: 1, name: 'Yes' },
    { value: 0, name: 'No' },
  ],
  tags_setting: [
    { value: 1, name: 'Yes' },
    { value: 0, name: 'No' },
  ],
  tags_list: [
    { id: 0, labels: 'Recipe' },
    { id: 1, labels: 'Healthy Eating' },
    { id: 2, labels: 'Weight Loss' },
    { id: 3, labels: 'Nutrition' },
    { id: 4, labels: 'Wellness' },
    { id: 5, labels: 'Fitness' },
    { id: 6, labels: 'Hydration' },
    { id: 7, labels: 'Sleep' },
    { id: 8, labels: 'Stress Management' },
    { id: 9, labels: 'Mental Health' },
    { id: 10, labels: 'Physical Activity' },
  ],
};
