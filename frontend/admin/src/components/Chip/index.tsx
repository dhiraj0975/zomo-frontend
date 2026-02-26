// Libraries
import Chip from '@mui/material/Chip';
import styled from '@emotion/styled';

const ChipStyled: any = styled(Chip, {
  shouldForwardProp: (prop) => !['textColor', 'backgroundColor'].includes(prop),
})`
  &&.MuiChip-root {
    background-color: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--color-box-background)'};
    color: ${({ textColor }: any) => textColor || 'var(--color-common-icon)'};
    font-family: unset;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
`;

const ChipWrapper = ({ label, backgroundColor, textColor, onClick }: any) => {
  return (
    <ChipStyled
      label={label}
      backgroundColor={backgroundColor}
      textColor={textColor}
      onClick={onClick}
    />
  );
};

export default ChipWrapper;
