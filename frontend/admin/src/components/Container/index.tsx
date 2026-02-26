// Libraries
import Container from "@mui/material/Container";
import styled from '@emotion/styled';

const ContainerStyled = styled(Container)`
  &&.MuiContainer-root {
    padding: 0;

    @media (min-width: 1200px) {
      max-width: 1655px;
    }
  }
`;

export default function ContainerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ContainerStyled>{children}</ContainerStyled>;
}
