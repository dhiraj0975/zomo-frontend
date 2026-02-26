'use client';

import useLangTranslation from '@/contexts/useLangTranslation';
import EventTable from '../components/Table';
import { useParams } from 'next/navigation';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const EventsListing = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const { eventId } = useParams<any>();

  return <EventTable eventId={eventId} />;
};

export default WithRole(EventsListing,  modulesAccess.event);
