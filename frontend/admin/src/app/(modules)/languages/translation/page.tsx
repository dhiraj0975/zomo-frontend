'use client';

// Libraries
import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';

// Common Components
import Modules from './modules';
import Content from './content';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { translationLanguagesAdd } from '@/utils/breadcrumbList';
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const StyledStack = styled(Stack)`
  flex-direction: row;

  @media (max-width: 1400px) {
    flex-direction: column;
  }
`;

const Permissions = () => {
  const { getListQuery } = useApiQueries();

  useBreadcrumb('Translation Language', translationLanguagesAdd);
  const serverErrorToast = useServerToast();

  const [activeModule, setActiveModule] = useState(0);
  const [selectedModuleDetails, setSelectedModuleDetails] = useState<any>(NULL);
  const [modulesListLoading, setModulesListLoading] = useState(false);
  const [modulesList, setModulesList] = useState(EMPTY_ARRAY);
  const [subModulesList, setSubModulesList] = useState(NULL);

  const getModules = async () => {
    setModulesListLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.sidebar
      );
      if (response?.data?.success) {
        setModulesList(response?.data?.data);
        if (_size(response?.data?.data) > 0) {
          setActiveModule(response?.data?.data[0]?.id || 0);
          setSelectedModuleDetails({
            id: response?.data?.data[0]?.id,
            menu: response?.data?.data[0]?.menu,
          });
          setSubModulesList(response?.data?.data[0]?.sub_menu || NULL);
        }
        return setModulesListLoading(false);
      }
      setModulesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setModulesListLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    getModules();
  }, []);

  const handelRoleChange = (list: any) => {
    setActiveModule(list?.id);
    setSelectedModuleDetails({ id: list?.id, menu: list?.menu });
    setSubModulesList(list?.sub_menu);
  };

  return (
    <Box>
      <Meta title='Translation Language' description='' />
      <StyledStack direction='row' gap={2.5}>
        <Modules
          loading={modulesListLoading}
          modulesList={modulesList}
          activeModule={activeModule}
          handelRoleChange={handelRoleChange}
        />
        <Content
          loading={modulesListLoading}
          selectedModuleDetails={selectedModuleDetails}
          subModulesList={subModulesList}
        />
      </StyledStack>
    </Box>
  );
};

export default withRole(Permissions, modulesAccess?.languages?.translation);
