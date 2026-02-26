// Libraries
import { useState, useEffect, Fragment } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import HTMLText from '@/components/HTMLText';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import Input from './inputComponent';
import CovidPopup from './tableLayout/covidPopup';
import SurveyPopup from './tableLayout/surveyPopup';
import Questionnaire from './tableLayout/questionnaire';
import AssessmentText from './tableLayout/assessmentText';
import BiometricsText from './tableLayout/biometricsText';
import EHA from './tableLayout/eha';
import Nutrition from './tableLayout/nutrition';
import Challenges from './tableLayout/challenges';
import Campaign from './tableLayout/campaign';
import Quizzes from './tableLayout/quizzes';
import MyPlan from './tableLayout/myPlan';
import Media from './tableLayout/media';
import EmotionalWellbeing from './tableLayout/emotionalWellbeing';
import FolderQuickLink from './tableLayout/folderQuickLink';

// Utils
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  ORDER_TYPE,
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  NULL,
} from '@common/constants/defaults';
import { convertToReadableFormat } from '@common/helpers/defaults';

const Table = ({ formik, loading, refresh, activeTable }: any) => {
  const [order, setOrder] = useState<any>(ORDER_TYPE.ASC);
  const [orderBy, setOrderBy] = useState(EMPTY_STRING);

  // Only For Emotional Wellbeing Table Sorting
  const initialListingState = {
    listingsLoading: false,
    categoriesList: EMPTY_ARRAY,
    selectedCategory: NULL,
    categoryDetails: NULL,
    postsList: EMPTY_ARRAY,
    selectedPost: NULL,
    postDetails: NULL,
  };
  const [listingState, setListingState] = useState(initialListingState);

  const updateListingState = (
    key: keyof typeof initialListingState,
    value: any
  ) => {
    setListingState((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    if (activeTable === 'emotionalWellbeing') {
      setListingState(initialListingState);
    }
  }, [formik?.values?.organization, formik?.values?.emotionalWellbeing]);

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === ORDER_TYPE.ASC;
    setOrder(isAsc ? ORDER_TYPE.DESC : ORDER_TYPE.ASC);
    setOrderBy(property);
    refresh({
      order: isAsc ? ORDER_TYPE.DESC : ORDER_TYPE.ASC,
      orderBy: property,
    });
  };

  const translationColumns = [
    {
      id: 1,
      title: 'Type',
      width: '20%',
    },
    {
      id: 2,
      title: 'English',
      width: '30%',
    },
    {
      id: 3,
      title: formik?.values?.language?.title,
      width: '50%',
    },
  ];

  const rows = formik?.values?.translate ?? EMPTY_ARRAY;
  const rowCount = _size(rows);

  const TableMap: Record<string, React.ElementType> = {
    covidPopup: CovidPopup,
    surveyPopup: SurveyPopup,
    questionnaire: Questionnaire,
    assessmentText: AssessmentText,
    biometricsText: BiometricsText,
    eha: EHA,
    nutrition: Nutrition,
    myChallenges: Challenges,
    campaign: Campaign,
    quizzes: Quizzes,
    myPlan: MyPlan,
    media: Media,
    emotionalWellbeing: EmotionalWellbeing,
    folderQuickLink: FolderQuickLink,
  };

  const SelectedTable = activeTable ? TableMap[activeTable] : NULL;

  return (
    <Box>
      <TableContainer id='translate-list' maxHeight={700} stickyHeader>
        <TableHead>
          <TableRow>
            {_map(translationColumns, (column: any, index: number) => (
              <TableCell key={index} width={column?.width}>
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={
                      orderBy === column.orderBy ? order : ORDER_TYPE.ASC
                    }
                    onClick={() => handleRequestSort(column.orderBy)}
                  >
                    {column.title}
                  </TableSortLabel>
                ) : (
                  column.title
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton columnNum={3} rowsNum={rowCount || 5} />
          ) : rowCount === 0 ? (
            <TableRow>
              <TableCell colSpan={3} align='center'>
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : SelectedTable ? (
            <Fragment>
              {activeTable === 'emotionalWellbeing' ? (
                <SelectedTable
                  formik={formik}
                  data={rows}
                  listingState={listingState}
                  updateListingState={updateListingState}
                />
              ) : (
                <SelectedTable formik={formik} data={rows} />
              )}
            </Fragment>
          ) : (
            _map(rows, (list: any, index: number) => (
              <TableRow key={index}>
                <TableCell>{convertToReadableFormat(list?.type)}</TableCell>
                <TableCell>
                  {list?.english ? (
                    <HTMLText text={list?.english} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input formik={formik} type={list?.type} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
