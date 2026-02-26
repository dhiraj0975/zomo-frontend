// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';
import _isEmpty from 'lodash/isEmpty';
import _merge from 'lodash/merge';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_ARRAY, EMPTY_FIELD } from '@common/constants/defaults';
import { convertToReadableFormat } from '@common/helpers/defaults';

const parseFirstId = (type: string) => type.match(/_(\d+)/)?.[1];
const parseLastId = (type: string) => type.match(/_(\d+)$/)?.[1];

const EHA = ({ data, formik }: any) => {
  const { banner, eha, ehaKeys, ehaTabs, tabs, tabKeys, tabsList, tabOption } =
    useMemo(() => {
      let bannerData: any = [];
      let ehaData: any = {};
      let tabsData: any = {};
      let tabQuestionData: any = {};
      let tabOptionData: any = {};

      data.forEach((item: any) => {
        if (
          item.type.startsWith('assessment_banner') ||
          item.type.startsWith('assessment_result')
        ) {
          bannerData.push(item);
        } else if (
          item.type.startsWith('assessment_title') ||
          item.type.startsWith('assessment_marker')
        ) {
          const tabId = parseLastId(item.type);
          if (!tabId) return;
          (ehaData[tabId] ??= { options: [] }).options.push(item);
        } else if (item.type.startsWith('assessment_tabs_title')) {
          const tabId = parseLastId(item.type);
          if (!tabId) return;
          (tabsData[tabId] ??= { options: [] }).options.push(item);
        } else if (item.type.startsWith('assessment_question_title')) {
          const tabId = parseFirstId(item.type);
          if (!tabId) return;
          (tabQuestionData[tabId] ??= { questions: [] }).questions.push(item);
        } else if (item.type.startsWith('assessment_option_title')) {
          const tabId = parseFirstId(item.type);
          if (!tabId) return;
          (tabOptionData[tabId] ??= { options: [] }).options.push(item);
        }
      });

      const ehaKeys = _sortBy(_keys(ehaData), _toNumber);
      const ehaTabsList = _map(ehaKeys, (value: any, index: number) => ({
        value: _toNumber(value),
        label: `EHA ${index + 1}`,
      }));

      const tabKeys = _sortBy(_keys(tabsData), _toNumber);
      const tabsList = _map(tabKeys, (value: any, index: number) => ({
        value: _toNumber(value),
        label: `Tab ${index + 1}`,
      }));

      const merged: any = _merge({}, tabsData, tabQuestionData);

      return {
        banner: bannerData,
        eha: ehaData,
        ehaKeys,
        ehaTabs: ehaTabsList,
        tabs: merged,
        tabKeys,
        tabsList,
        tabQuestion: tabQuestionData,
        tabOption: tabOptionData,
      };
    }, [data]);

  const [activeEHATab, setActiveEHATab] = useState(
    ehaKeys.length > 0 ? _toNumber(_head(ehaKeys)) : 0
  );
  const [activeTab, setActiveTab] = useState(
    tabKeys.length > 0 ? _toNumber(_head(tabKeys)) : 0
  );
  const [activeTabQuestion, setActiveTabQuestion] = useState(0);

  const riskConfig = [
    'Title',
    'Low Risk',
    'Mod Risk',
    'High Risk',
    'Common Result Description',
    'Based On Response Description',
  ];

  const getOptions = (type: string) => {
    const tabId = parseLastId(type);
    if (!tabId) return;
    return tabOption[tabId]?.options || EMPTY_ARRAY;
  };

  return (
    <Fragment>
      {_map(banner, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>
            {convertToReadableFormat(item?.type)?.replace(/^Assessment/, '')}
          </TableCell>
          <TableCell>
            {item.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={ehaTabs}
            activeTab={activeEHATab}
            handleTabChange={setActiveEHATab}
          />
        </TableCell>
      </TableRow>
      {_map(eha[activeEHATab]?.options, (item: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{riskConfig[index]}</TableCell>
          <TableCell>
            {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={item?.type} />
          </TableCell>
        </TableRow>
      ))}
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={tabsList}
            activeTab={activeTab}
            handleTabChange={(tab) => {
              setActiveTab(tab);
              setActiveTabQuestion(0);
            }}
          />
        </TableCell>
      </TableRow>
      {_map(tabs[activeTab]?.options, (item: any, index: number) => (
        <Fragment key={index}>
          <TableRow>
            <TableCell>Tab Name</TableCell>
            <TableCell>
              {item.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
            </TableCell>
            <TableCell>
              <Input formik={formik} type={item?.type} />
            </TableCell>
          </TableRow>
          {!_isEmpty(tabs[activeTab]?.questions) && (
            <TableRow>
              <TableCell colSpan={3}>
                <DynamicTabs
                  list={_map(
                    tabs[activeTab]?.questions,
                    (_, index: number) => ({
                      value: index,
                      label: `Question ${index + 1}`,
                    })
                  )}
                  activeTab={activeTabQuestion}
                  handleTabChange={setActiveTabQuestion}
                />
              </TableCell>
            </TableRow>
          )}
          {tabs[activeTab]?.questions?.[activeTabQuestion] && (
            <Fragment>
              <TableRow key={index}>
                <TableCell>
                  {convertToReadableFormat(
                    tabs[activeTab]?.questions?.[activeTabQuestion]?.type
                  )?.replace(/^Assessment/, '')}
                </TableCell>
                <TableCell>
                  {tabs[activeTab]?.questions?.[activeTabQuestion]?.english ? (
                    <HTMLText
                      text={
                        tabs[activeTab]?.questions?.[activeTabQuestion]?.english
                      }
                    />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input
                    formik={formik}
                    type={tabs[activeTab]?.questions?.[activeTabQuestion]?.type}
                  />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={3}>
                  <Typography variant='h2'>Option Details :-</Typography>
                </TableCell>
              </TableRow>
              {_map(
                getOptions(
                  tabs[activeTab]?.questions?.[activeTabQuestion]?.type
                ),
                (item: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell>{`Option Title ${index + 1}`}</TableCell>
                    <TableCell>
                      {item?.english ? (
                        <HTMLText text={item?.english} />
                      ) : (
                        EMPTY_FIELD
                      )}
                    </TableCell>
                    <TableCell>
                      <Input formik={formik} type={item?.type} />
                    </TableCell>
                  </TableRow>
                )
              )}
            </Fragment>
          )}
        </Fragment>
      ))}
    </Fragment>
  );
};

export default EHA;
