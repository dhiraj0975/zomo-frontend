// Libraries
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

// Common Components
import PageContainer from '@/components/Container/pageContainer';
import CensusImportDataTable from '@/components/CensusDataMapping/CensusImportDataTable';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Redux
import { useDispatch } from '@/redux/store';
import {
  ImportCustomPointTemplate,
  showMappingData,
} from '@/redux/actions/oragnizationActions/incentive';
import { setImportedPointPaginateRefetch } from '@/redux/slices/organizationSlices/incentiveSlice';

// API
import { useApiQueries } from '@/api';

const ImportDataTable = ({
  organizationId,
  pagePath,
}: {
  organizationId: number;
  pagePath: string;
}) => {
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
  const [count, setCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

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
      setErrorMessage(res?.data?.message || '');
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleImport = async () => {
    const payload = {
      org_id: organizationId,
      id: mapping_id,
      count: count,
    };

    setSubmitLoading(true);
    const res = await ImportCustomPointTemplate(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      dispatch(setImportedPointPaginateRefetch(true));
      // router.push(ORG_ROUTE.IMPORTED_POINT_CENSUS);
    } else {
      serverErrorToast(res);
    }
    setSubmitLoading(false);
  };

  return (
    <PageContainer moduleTitle='Point Census Mapping Result' pageTitle=''>
      <CensusImportDataTable
        loading={loading}
        submitLoading={submitLoading}
        showMappingList={showMappingList}
        tableHead={tableHead}
        handleImport={handleImport}
        navigateRoute={`${pagePath}/${mapping_id}?type=mapping_data`}
        error={errorMessage}
        from='incentive'
      />
    </PageContainer>
  );
};

export default ImportDataTable;
