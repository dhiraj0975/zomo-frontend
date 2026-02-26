// Libraries
import { Fragment } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

import _includes from 'lodash/includes';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { formInstructionsColumns } from '@/utils/tableColumns';
import { convertStringToArray } from '@common/helpers/defaults';
import { useTableControls } from '@/utils/useTableControls';

// Utils
import {
  AddIcon,
  EditIcon,
  DentalIcon,
  TobaccoIcon,
  PreviewIcon,
  UserIcon,
  CancelIcon,
  CheckIcon,
} from '@/images/table';

const Table = ({
  hidePhysicianFormCustomization,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  formInstructionsList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/health-checkup-program/form-instructions',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(formInstructionsColumns, (column: any, index: number) => (
            <CustomTableCell
              key={index}
              align={column?.align}
              columnMinWidth={column?.minWidth}
            >
              {column.orderBy ? (
                <TableSortLabel
                  active={orderBy === column.orderBy}
                  direction={orderBy === column.orderBy ? order : 'asc'}
                  onClick={() => handleSort(column.orderBy)}
                >
                  {column.title}
                </TableSortLabel>
              ) : (
                column.title
              )}
            </CustomTableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(formInstructionsColumns)}
            rowsNum={_size(formInstructionsList) || 5}
          />
        ) : _size(formInstructionsList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(formInstructionsColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(formInstructionsList, (list: any, index: any) => {
            let programSelection: number[] | any = convertStringToArray(
              list?.forminstructions?.program_selection
            );
            return (
              <TableRow key={index}>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.company_name}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    {_includes(programSelection, 1) ? (
                      <CheckIcon />
                    ) : (
                      <CancelIcon />
                    )}
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    {_includes(programSelection, 2) ? (
                      <CheckIcon />
                    ) : (
                      <CancelIcon />
                    )}
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    {_includes(programSelection, 3) ? (
                      <CheckIcon />
                    ) : (
                      <CancelIcon />
                    )}
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    {_includes(programSelection, 4) ? (
                      <CheckIcon />
                    ) : (
                      <CancelIcon />
                    )}
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    {list?.forminstructions ? (
                      <Fragment>
                        <ActionButton
                          path={`/health-checkup-program/form-instructions/${list?.id}/add/${list?.forminstructions?.id}`}
                          icon={<EditIcon />}
                          title='Edit'
                        />
                        {_includes(programSelection, 1) &&
                          !hidePhysicianFormCustomization && (
                            <ActionButton
                              path={`/health-checkup-program/form-instructions/${list?.id}/physician/${list?.forminstructions?.id}`}
                              icon={<UserIcon />}
                              title='Physician Form Customization'
                            />
                          )}
                        {_includes(programSelection, 2) && (
                          <ActionButton
                            path={`/health-checkup-program/form-instructions/${list?.id}/dental/${list?.forminstructions?.id}`}
                            icon={<DentalIcon />}
                            title='Dental Form Customization'
                          />
                        )}
                        {_includes(programSelection, 3) && (
                          <ActionButton
                            path={`/health-checkup-program/form-instructions/${list?.id}/optometrist/${list?.forminstructions?.id}`}
                            icon={<PreviewIcon />}
                            title='Optometrist Form Customization'
                          />
                        )}
                        {_includes(programSelection, 4) && (
                          <ActionButton
                            path={`/health-checkup-program/form-instructions/${list?.id}/tobacco/${list?.forminstructions?.id}`}
                            icon={<TobaccoIcon />}
                            title='Tobacco Cessation Program Instruction'
                          />
                        )}
                      </Fragment>
                    ) : (
                      <ActionButton
                        path={`/health-checkup-program/form-instructions/${list?.id}/add`}
                        icon={<AddIcon />}
                        title='Add Form Instruction'
                      />
                    )}
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
