import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  ImportCustomPointTemplate,
  showMappingData,
} from '@/redux/actions/oragnizationActions/incentive';
import { useParams, useRouter } from 'next/navigation';
import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useDispatch } from '@/redux/store';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { setImportedPointPaginateRefetch } from '@/redux/slices/organizationSlices/incentiveSlice';
import CensusImportDataTable from '@/components/CensusDataMapping/CensusImportDataTable';

const ImportDataTable = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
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
      org_id: user.org_id,
      id: mapping_id,
      count: count,
    };

    setSubmitLoading(true);
    const res = await ImportCustomPointTemplate(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      dispatch(setImportedPointPaginateRefetch(true));
      router.push(ORG_ROUTE.IMPORTED_POINT_CENSUS);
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
        navigateRoute={`${ORG_ROUTE.UPLOAD_POINT_CENSUS}/${mapping_id}?type=mapping_data`}
        error={errorMessage}
        from="incentive"
      />
    </PageContainer>
  );
};

export default ImportDataTable;
