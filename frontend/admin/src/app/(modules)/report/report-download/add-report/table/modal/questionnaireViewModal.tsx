// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Modal from '@/components/Modal';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  EMPTY_ARRAY,
  DATA_NOT_FOUND,
  POSSIBLE_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const QuestionnaireViewModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { getListQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const [loading, setLoading] = useState(false);
  const [currentUserOrgId, setCurrentUserOrgId] = useState<any>(EMPTY_STRING);
  const [questionsList, setQuestionsList] = useState<any>(EMPTY_ARRAY);

  const setDefaultValues = (data: any) => {
    setQuestionsList([
      {
        id: 1,
        question: 'I am a current San Mateo County or Courts employee?',
        answer: data?.medical_status_one,
      },
      {
        id: 2,
        question: 'I am enrolled in a San Mateo County medical plan?',
        answer: data?.medical_status_two,
      },
      {
        id: 3,
        question: `I am a dependent covered under another San Mateo County or Courts employee's medical plan?`,
        answer: data?.participation_wp,
      },
      {
        id: 4,
        question:
          'No, = Did not complete 3 Different Wellness Elective Activities',
        answer: data?.participation_wp_data,
      },
      {
        id: 5,
        question:
          '1=Waived San Mateo County medical insurance and/or not enrolled in San Mateo County medical plan',
        answer: data?.wellness_score_one,
      },
      {
        id: 6,
        question: '0=Did not complete Online Health Assessment',
        answer: data?.wellness_score_two,
      },
    ]);
  };

  const getQuestionsList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-checkup/questionnaire-users/get-one',
        recordId
      );
      if (response?.data?.success) {
        setDefaultValues(response?.data?.data);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (
      openModal &&
      `user=${recordId?.id}&org_id=${recordId?.org_id}` !== currentUserOrgId
    ) {
      setCurrentUserOrgId(`user=${recordId?.id}&org_id=${recordId?.org_id}`);
      getQuestionsList();
    }
  }, [openModal]);

  const closeModel = () => {
    setRecordId(NULL);
    toggle();
  };

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      title={recordId?.name}
      hideButtons
      showCloseIcon
      content={
        <TableContainer marginTop={15}>
          <TableHead>
            <TableRow>
              <TableCell width='80%'>Question</TableCell>
              <TableCell width='20%'>Answer</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRowsSkeleton
                columnNum={2}
                rowsNum={_size(questionsList) || 5}
              />
            ) : _size(questionsList) === 0 ? (
              <TableRow>
                <TableCell colSpan={2} align='center'>
                  {DATA_NOT_FOUND}
                </TableCell>
              </TableRow>
            ) : (
              _map(questionsList, (list: any, index: any) => (
                <TableRow key={index}>
                  <TableCell>{list?.question}</TableCell>
                  <TableCell>
                    {list?.answer === 1 ? POSSIBLE_TYPE.YES : POSSIBLE_TYPE.NO}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </TableContainer>
      }
    />
  );
};

export default QuestionnaireViewModal;
