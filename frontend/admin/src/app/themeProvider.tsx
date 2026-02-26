'use client';

// Libraries
import { createTheme, ThemeProvider, PaletteMode } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const palette = (mode: PaletteMode) => ({
  mode,
});

const typography = {
  allVariants: {
    wordBreak: 'break-word' as const,
  },
  h1: {
    fontSize: '20px',
    fontFamily: 'unset',
    fontWeight: 600,
    color: 'var(--color-common-text)',
  },
  h2: {
    fontSize: '22px',
    fontFamily: 'unset',
    fontWeight: 600,
    color: 'var(--color-button-background-alt)',
  },
  body1: {
    fontSize: '14px',
    fontFamily: 'unset',
    fontWeight: 500,
    color: 'var(--color-common-text)',
  },
  caption: {
    fontSize: '14px',
    fontFamily: 'unset',
    fontWeight: 500,
    color: 'var(--color-common-text)',
  },
};

const ThemeProviders = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const theme = createTheme({
    palette: palette('light'),
    typography,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: 'var(--color-body-background)',
            fontFamily: 'var(--font-family)',
            fontSize: '14px',
            fontWeight: 400,
            color: 'var(--color-common-text)',
            letterSpacing: 'normal',
            height: '100%',
            padding: 0,
            margin: 0,
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeProviders;
