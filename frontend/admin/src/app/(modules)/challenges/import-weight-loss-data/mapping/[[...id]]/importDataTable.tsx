// Libraries
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import CensusImportDataTable from '@/components/CensusDataMapping/CensusImportDataTable';

// Utils
import { EMPTY_STRING, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useParams, useRouter } from 'next/navigation';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setWeightLossDataRefetch } from '@/redux/slices/challengesSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const ImportDataTable = () => {
  const { addUpdateQuery } = useApiQueries();

  const params = useParams<{ id: string[] }>();
  const organizationId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const mappingId = params?.id?.[1] ? params.id[1] : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [tableHead, setTableHead] = useState<any>(EMPTY_ARRAY);
  const [showMappingList, setShowMappingList] = useState<any>(EMPTY_ARRAY);
  const [count, setCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState(EMPTY_STRING);

  useEffect(() => {
    if (mappingId) {
      refresh(mappingId);
    }
  }, [mappingId]);

  const refresh = async (id: any) => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery(
        endpoints?.challenges?.importWeightLossData?.showMappingData,
        {
          id: id,
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setTableHead(response?.data?.data?.defaultHeader);
        setShowMappingList(response?.data?.data?.tabledata);
        setCount(response?.data?.data?.count);
        setErrorMessage(response?.data?.data?.message || EMPTY_STRING);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const handleImport = async () => {
    setSubmitLoading(true);
    try {
      const response: any = await addUpdateQuery(
        endpoints?.challenges?.importWeightLossData?.customPointUpload,
        { org_id: organizationId, hash: mappingId, count: count }
      );
      if (response?.data?.success) {
        successToast(response?.data?.message);
        dispatch(setWeightLossDataRefetch(true));
        return router.push(
          `/challenges/import-weight-loss-data${
            tableFilter?.importWeightLossData || EMPTY_STRING
          }`
        );
      }
      setSubmitLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setSubmitLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <CensusImportDataTable
      loading={loading}
      submitLoading={submitLoading}
      showMappingList={showMappingList}
      tableHead={tableHead}
      handleImport={handleImport}
      navigateRoute={`/challenges/import-weight-loss-data/mapping/${organizationId}/${mappingId}?type=mapping_data`}
      error={errorMessage}
    />
  );
};

export default ImportDataTable;
