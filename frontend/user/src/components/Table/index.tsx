// library
import React, { PropsWithChildren } from 'react';
import { Fragment } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import styled from '@emotion/styled';
import PaginationWrapper from './pagination';
import { TableContainerStyled } from '@/styles/common';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLText from '@/components/HTMLText';

const TableContainerWrapper: any = styled(TableContainer, {
  shouldForwardProp: (prop) =>
    ![
      'fontSize',
      'marginTop',
      'marginBottom',
      'maxHeight',
      'minHeight',
      'padding',
      'bodybackColor',
      'columnBackgroundColor',
      'borderBottom',
      'borderRadius',
      'headerBackgroundColor',
      'border',
    ].includes(prop),
})`
  ${(props: any) => TableContainerStyled(props)};
`;

export default function CustomTable({
  col,
  rowCount,
  colHtmlType,
  page,
  pagination,
  textAlign,
  minHeight,
  maxHeight,
  totalRecords,
  totalPages,
  handlePageChange,
  padding,
  limit,
  limitWrappers = true,
  sorting = false,
  minWidth,
  tableHead,
  bodybackColor,
  children,
  tableRef,
  headerBackgroundColor,
  columnBackgroundColor,
  checkComponent,
  multiCheckComponent,
  borderBottom,
  borderRadius,
  height,
  border,
  headerTextColor,
  headPadding,
}: PropsWithChildren<{
  col?: string[] | any;
  rowCount?: number;
  colHtmlType?: boolean;
  padding?: string;
  textAlign?: any;
  minHeight?: string;
  maxHeight?: string | any;
  minWidth?: string | any;
  totalRecords?: number;
  page?: number;
  handlePageChange?: any;
  limitWrappers?: boolean;
  totalPages?: number;
  limit?: number;
  sorting?: boolean;
  bodybackColor?: string;
  tableHead?: any;
  pagination?: boolean;
  tableRef?: any;
  headerBackgroundColor?: string;
  headerbackColor?: string;
  headerBorder?: string;
  columnBackgroundColor?: string;
  checkComponent?: any;
  multiCheckComponent?: any;
  borderBottom?: string;
  borderRadius?: string;
  height?: string;
  border?: string;
  headerTextColor?: string;
  headPadding?: string;
}>) {
  const { t } = useTranslation();
  return (
    <Fragment>
      <TableContainerWrapper
        padding={padding}
        maxHeight={maxHeight}
        minHeight={minHeight}
        height={height}
        ref={tableRef}
        bodybackColor={bodybackColor}
        columnBackgroundColor={columnBackgroundColor}
        headerBackgroundColor={headerBackgroundColor}
        borderBottom={borderBottom}
        borderRadius={borderRadius}
        border={border}
      >
        <Table
          sx={{
            minWidth: minWidth || 650,
          }}
          aria-label='simple table'
          stickyHeader
        >
          <TableHead>
            <TableRow
              sx={{
                color: headerTextColor || 'var(--icon-default-color)',
                padding: headPadding,
              }}
            >
              {sorting
                ? tableHead
                : _map(col, (item, index) =>
                    typeof item === 'object' ? (
                      <TableCell
                        key={index}
                        scope='col'
                        sx={{
                          ...item.style,
                          padding: padding || '16px 24px',
                          textAlign: { textAlign },
                        }}
                        {...item.attributes}
                      >
                        {item?.type === 'checkbox' ? (
                          multiCheckComponent ? (
                            multiCheckComponent(item)
                          ) : (
                            checkComponent
                          )
                        ) : colHtmlType ? (
                          <RenderHTMLText text={item.title} />
                        ) : (
                          t(item.title)
                        )}
                      </TableCell>
                    ) : (
                      <TableCell
                        key={index}
                        scope='col'
                        sx={{
                          padding: padding || '16px 24px',
                          textAlign: { textAlign },
                        }}
                      >
                        {t(item)}
                      </TableCell>
                    )
                  )}
            </TableRow>
          </TableHead>
          <TableBody>{children}</TableBody>
        </Table>
      </TableContainerWrapper>
      {pagination && (
        <PaginationWrapper
          total={totalRecords}
          limit={limit}
          pages={totalPages}
          page={page}
          handlePageChange={handlePageChange}
          limitWrapper={limitWrappers}
        />
      )}
    </Fragment>
  );
}
