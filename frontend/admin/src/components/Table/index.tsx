// Libraries
import { useMemo, Fragment } from 'react';
import styled from '@emotion/styled';
import TableContainer from '@mui/material/TableContainer';
import Table from '@mui/material/Table';
import useMediaQuery from '@mui/material/useMediaQuery';

// Common Components
import Pagination from './pagination';
import { TableContainerStyled } from '@/styles/common';

// Utils
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const TableContainerWrapper: any = styled(TableContainer, {
  shouldForwardProp: (prop) =>
    !['fontSize', 'marginTop', 'marginBottom', 'maxHeight'].includes(prop),
})`
  ${(props: any) => TableContainerStyled(props)};
`;

const CustomizedTables = ({
  id,
  page,
  paginate,
  handlePageChange,
  children,
  stickyHeader,
  maxHeight,
  marginTop,
  marginBottom,
}: any) => {
  const isLargeDesktop: boolean = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const fontSize = useMemo(() => (!isLargeDesktop ? 14 : 16), [isLargeDesktop]);

  return (
    <Fragment>
      <TableContainerWrapper
        id={id}
        fontSize={fontSize}
        maxHeight={maxHeight}
        marginTop={marginTop}
        marginBottom={paginate?.total >= 1 ? 30 : marginBottom || 0}
      >
        <Table stickyHeader={stickyHeader} aria-label='customized table'>
          {children}
        </Table>
      </TableContainerWrapper>
      <Pagination
        page={page}
        pages={paginate?.pages}
        total={paginate?.total}
        limit={paginate?.limit}
        handlePageChange={handlePageChange}
      />
    </Fragment>
  );
};

export default CustomizedTables;
