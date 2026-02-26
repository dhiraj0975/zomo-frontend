'use client';

import useLangTranslation from '@/contexts/useLangTranslation';
import EventTable from './components/Table';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';

const EventsListing = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });

  return <EventTable />;
};

export default WithRole(EventsListing, modulesAccess.event);
