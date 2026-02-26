// Common Components
import CustomPointListTable from '@/app/organization-admin/incentive/components/CustomPointListTable';

const CustomPointList = ({
  organizationId,
  pagePath,
}: {
  organizationId: number;
  pagePath: string;
}) => {
  return (
    <CustomPointListTable
      organizationId={organizationId}
      navigateRoute={pagePath}
    />
  );
};

export default CustomPointList;
