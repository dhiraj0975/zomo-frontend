// Libraries
import { Fragment, useEffect, useMemo, useState } from 'react';
import { DndContext, pointerWithin } from '@dnd-kit/core';
import { useParams, useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import CensusDataMapping from '@/components/CensusDataMapping/CensusDataMapping';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { EMPTY_ARRAY } from '@common/constants/defaults';

// Redux
import { useDispatch } from '@/redux/store';
import {
  cancelMappingData,
  getMappingData,
  saveMappingData,
} from '@/redux/actions/oragnizationActions/incentive';
import { setImportedPointPaginateRefetch } from '@/redux/slices/organizationSlices/incentiveSlice';

// API
import { useApiQueries } from '@/api';

const DataMapping = ({
  pagePath,
}: {
  organizationId: number;
  pagePath: string;
}) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [loading, setLoading] = useState(true);
  const [nextLoading, setNextLoading] = useState(false);
  const { mapping_id } = useParams<any>();
  const [mappedData, setMappedData] = useState<Record<string, string>>({});
  const [activeDragId, setActiveDragId] = useState<any>(null);
  const [dragItems, setDragItems] = useState<any>([]);
  const [dropZoneFields, setDropZoneFields] = useState<any>([]);
  const [dropZoneActivityFields, setDropZoneActivityFields] = useState<any>([]);
  const [initialButtonClick, setInitialButtonClick] = useState(false);
  const dispatch = useDispatch();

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
        setMappedData(res?.data?.auto_mapped || EMPTY_ARRAY);
        setDragItems(
          _map(res?.data?.drag_zone, (item: string, key: number) => ({
            id: key?.toString(),
            label: item,
          }))
        );
        setDropZoneFields(res?.data?.drop_zone || EMPTY_ARRAY);
        setDropZoneActivityFields(res?.data?.drop_zone_activity || EMPTY_ARRAY);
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

  useEffect(() => {
    if (initialButtonClick) validateMapping();
  }, [mappedData]);

  const handleDragCancel = () => {
    setActiveDragId(null);
  };

  const validateMapping = () => {
    const newErrors: any = {};
    const addedKeys = [];

    for (const activity in dropZoneActivityFields) {
      const columns = Object.keys(dropZoneActivityFields[activity]);
      const mappedColumns = columns.filter((col) => mappedData[col]);
      addedKeys.push(...mappedColumns);
      if (mappedColumns.length > 0 && mappedColumns.length < columns.length) {
        newErrors[activity] = 'All columns in this activity must be mapped.';
      } else {
        delete newErrors[activity];
      }
    }
    if (_isEmpty(addedKeys)) {
      newErrors['allEmpty'] = 'Map at least one activity.';
    } else {
      delete newErrors['allEmpty'];
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    setInitialButtonClick(true);
    if (!validateMapping()) return;
    const payload = {
      id: mapping_id,
      mapped_header: JSON.stringify(mappedData),
    };

    setNextLoading(true);
    const res = await saveMappingData(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(
        `${pagePath}/${res?.data?.id}?type=${
          res?.data?.status || 'show_mapping_data'
        }`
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
      dispatch(setImportedPointPaginateRefetch(true));
      // router.push(ORG_ROUTE.IMPORTED_POINT_CENSUS);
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
            title='Point Census Data Mapping'
            loading={loading}
            error={_isEmpty(dropZoneFields) && _isEmpty(dropZoneActivityFields)}
            list={[
              {
                title: 'General Block',
                type: 'general',
                fields: dropZoneFields,
              },
              {
                title: 'Activity Block',
                type: 'activity',
                fields: dropZoneActivityFields,
              },
            ]}
            mappedData={mappedData}
            dragItems={dragItems}
            availableDragItems={availableDragItems}
            activeDragId={activeDragId}
            setMappedData={setMappedData}
            handleNext={handleNext}
            handleCancel={() => setCancelModal(true)}
            nextLoading={nextLoading}
            navigateRoute=''
            // navigateRoute={ORG_ROUTE.IMPORTED_POINT_CENSUS}
            mappingError={errors}
          />
        </DndContext>
      </Grid>
    </Fragment>
  );
};

export default DataMapping;
