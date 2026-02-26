// Libraries
import Tooltip from '@mui/material/Tooltip';
import styled from '@emotion/styled';

// Icons
import InfoIcon from '@mui/icons-material/Info';

const InfoIconStyled = styled(InfoIcon)`
  fill: var(--color-info-icon);
  margin-left: 8px !important;
  cursor: pointer;
`;

const InfoButton = ({ fontSize, content }: any) => {
  return (
    <Tooltip id='common-tooltip' placement='right' title={content}>
      <InfoIconStyled fontSize={fontSize || 'small'} />
    </Tooltip>
  );
};

export default InfoButton;
