// Libraries
import Box from '@mui/material/Box';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

// Common Components
import TableContainer from '@/components/Table';
import { CustomTableCell } from '@/styles/common';

// Utils
import { campaignActivitiesDetailsColumns } from '@/utils/tableColumns';
import { EMPTY_STRING, EMPTY_FIELD } from '@common/constants/defaults';

const ActivitiesDetails = ({ activities }: any) => {
  return (
    <Box marginBottom={2.5}>
      <Typography
        fontSize={18}
        color='var(--color-common-text)'
        marginBottom={2.25}
      >
        Activities Details
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              campaignActivitiesDetailsColumns,
              (column: any, index: number) => (
                <CustomTableCell
                  key={index}
                  align={column?.align}
                  columnMinWidth={column?.minWidth}
                >
                  {column.title}
                </CustomTableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {_map(activities, (list: any, index) => {
            let minimumActivityCheck = EMPTY_FIELD;
            if (list?.activity_id === 8784) {
              if (list?.frequincy === 'U') {
                minimumActivityCheck = EMPTY_FIELD;
              }
              minimumActivityCheck = list?.min_act_req_camp;
            }
            return (
              <TableRow key={index}>
                <TableCell>
                  {list?.activity_name}{' '}
                  {list?.cust_name ? `(${list?.cust_name})` : EMPTY_STRING}
                  {list?.interlinks && (
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color='var(--color-title)'
                    >
                      <Typography
                        variant='caption'
                        fontSize={{ lg: 14, xl: 16 }}
                        marginRight={0.375}
                      >
                        Interlink :
                      </Typography>
                      {list?.interlinks?.linktitle}
                    </Typography>
                  )}
                  {list?.altactivity && (
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color='var(--color-title)'
                    >
                      <Typography
                        variant='caption'
                        fontSize={{ lg: 14, xl: 16 }}
                        marginRight={0.375}
                      >
                        Alternative :
                      </Typography>
                      {list?.altactivity?.activity_name}
                    </Typography>
                  )}
                  {list?.videos && (
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color='var(--color-title)'
                    >
                      <Typography
                        variant='caption'
                        fontSize={{ lg: 14, xl: 16 }}
                        marginRight={0.375}
                      >
                        Video :
                      </Typography>
                      {list?.videos?.name}
                    </Typography>
                  )}
                  {list?.post && (
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color='var(--color-title)'
                    >
                      <Typography
                        variant='caption'
                        fontSize={{ lg: 14, xl: 16 }}
                        marginRight={0.375}
                      >
                        Post :
                      </Typography>
                      {list?.post?.title}
                    </Typography>
                  )}
                </TableCell>
                <TableCell>{list?.category?.category_name}</TableCell>
                <TableCell>{list?.quentity}</TableCell>
                <TableCell>{list?.required_by_user}</TableCell>
                <TableCell>{list?.required_by_spouse}</TableCell>
                <TableCell>{list?.frequincy}</TableCell>
                <TableCell>{list?.frequincy_max_point}</TableCell>
                <TableCell>{list?.steps}</TableCell>
                <TableCell>{list?.point_for_each}</TableCell>
                <TableCell>{list?.max_point}</TableCell>
                <TableCell>{list?.order_id}</TableCell>
                <TableCell>{minimumActivityCheck}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default ActivitiesDetails;
