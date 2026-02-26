// Libraries
import { PropsWithChildren, useLayoutEffect, useRef, useState } from 'react';
import Modal from '@mui/material/Modal';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

// Utils
import ActionButton from '@/components/Table/actionButton';

// Icon
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from '@/contexts/LangContext';
import RenderHTMLTexts from '../HTMLText';

const CardStyled: any = styled(Card, {
  shouldForwardProp: (prop) =>
    ![
      'minWidth',
      'backgroundColor',
      'headerBackgroundColor',
      'boxShadow',
      'backgroundImage',
      'height',
      'minHeight',
      'breakPoints',
    ].includes(prop),
})`
  &&.MuiPaper-root {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: ${({ width }: any) => width || 100}px;
    min-width: ${({ minWidth }: any) => minWidth};
    background-color: ${({ backgroundColor }: any) =>
      backgroundColor || 'var(--card-background-color)'};
    border-radius: 12px;
    box-shadow: ${({ boxShadow }: any) =>
      boxShadow || '0px 4px 12px rgba(0, 0, 0, 0.1)'};
    background-image: ${({ backgroundImage }: any) => backgroundImage};

    &:focus-visible {
      outline: none;
    }

    ${({ breakPoints }: any) => breakPoints} {
      width: 80%;
    }
  }

  .content-section {
    overflow: auto;
    max-height: ${({ height }: any) => height || 'calc(100vh - 5rem)'};
    min-height: ${({ minHeight }: any) => minHeight};
    color: var(--body-text-color);

    .header-section {
      z-index: 9;
      position: fixed;
      width: 100%;
      padding: 1.5rem;
      border-top-right-radius: 12px;
      border-top-left-radius: 12px;
      background-color: ${({ headerBackgroundColor }: any) =>
        headerBackgroundColor || 'var(--card-background-color)'};
    }

    .title-section {
      text-overflow: inherit;
      white-space: inherit;
      overflow: inherit;
      word-break: break-word;
    }

    .footer-section {
      display: flex;
      justify-content: center;
      align-items: center;
      grid-gap: 10px;
      margin-top: 30px;
    }
  }
`;

const ModalStyled = ({
  title,
  open,
  minWidth,
  width,
  onClose,
  iconCloseAction,
  children,
  closeButton,
  color,
  backgroundColor,
  backgroundImage,
  boxShadow,
  titleName,
  stickyHeader = false,
  headerBackgroundColor,
  height,
  RenderHTMLText = false,
  minHeight,
  breakPoints,
  onClick,
  overflow = 'inherit',
}: PropsWithChildren<any>) => {
  const { t } = useTranslation();
  const headerRef: any = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useLayoutEffect(() => {
    if (!stickyHeader) return;

    const measure = () => {
      if (headerRef.current) {
        const height = headerRef.current.offsetHeight;
        setHeaderHeight((prev) => (prev !== height ? height : prev));
      }
    };

    // Use requestAnimationFrame for better timing than setTimeout
    const raf = requestAnimationFrame(measure);

    // Re-measure on window resize
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [stickyHeader, title, open]);

  return (
    <Modal open={open} onClose={onClose} disableEnforceFocus onClick={onClick}>
      <CardStyled
        className='modal-card'
        width={width}
        minWidth={minWidth}
        backgroundColor={backgroundColor}
        headerBackgroundColor={headerBackgroundColor}
        boxShadow={boxShadow}
        height={height}
        minHeight={minHeight}
        backgroundImage={backgroundImage}
        sx={{
          overflow: overflow,
        }}
        breakPoints={`@media (min-width: 320px) and (max-width: ${
          breakPoints || 1199
        }px)`}
      >
        <Box
          className='content-section'
          sx={{ padding: stickyHeader ? '0' : '24px' }}
        >
          {title && (
            <Box
              ref={stickyHeader ? headerRef : undefined}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom:
                  (closeButton || title) && stickyHeader
                    ? '1px solid var(--border-color)'
                    : 'none',
                paddingBottom: closeButton ? '16px' : '24px',
                marginBottom: closeButton ? '16px' : '0',
                wordBreak: 'break-all',
                backgroundColor: headerBackgroundColor,
              }}
              className={stickyHeader && 'header-section'}
            >
              {title && (
                <Typography
                  variant='h2'
                  fontSize={'1.25rem'}
                  fontWeight={600}
                  fontFamily={'unset'}
                  color={
                    color || 'var(--primary-second-button-background-color)'
                  }
                  className={titleName && 'title-section'}
                  noWrap
                  title={t(title)}
                  lineHeight='normal'
                >
                  {RenderHTMLText ? (
                    <RenderHTMLTexts text={title} wordBreak='break-word' />
                  ) : (
                    t(title)
                  )}
                </Typography>
              )}
              {closeButton && (
                <ActionButton
                  icon={<CloseIcon />}
                  title='Close'
                  onClick={iconCloseAction || onClose}
                  mr='0'
                />
              )}
            </Box>
          )}
          {!title && closeButton && (
            <Box
              ref={stickyHeader ? headerRef : undefined}
              className={stickyHeader && 'header-section'}
              display='flex'
              justifyContent='flex-end'
              mt={1}
            >
              <ActionButton
                icon={<CloseIcon width={18} height={18} />}
                title='Close'
                onClick={onClose}
                mr='0'
              />
            </Box>
          )}
          <Box
            marginTop={
              stickyHeader
                ? headerHeight !== 0
                  ? `${headerHeight}px`
                  : '80px'
                : '0px'
            }
            padding={stickyHeader ? '24px' : '0px'}
          >
            {children}
          </Box>
        </Box>
      </CardStyled>
    </Modal>
  );
};

export default ModalStyled;
