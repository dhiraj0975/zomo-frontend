// Libraries
import { useEffect, useMemo, useState } from 'react';
import { DndContext, pointerWithin } from '@dnd-kit/core';
import { useParams, usePathname, useRouter } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import _noop from 'lodash/noop';
import _split from 'lodash/split';

// Common Components
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';
import CensusDataMapping from '@/components/CensusDataMapping/CensusDataMapping';

// Utils
import { EMPTY_ARRAY, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setImportUsersRefetch } from '@/redux/slices/healthCheckupProgramSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const DataMapping = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [errors, setErrors] = useState<null>(NULL);

  const params = useParams<{ mappingId: string }>();
  const mappingId = params?.mappingId ? params?.mappingId : NULL;

  const pathname = usePathname();

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(true);
  const [nextLoading, setNextLoading] = useState(false);
  const [mappedData, setMappedData] = useState<any>({ EMPTY_ARRAY });
  const [activeDragId, setActiveDragId] = useState<any>(NULL);
  const [dragItems, setDragItems] = useState<any>(EMPTY_ARRAY);
  const [dropZoneFields, setDropZoneFields] = useState<any>(EMPTY_ARRAY);
  const [dropZoneActivityFields, setDropZoneActivityFields] =
    useState<any>(EMPTY_ARRAY);
  const [initialButtonClick, setInitialButtonClick] = useState(false);
  const [hideActivityBlock, setHideActivityBlock] = useState(false);

  const [cancelModal, setCancelModal] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const router = useRouter();

  useEffect(() => {
    if (mappingId) {
      setDefaultData(mappingId);
    }
    if (_split(pathname, '/')[1] === 'health-checkup-program') {
      setHideActivityBlock(true);
    }
  }, [mappingId]);

  const setDefaultData = async (mappingId: string) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.healthCheckupProgram?.importUsers?.mappingData,
        {
          id: mappingId,
        }
      );
      if (response?.data?.success) {
        setMappedData(response?.data?.data?.auto_mapped || EMPTY_ARRAY);
        setDragItems(
          _map(
            response?.data?.data?.drag_zone,
            (item: string, key: number) => ({
              id: key?.toString(),
              label: item,
            })
          )
        );
        setDropZoneFields(response?.data?.data?.drop_zone || EMPTY_ARRAY);
        setDropZoneActivityFields(
          response?.data?.data?.drop_zone_activity || EMPTY_ARRAY
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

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
    setActiveDragId(NULL);
    if (over && active) {
      const dropZoneId = over.id as string;
      const draggedItemId = active.id as string;
      setMappedData((prevMappedData: any) => {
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
    setActiveDragId(NULL);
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
    if (_isEmpty(addedKeys) && !hideActivityBlock) {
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
    setNextLoading(true);
    try {
      const response: any = await addUpdateQuery(
        endpoints?.healthCheckupProgram?.importUsers?.saveMappingData,
        {
          id: mappingId,
          mapped_header: JSON.stringify(mappedData),
        }
      );
      if (response?.data?.success) {
        successToast(response?.data?.message);
        return router.push(
          `/health-checkup-program/import-health-data/mapping/${
            response?.data?.data?.id
          }?type=${response?.data?.data?.status || 'show_mapping_data'}`
        );
      }
      setNextLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setNextLoading(false);
      return serverErrorToast(error);
    }
  };

  const handleCancel = async () => {
    setCancelLoading(true);
    try {
      const response: any = await addUpdateQuery(
        endpoints?.healthCheckupProgram?.importUsers?.importCancel,
        {
          id: mappingId,
        }
      );
      if (response?.data?.success) {
        successToast(response?.data?.message);
        setCancelModal(false);
        dispatch(setImportUsersRefetch(true));
        return router.push(
          `/health-checkup-program/import-health-data${
            tableFilter?.importUsers || EMPTY_STRING
          }`
        );
      }
      setCancelLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setCancelLoading(false);
      return serverErrorToast(error);
    }
  };

  const tabsList = [
    {
      title: 'General Block',
      type: 'general',
      fields: dropZoneFields,
    },
    ...(!hideActivityBlock
      ? [
          {
            title: 'Activity Block',
            type: 'activity',
            fields: dropZoneActivityFields,
          },
        ]
      : []),
  ];

  return (
    <Box>
      <DeleteConfirmation
        openModal={cancelModal}
        modalTitle='Mapping Cancel Confirmation'
        toggle={() => setCancelModal(!cancelModal)}
        customTitle='Are you sure you want to cancel this request?'
        deleteRecord={handleCancel}
        loading={cancelLoading}
        setRecordId={_noop}
      />
      <Grid container rowSpacing='16px' columnSpacing='24px'>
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
            list={tabsList}
            mappedData={mappedData}
            dragItems={dragItems}
            availableDragItems={availableDragItems}
            activeDragId={activeDragId}
            setMappedData={setMappedData}
            handleNext={handleNext}
            handleCancel={() => setCancelModal(true)}
            nextLoading={nextLoading}
            navigateRoute={`/health-checkup-program/import-health-data${
              tableFilter?.importUsers || EMPTY_STRING
            }`}
            mappingError={errors}
          />
        </DndContext>
      </Grid>
    </Box>
  );
};

export default DataMapping;
