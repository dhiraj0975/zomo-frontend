'use client';

import { useParams } from 'next/navigation';
import _size from 'lodash/size';
import React, { useEffect, useState } from 'react';
import TemplateEmailSetup from '../components/TemplateEmailSetup';
import { getOneTemplate } from '@/redux/actions/oragnizationActions/communication';
import { useServerToast } from '@/utils/serverError';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const TemplateSetup = () => {
  const { getOneQuery } = useApiQueries();
  const { id } = useParams<any>();
  const templateId = _size(id) > 0 ? parseInt(id[0]) : null;
  const campaignId = _size(id) > 1 ? parseInt(id[1]) : null;
  const hash = _size(id) > 2 ? id[2] : null;
  const [loading, setLoading] = useState(false);
  const [templateData, setTemplateData] = useState(null);
  const serverErrorToast = useServerToast();

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneTemplate(getOneQuery, { id: editId });

    if (res?.success === 1) {
      setTemplateData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (templateId) {
      setDefaultValues(templateId);
    }
  }, [templateId]);

  return <TemplateEmailSetup loading={loading} templateData={templateData} />;
};

export default WithRole(TemplateSetup,  modulesAccess.communication);
