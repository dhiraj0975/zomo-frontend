import Grid from '@mui/material/Grid';
import React, { Fragment, useEffect, useMemo, useState } from 'react';
import _map from 'lodash/map';
import { DndContext, pointerWithin } from '@dnd-kit/core';
import { useParams, useRouter } from 'next/navigation';
import {
  cancelMappingData,
  getMappingData,
  importedUserHistoryPaginate,
  saveMappingData,
} from '@/redux/actions/oragnizationActions/users';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _filter from 'lodash/filter';
import _has from 'lodash/has';
import _find from 'lodash/find';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

import { ORG_ROUTE } from '@/utils/routeConstant';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import { useApiQueries } from '@/api';
import CensusDataMapping from '@/components/CensusDataMapping/CensusDataMapping';
import useAuth from '@/contexts/useAuth';
import { dispatch } from '@/redux/store';
import { setImportedUsersHistoryList } from '@/redux/slices/organizationSlices/usersSlice';
import { EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

const DataMapping = () => {
  const { addUpdateQuery, getOneQuery, getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [nextLoading, setNextLoading] = useState(false);
  const { mapping_id } = useParams<any>();
  const [mappedData, setMappedData] = useState<Record<string, string>>({});
  const [activeDragId, setActiveDragId] = useState<any>(null);
  const [dragItems, setDragItems] = useState<any>([]);
  const [dropZoneFields, setDropZoneFields] = useState<any>([]);
  const [dropZoneSpouseFields, setDropZoneSpouseFields] = useState<any>([]);
  const [dropZoneEmpFields, setDropZoneEmpFields] = useState<any>([]);

  const [cancelModal, setCancelModal] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const router = useRouter();

  useEffect(() => {
    if (mapping_id) {
      setDefaultData(mapping_id);
    }
  }, [mapping_id]);

  const setDefaultData = async (mappingId: string) => {
    const payload = {
      id: mappingId,
    };
    setLoading(true);
    const res = await getMappingData(getOneQuery, payload);
    if (res?.success === 1) {
      if (res?.data) {
        setMappedData(res?.data?.auto_mapped);
        setDragItems(
          _map(res?.data?.drag_zone, (item: string, key: number) => ({
            id: key?.toString(),
            label: item,
          }))
        );
        setDropZoneFields(res?.data?.drop_zone);
        setDropZoneSpouseFields(res?.data?.drop_zone_spouse);
        setDropZoneEmpFields(res?.data?.drop_zone_emp);
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  // Filter mockData to get items that are not yet mapped
  const availableDragItems = useMemo(() => {
    const currentlyMappedItems = Object?.values(mappedData);

    return _filter(
      dragItems,
      (item: any) => !_includes(currentlyMappedItems, item.id)
    );
  }, [dragItems, mappedData]);

  const handleDragStart = (event: any) => {
    setActiveDragId(event.active.id as string);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    setActiveDragId(null);

    if (over && active) {
      const dropZoneId = over.id as string;
      const draggedItemId = active.id as string;

      setMappedData((prevMappedData) => {
        const newMappedData = { ...prevMappedData };

        Object.keys(newMappedData).forEach((key) => {
          if (newMappedData[key] === draggedItemId) {
            delete newMappedData[key];
          }
        });

        newMappedData[dropZoneId] = draggedItemId;
        return newMappedData;
      });
    }
  };

  const handleDragCancel = () => {
    setActiveDragId(null);
  };

  const handleNext = async () => {
    const payload = {
      id: mapping_id,
      mapped_header: JSON.stringify(mappedData),
    };

    setNextLoading(true);
    const res = await saveMappingData(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(
        `${ORG_ROUTE.IMPORT_USERS_HISTORY}/${res?.data?.id}?type=${res?.data?.status}`
      );
    } else {
      serverErrorToast(res);
    }
    setNextLoading(false);
  };

  const handleCancel = async () => {
    const payload = {
      id: mapping_id,
    };
    setCancelLoading(true);
    const res = await cancelMappingData(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      setCancelModal(false);
      const respo = await importedUserHistoryPaginate(getPaginationQuery, {
        org_id: user?.org_id,
        limit: 10,
        order: 'DESC',
        order_by: 'created_date',
        page: 1,
      });
      if (respo?.success === 1) {
        dispatch(
          setImportedUsersHistoryList({
            list: respo?.data?.list,
            paginate: {
              page: respo?.data?.page,
              pages: respo?.data?.pages,
              limit: respo?.data?.limit,
              total: respo?.data?.total,
            },
            filters: false,
            sorting: {
              order: 'DESC',
              order_by: 'created_date',
            },
            refetch: false,
          })
        );
      } else {
        dispatch(
          setImportedUsersHistoryList({
            list: EMPTY_ARRAY,
            paginate: {
              page: 1,
              pages: 0,
              limit: LIMIT,
              total: 0,
            },
            filters: false,
            sorting: {
              order: 'DESC',
              order_by: 'created_date',
            },
            refresh: false,
          })
        );
        serverErrorToast(respo);
      }

      router.push(ORG_ROUTE.IMPORT_USERS_HISTORY);
    } else {
      serverErrorToast(res);
    }
    setCancelLoading(false);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={cancelModal}
        title='Mapping cancel confirmation'
        loading={cancelLoading}
        toggle={() => setCancelModal(!cancelModal)}
        description='Are you sure you want to cancel this request?'
        action={handleCancel}
      />
      <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
        <DndContext
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
          collisionDetection={pointerWithin}
        >
          <CensusDataMapping
            title='Census data mapping'
            loading={loading}
            error={
              _isEmpty(dropZoneFields) &&
              _isEmpty(dropZoneSpouseFields) &&
              _isEmpty(dropZoneEmpFields)
            }
            list={[
              {
                title: 'Drop Zone',
                fields: dropZoneFields,
              },
              {
                title: 'Drop Zone Spouse',
                fields: dropZoneSpouseFields,
              },
              {
                title: 'Drop Zone Employee',
                fields: dropZoneEmpFields,
              },
            ]}
            mappedData={mappedData}
            dragItems={dragItems}
            setMappedData={setMappedData}
            availableDragItems={availableDragItems}
            activeDragId={activeDragId}
            handleNext={handleNext}
            handleCancel={() => setCancelModal(true)}
            nextLoading={nextLoading}
            navigateRoute={ORG_ROUTE.IMPORT_USERS_HISTORY}
          />
        </DndContext>
      </Grid>
    </Fragment>
  );
};

export default DataMapping;
