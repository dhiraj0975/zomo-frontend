// Libraries
import Box from '@mui/material/Box';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import TableContainer from '@/components/Table';

// Utils
import { campaignChallengesDetailsColumns } from '@/utils/tableColumns';
import { campaignCheckList } from '../../mockData';

const ChallengesDetails = ({ challenges }: any) => {
  return (
    <Box>
      <Typography
        fontSize={18}
        color='var(--color-common-text)'
        marginBottom={2.25}
      >
        Challenges Details
      </Typography>
      <TableContainer>
        <TableHead>
          <TableRow>
            {_map(
              campaignChallengesDetailsColumns,
              (column: any, index: number) => (
                <TableCell
                  key={index}
                  align={column?.align}
                  width={column?.width}
                >
                  {column.title}
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {_map(challenges, (list: any, index) => {
            let howToGetRewards =
              _find(campaignCheckList?.challengeCheckList, {
                value: list?.reward_for,
              }) || campaignCheckList?.challengeCheckList[0];
            return (
              <TableRow key={index}>
                <TableCell>{list?.ch?.challenge_name}</TableCell>
                <TableCell>{list?.point}</TableCell>
                <TableCell>{howToGetRewards?.name}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default ChallengesDetails;
