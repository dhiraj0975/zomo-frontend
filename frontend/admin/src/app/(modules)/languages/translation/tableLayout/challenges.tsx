// Libraries
import { useState, useEffect, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import _isEmpty from 'lodash/isEmpty';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_ARRAY, EMPTY_FIELD } from '@common/constants/defaults';

const parseLastId = (type: string) => type.match(/_(\d+)$/)?.[1];

const Challenges = ({ data, formik }: any) => {
  const {
    challengeDetails,
    healthActivity,
    healthActivityKeys,
    healthActivityTabsList,
    fitnessActivity,
    fitnessActivityKeys,
    fitnessActivityTabsList,
    groups,
    groupKeys,
    groupTabsList,
    teams,
    teamKeys,
    teamTabsList,
    weeks,
    weekKeys,
    weekTabsList,
    days,
    cards,
    cardKeys,
    cardTabsList,
    squares,
    squareKeys,
    squareTabsList,
  } = useMemo(() => {
    let challengeData: any = [];
    let healthActivityData: any = {};
    let fitnessActivityData: any = {};
    let groupData: any = {};
    let teamData: any = {};
    let weekData: any = {};
    let dayData: any = {};
    let cardData: any = {};
    let squareData: any = {};

    data.forEach((item: any) => {
      if (
        item.type.startsWith('challenge_name') ||
        item.type.startsWith('challenge_desc')
      ) {
        challengeData.push(item);
      }
      if (
        item.type.startsWith('custom_cname') ||
        item.type.startsWith('custom_desc') ||
        item.type.startsWith('agreement_name') ||
        item.type.startsWith('custom_info_button') ||
        item.type.startsWith('custom_website_button') ||
        item.type.startsWith('custom_map_button') ||
        item.type.startsWith('custom_image_button')
      ) {
        challengeData.push(item);
      } else if (item.type.startsWith('healactivity_name')) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (healthActivityData[tabId] ??= { options: [] }).options.push(item);
      } else if (
        item.type.startsWith('fitness_activity_alphabet') ||
        item.type.startsWith('fitness_activity_name') ||
        item.type.startsWith('fitness_activity_suggestion')
      ) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (fitnessActivityData[tabId] ??= { options: [] }).options.push(item);
      } else if (item.type.startsWith('group_name')) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (groupData[tabId] ??= { options: [] }).options.push(item);
      } else if (item.type.startsWith('team_name')) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (teamData[tabId] ??= { options: [] }).options.push(item);
      } else if (
        item.type.startsWith('week_activity') ||
        item.type.startsWith('week_activity_description') ||
        item.type.startsWith('week_description') ||
        item.type.startsWith('week_tabmanual')
      ) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (weekData[tabId] ??= { options: [] }).options.push(item);
      } else if (
        item.type.startsWith('week_days_activity_name') ||
        item.type.startsWith('week_days_activity_description') ||
        item.type.startsWith('week_days_description')
      ) {
        const weekId = item.type.match(/\d+/g)?.[1];
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        if (tabId) {
          (dayData[weekId] ??= {})[tabId] ??= { options: [] };
          dayData[weekId][tabId].options.push(item);
        }
      } else if (
        item.type.startsWith('card_name') ||
        item.type.startsWith('card_description')
      ) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (cardData[tabId] ??= { options: [] }).options.push(item);
      } else if (
        item.type.startsWith('square_name') ||
        item.type.startsWith('square_description')
      ) {
        const tabId = parseLastId(item.type);
        if (!tabId) return;
        (squareData[tabId] ??= { options: [] }).options.push(item);
      }
    });

    const healthActivityKeys = _sortBy(_keys(healthActivityData), _toNumber);
    const healthActivityTabsList = _map(
      healthActivityKeys,
      (value: any, index: number) => ({
        value: _toNumber(value),
        label: `Health Activity ${index + 1}`,
      })
    );

    const fitnessActivityKeys = _sortBy(_keys(fitnessActivityData), _toNumber);
    const fitnessActivityTabsList = _map(
      fitnessActivityKeys,
      (value: any, index: number) => ({
        value: _toNumber(value),
        label: `Activity ${index + 1}`,
      })
    );

    const groupKeys = _sortBy(_keys(groupData), _toNumber);
    const groupTabsList = _map(groupKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Group ${index + 1}`,
    }));

    const teamKeys = _sortBy(_keys(teamData), _toNumber);
    const teamTabsList = _map(teamKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Team ${index + 1}`,
    }));

    const weekKeys = _sortBy(_keys(weekData), _toNumber);
    const weekTabsList = _map(weekKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Week ${index + 1}`,
    }));

    const cardKeys = _sortBy(_keys(cardData), _toNumber);
    const cardTabsList = _map(cardKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Card ${index + 1}`,
    }));

    const squareKeys = _sortBy(_keys(squareData), _toNumber);
    const squareTabsList = _map(squareKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Square ${index + 1}`,
    }));

    return {
      challengeDetails: challengeData,
      healthActivity: healthActivityData,
      healthActivityKeys,
      healthActivityTabsList,
      fitnessActivity: fitnessActivityData,
      fitnessActivityKeys,
      fitnessActivityTabsList,
      groups: groupData,
      groupKeys,
      groupTabsList,
      teams: teamData,
      teamKeys,
      teamTabsList,
      weeks: weekData,
      weekKeys,
      weekTabsList,
      days: dayData,
      cards: cardData,
      cardKeys,
      cardTabsList,
      squares: squareData,
      squareKeys,
      squareTabsList,
    };
  }, [data]);

  const [healthActivityTab, setHealthActivityTab] = useState(
    healthActivityKeys.length > 0 ? _toNumber(_head(healthActivityKeys)) : 0
  );
  const [fitnessActivityTab, setFitnessActivityTab] = useState(
    fitnessActivityKeys.length > 0 ? _toNumber(_head(fitnessActivityKeys)) : 0
  );
  const [groupTab, setGroupTab] = useState(
    groupKeys.length > 0 ? _toNumber(_head(groupKeys)) : 0
  );
  const [teamTab, setTeamTab] = useState(
    teamKeys.length > 0 ? _toNumber(_head(teamKeys)) : 0
  );
  const [weekTab, setWeekTab] = useState(
    weekKeys.length > 0 ? _toNumber(_head(weekKeys)) : 0
  );
  const [dayTabsList, setDayTabsList] = useState<any>(EMPTY_ARRAY);
  const [dayTab, setDayTab] = useState(0);
  const [cardTab, setCardTab] = useState(
    cardKeys.length > 0 ? _toNumber(_head(cardKeys)) : 0
  );
  const [squareTab, setSquareTab] = useState(
    squareKeys.length > 0 ? _toNumber(_head(squareKeys)) : 0
  );

  useEffect(() => {
    setDayTabsList(
      _map(_keys(days[weekTab] ?? {}), (value: any, index: number) => ({
        value: _toNumber(value),
        label: `Day ${index + 1}`,
      }))
    );
    setDayTab(
      days[weekTab] && !_isEmpty(_keys(days[weekTab]))
        ? _toNumber(_head(_keys(days[weekTab])))
        : 0
    );
  }, [weekTab]);

  const fitnessActivityTitles: Record<string, string> = {
    fitness_activity_alphabet: 'Alphabet',
    fitness_activity_name: 'Activity Name',
    fitness_activity_suggestion: 'Suggestion',
  };

  const challengeTitles: Record<string, string> = {
    challenge_name: 'Challenge Name',
    challenge_desc: 'Challenge Description',
    custom_cname: 'Custom Challenge Name',
    custom_desc: 'Custom Challenge Description',
    agreement_name: 'Agreement Description',
    custom_info_button: 'Info Button',
    custom_website_button: 'Website Button',
    custom_map_button: 'Map Button',
    custom_image_button: 'Image Button',
  };

  const weekDayTitles: Record<string, string> = {
    week_activity_name: 'Activity Name',
    week_activity_description: 'Activity Description',
    week_description: 'Week Description',
    week_tabmanual: 'Week Tab Name',
    week_days_activity_name: 'Activity Name',
    week_days_activity_description: 'Activity Description',
    week_days_description: 'Day Description',
  };

  const getFitnessActivityTitle = (type: string) => {
    const baseType = type.replace(/(_\d+)+$/, '');
    return fitnessActivityTitles[baseType] || type;
  };

  const getChallengeTitle = (type: string) => {
    const baseType = type.replace(/_\d+$/, '');
    return challengeTitles[baseType] || type;
  };

  const getWeekDayTitle = (type: string) => {
    const baseType = type.replace(/(_\d+)+$/, '');
    return weekDayTitles[baseType] || type;
  };

  const cardTitles = ['Card Name', 'Card Description'];
  const squareTitles = ['Square Name', 'Square Description'];

  return (
    <Fragment>
      {_map(challengeDetails, (challenge: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{getChallengeTitle(challenge?.type)}</TableCell>
          <TableCell>
            {challenge?.english ? (
              <HTMLText text={challenge?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={challenge?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(healthActivityTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={healthActivityTabsList}
              activeTab={healthActivityTab}
              handleTabChange={setHealthActivityTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(
        healthActivity[healthActivityTab]?.options,
        (item: any, index: number) => (
          <TableRow key={index}>
            <TableCell>Health Activity Name</TableCell>
            <TableCell>
              {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
            </TableCell>
            <TableCell>
              <Input formik={formik} type={item?.type} />
            </TableCell>
          </TableRow>
        )
      )}
      {!_isEmpty(fitnessActivityTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={fitnessActivityTabsList}
              activeTab={fitnessActivityTab}
              handleTabChange={setFitnessActivityTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(
        fitnessActivity[fitnessActivityTab]?.options,
        (item: any, index: number) => (
          <TableRow key={index}>
            <TableCell>{getFitnessActivityTitle(item?.type)}</TableCell>
            <TableCell>
              {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
            </TableCell>
            <TableCell>
              <Input formik={formik} type={item?.type} />
            </TableCell>
          </TableRow>
        )
      )}
      {!_isEmpty(groupTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={groupTabsList}
              activeTab={groupTab}
              handleTabChange={setGroupTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(groups[groupTab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>Group Name</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(teamTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={teamTabsList}
              activeTab={teamTab}
              handleTabChange={setTeamTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(teams[teamTab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>Team Name</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(weekTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={weekTabsList}
              activeTab={weekTab}
              handleTabChange={setWeekTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(weeks[weekTab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{getWeekDayTitle(item?.type)}</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(dayTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={dayTabsList}
              activeTab={dayTab}
              handleTabChange={setDayTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(days[weekTab]?.[dayTab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{getWeekDayTitle(item?.type)}</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(cardTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={cardTabsList}
              activeTab={cardTab}
              handleTabChange={setCardTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(cards[cardTab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{cardTitles[index]}</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(squareTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={squareTabsList}
              activeTab={squareTab}
              handleTabChange={setSquareTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(squares[squareTab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{squareTitles[index]}</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
    </Fragment>
  );
};

export default Challenges;
