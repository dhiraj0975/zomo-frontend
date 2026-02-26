'use client';

import PageContainer from '@/components/Container/pageContainer';
import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import ActionButton from '@/components/Table/actionButton';
import { EditSvg } from '@/images/module';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import {
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { locationUsersColumns } from '@/utils/tableColumns';
import { getLocationsUsersList } from '@/redux/actions/oragnizationActions/organization';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useServerToast } from '@/utils/serverError';
import Link from 'next/link';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ViewUsersLocations = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Location'],
    },
  });
  const router = useRouter();

  const { locationUsersLoading, locationUsers, locationUsersError } =
    useSelector((state: RootState) => state.organization);

  const { t } = useTranslation();
  const { id } = useParams<any>();
  const locationId = _size(id) > 0 ? id[0] : NULL;
  const serverErrorToast = useServerToast();

  useEffect(() => {
    if (locationUsersError) {
      serverErrorToast(locationUsersError);
    }
  }, [locationUsersError]);

  useEffect(() => {
    if (locationId) {
      dispatch(
        getLocationsUsersList(getListQuery, {
          location_id: locationId,
          location: true,
        })
      );
    }
  }, [locationId]);

  return (
    <PageContainer moduleTitle='Locations' pageTitle='Manage Users'>
      <Typography
        fontWeight={500}
        color={'var(--primary-button-background-color)'}
      >
        {t('Location')} :{' '}
        {!locationUsersLoading
          ? locationUsers?.location?.location_name || EMPTY_FIELD
          : EMPTY_STRING}
      </Typography>
      <CustomTable col={locationUsersColumns} pagination={false}>
        {locationUsersLoading ? (
          <TableRowsLoader
            columnNum={_size(locationUsersColumns)}
            rowsNum={LIMIT}
          />
        ) : _isEmpty(locationUsers?.list) ? (
          <EmptyTable colNum={_size(locationUsersColumns)} />
        ) : (
          _map(locationUsers?.list, (row) => (
            <TableRow key={row?.id}>
              <TableCell scope='row'>
                <Link
                  href={`${ORG_ROUTE.EDIT_USER}/${row?.id}?location_id=${locationId}`}
                >
                  {row.full_name}
                </Link>
              </TableCell>
              <TableCell>{row?.code}</TableCell>
              <TableCell>{row?.role?.title}</TableCell>
              <TableCell>{row?.username}</TableCell>
              <TableCell>{row?.status === 1 ? t('Yes') : t('No')}</TableCell>
              <TableCell width={'200px'}>
                <Stack direction={'row'}>
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit Location'
                    link={`${ORG_ROUTE.EDIT_USER}/${row?.id}?location_id=${locationId}`}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(ViewUsersLocations, modulesAccess.organization);
