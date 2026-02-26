import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  censusImportProcess,
  censusProcessStep,
  showMappingData,
} from '@/redux/actions/oragnizationActions/users';
import { useParams, useRouter } from 'next/navigation';
import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setImportedUsersHistoryListRefetch } from '@/redux/slices/organizationSlices/usersSlice';
import { useDispatch } from '@/redux/store';
import { useApiQueries } from '@/api';
import CensusImportDataTable from '@/components/CensusDataMapping/CensusImportDataTable';

const ImportDataTable = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { mapping_id } = useParams<any>();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [tableHead, setTableHead] = useState<any>([]);
  const [showMappingList, setShowMappingList] = useState<any>([]);
  const [count, setCount] = useState(NULL);
  const [progress, setProgress] = useState(0);
  const [buffer, setBuffer] = React.useState(10);

  useEffect(() => {
    if (mapping_id) {
      refresh(mapping_id);
    }
  }, [mapping_id]);

  const refresh = async (id: any) => {
    const payload = {
      id,
    };
    setLoading(true);
    const res = await showMappingData(getListQuery, payload);
    if (res?.success === 1) {
      setTableHead(res?.data?.defaultHeader);
      setShowMappingList(res?.data?.tabledata);
      setCount(res?.data?.count);
    } else {
      serverErrorToast(res);
      router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
    }
    setLoading(false);
  };

  const handleProgressStep = async (
    initial = true,
    step = null,
    id: string,
    count: any
  ) => {
    try {
      const payload: any = {
        id,
        // count
      };
      if (!initial && step) {
        payload.step = step;
      }

      const res = await censusProcessStep(addUpdateQuery, payload);

      if (res?.success === 1) {
        const { progress, next_step } = res?.data || {};
        if (progress === 100) {
          setProgress(0);
          setBuffer(10);
        } else {
          setProgress(progress + 1);
          if (buffer < 100 && progress % 5 === 0) {
            const newBuffer = buffer + 1 + Math.random() * 10;
            setBuffer(newBuffer > 100 ? 100 : newBuffer);
          }
        }

        if (next_step === 'finish' && progress === 100) {
          successToast(res?.message);
          dispatch(setImportedUsersHistoryListRefetch(true));
          router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
        } else {
          // Call next step recursively
          await handleProgressStep(false, next_step, id, count);
        }
      } else {
        serverErrorToast(res);
        router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
      }
    } catch (error) {
      console.error('Progress step error:', error);
      serverErrorToast(error);
      router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
    }
  };

  const handleImport = async () => {
    const payload = {
      id: mapping_id,
      count: count,
    };
    setSubmitLoading(true);

    try {
      const res = await censusImportProcess(addUpdateQuery, payload);

      if (res?.success === 1) {
        successToast(res?.message);

        const sourceType = res?.data?.source_type;
        const id = payload.id;

        if (sourceType === 2) {
          await handleProgressStep(true, null, id, count);
        } else {
          dispatch(setImportedUsersHistoryListRefetch(true));
          router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
        }
      } else {
        serverErrorToast(res);
        router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
      }
    } catch (error) {
      console.error('Import error:', error);
      serverErrorToast(error);
      router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
    }

    setSubmitLoading(false);
  };

  return (
    <PageContainer moduleTitle='Census data mapping' pageTitle=''>
      <CensusImportDataTable
        loading={loading}
        submitLoading={submitLoading}
        showMappingList={showMappingList}
        tableHead={tableHead}
        handleImport={handleImport}
        navigateRoute={`${ORG_ROUTE.IMPORT_USERS_HISTORY}/${mapping_id}?type=mapping_data`}
        progressBuffer={{ progress: progress, buffer: buffer }}
      />
    </PageContainer>
  );
};

export default ImportDataTable;
