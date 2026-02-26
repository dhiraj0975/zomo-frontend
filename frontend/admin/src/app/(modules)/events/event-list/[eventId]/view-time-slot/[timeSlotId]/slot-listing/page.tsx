'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import moment from 'moment';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Common Components
import LoadingScreen from '@/components/Loader';
import Filters from './filters';
import Table from './table';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { slotListingTable } from '@/utils/breadcrumbList';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useSelectionHandlers } from '@/utils/useTableRowSelectionHandlers';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setEventsListRefetch,
  setSlotsList,
  setSlotsListActions,
} from '@/redux/slices/eventsSlice';

// API
import { useApiQueries } from '@/api';

const SlotListing = () => {
  const params = useParams<{ eventId: string; timeSlotId: string }>();
  const eventId = params?.eventId ? parseInt(params?.eventId) : NULL;
  const timeSlotId = params?.timeSlotId ? parseInt(params?.timeSlotId) : NULL;

  const { getPaginationQuery } = useApiQueries();

  const searchParams = useSearchParams();
  const { userRole }: any = useAuth();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    slotsList: { list, paginate, filters, sorting, refetch, evtId, sltId },
    eventsList: { catId },
  } = useSelector((state: RootState) => state.eventsReducer);

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('Events', slotListingTable(isGlobalCoach, eventId, catId));

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'est.id',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setTableLoading(true);
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      ev_events_id: eventId,
      ev_slots_id: timeSlotId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/events/slots-timings/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          setSlotsList({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            filters: filters ? true : false,
            sorting: sorting,
            refetch: false,
            evtId: eventId,
            sltId: timeSlotId,
          })
        );
      }
      dispatch(
        setSlotsList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: false,
          sorting: sortingData,
          refetch: false,
          evtId: eventId,
          sltId: timeSlotId,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('slotDate')
        ? moment(searchParams.get('slotDate')).format(DATE_FORMATE.YYYY_MM_DD)
        : UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersFlag(true);
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    if (!eventId || !timeSlotId) {
      setLoading(true);
      return errorToast('Event and slot id is required.');
    }
    refresh(currentPage, setDefaultFilters(), sortingData, currentLimit);
  }, []);

  useEffect(() => {
    dispatch(setTableFilter({ slots: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const setFilters = (data: any) => {
    refresh(1, data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };

  const resetFilters = () => {
    if (filtersFlag) {
      refresh(1);
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  const {
    selectedAll,
    selected,
    handleClearAllClick,
    handleSelectAllClick,
    handleSelectSingleClick,
  } = useSelectionHandlers(list);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Events' description='' />
      <Filters
        eventId={eventId}
        timeSlotId={timeSlotId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        selected={selected}
        setLoading={setTableLoading}
        handleClearAllClick={handleClearAllClick}
        refresh={() =>
          refresh(paginate?.page, filtersData, sortingData, paginate?.limit)
        }
      />
      <Table
        eventId={eventId}
        timeSlotId={timeSlotId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        slotsList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        selectedAll={selectedAll}
        selected={selected}
        handleClearAllClick={handleClearAllClick}
        handleSelectAllClick={handleSelectAllClick}
        handleSelectSingleClick={handleSelectSingleClick}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setSlotsListActions={(actionsDetails: any) =>
          dispatch(setSlotsListActions(actionsDetails))
        }
        setEventsListRefetch={() => dispatch(setEventsListRefetch(true))}
      />
    </Box>
  );
};

export default withRole(
  SlotListing,
  modulesAccess?.events?.eventList?.viewTimeSlot?.slotListing?.list
);
