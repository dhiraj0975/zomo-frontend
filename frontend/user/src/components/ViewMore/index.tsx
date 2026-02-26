'use client';
import React, { Fragment, useEffect, useState } from 'react';
import ModalStyled from '../Modal';
import RenderHTMLText from '../HTMLText';
import Box from '@mui/material/Box';
import DOMPurify from 'dompurify';
import _isEmpty from 'lodash/isEmpty';
import { useTranslation } from '@/contexts/LangContext';

interface ViewMoreProps {
  description: string;
  maxChar?: number; // Keep this as optional number
  title?: any;
  disabled?: boolean;
  fontsize?: any;
  weight?: number;
  sx?: any;
  modelWidth?: number;
  marginTop?: string | number;
  marginBottom?: string | number;
  headerBackgroundColor?: string;
  titleColor?: string;
  className?: string;
  isResult?: boolean;
  withLins?: boolean;
  additionalText?: any;
  stickyHeader?: boolean; // Add stickyHeader prop
  isDisplayReadMore?: boolean; // Add isDisplayReadMore prop
}

const ViewMore = ({
  description,
  title = 'Description',
  maxChar = 50,
  disabled = false,
  fontsize = '0.875rem',
  weight = 400,
  sx,
  modelWidth = 600,
  marginTop,
  marginBottom,
  headerBackgroundColor,
  titleColor,
  className,
  additionalText,
  stickyHeader = true,
  isResult = false,
  withLins = false,
  isDisplayReadMore = false,
}: ViewMoreProps) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [linkAvai, setLinkAvai] = useState(false);
  // Function to decode HTML entities
  const decodeHTMLEntities = (html: string) => {
    if (typeof window === 'undefined') return html;
    const txt = document?.createElement('textarea');
    txt.innerHTML = html;
    return txt?.value;
  };

  const decodedHTML = decodeHTMLEntities(description);
  const sanitizedHTML = DOMPurify.sanitize(decodedHTML);

  const finalHTML = sanitizedHTML
    ?.replace(
      /<a\s+(.*?)href="(?!https?:\/\/)(.*?)"/g,
      '<a $1href="https://$2"'
    )
    ?.replace(/<a /g, '<a target="_blank" rel="noopener noreferrer" ')
    ?.replace(/<(?!\/?a\b)[^>]*>/gi, '');

  const getDisplayText = () => {
    let effectiveMaxChar = maxChar;
    let truncated = finalHTML?.substring(0, maxChar);
    const openATag = truncated?.match(/<a/g);
    const closeATag = truncated?.match(/<\/a>/g);

    if (!_isEmpty(openATag) && !_isEmpty(closeATag)) {
      effectiveMaxChar = maxChar + 150;
    }
    if (isDisplayReadMore || finalHTML.length > maxChar) {
      return `${finalHTML?.substring(0, effectiveMaxChar)} ...`;
    }
    return finalHTML;
  };

  const handleReadMoreClick = (event: any) => {
    event?.preventDefault();
    event?.stopPropagation(); // Prevent parent click event
    if (!disabled) setOpen(true);
  };

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  const onClose = (event: any) => {
    event?.preventDefault();
    event?.stopPropagation(); // Prevent parent click event
    setOpen(false);
  };

  return (
    <Fragment>
      <ModalStyled
        open={open}
        onClose={onClose}
        // to fix https://linear.app/zomo-health/issue/ZOMO-521/8-visit-the-world-challenge-link-issue.
        onClick={(event: any) => {
          // https://linear.app/zomo-health/issue/ZOMO-3758/8-hra-result-page-link-issue
          const target = event?.target as HTMLElement;
          const anchorElement =
            target?.tagName === 'A' ? target : target?.closest('a');
          if (anchorElement) {
            return;
          }
          if (!linkAvai) {
            event?.preventDefault();
            event?.stopPropagation();
          }
        }}
        width={modelWidth} // Responsive width
        closeButton={true}
        title={title}
        stickyHeader={stickyHeader}
        titleName
        color={titleColor}
        headerBackgroundColor={headerBackgroundColor}
      >
        {additionalText &&
          (isResult ? (
            <RenderHTMLText
              text={additionalText}
              sx={{ mb: 1, ...(sx || {}) }}
            />
          ) : (
            <Box mb={1}>{additionalText}</Box>
          ))}
        <RenderHTMLText
          sx={{
            ...(sx || {}),
          }}
          text={description}
          wordBreak='break-word'
          checkLinkAvailable={(checkLink: any) => {
            setLinkAvai(checkLink);
          }}
        />
      </ModalStyled>
      <Box
        sx={{
          ...(disabled && { color: '#000000' }), // Change color if disabled
          marginTop: marginTop,
          marginBottom: marginBottom,
        }}
        className={className}
      >
        <RenderHTMLText
          text={`${
            getDisplayText() +
            (isDisplayReadMore || finalHTML.length > maxChar
              ? `<span style="color: var(--link-color)" class="read-more"> ${t(
                  'Read more'
                )} ></span>`
              : '')
          }`}
          sx={{
            ...(sx || {}), // Allow additional styles via sx
            fontSize: `${fontsize}`,
            fontWeight: weight,
            lineHeight: 1.5,
            display: 'block', // Use flex to keep items inline
            wordBreak: 'break-word',
          }}
          onClick={handleReadMoreClick}
          checkLinkAvailable={(checkLink: any) => {
            setLinkAvai(checkLink);
          }}
        />
      </Box>
    </Fragment>
  );
};

export default ViewMore;
