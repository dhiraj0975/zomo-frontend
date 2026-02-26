'use client';

import DOMPurify from 'dompurify';
import Typography from '@mui/material/Typography';
import { TypographyProps } from '@mui/material/Typography';
import { useEffect } from 'react';

const RenderHTMLText = ({
  text,
  sx,
  onClick,
  wordBreak,
  color,
  checkLinkAvailable = () => {},
  ...rest
}: TypographyProps & {
  text: any;
  wordBreak?: any;
  checkLinkAvailable?: any;
}) => {
  // Step 1: Clean raw line breaks and escaped ones
  const cleanedText =
    typeof text === 'string'
      ? text
          .replace(/\\r\\n|\\n|\\r/g, ' ') // Remove escaped \r\n
          .replace(/(\r\n|\n|\r)+/g, ' ') // Remove actual newlines
      : text;

  // Function to decode HTML entities
  const decodeHTMLEntities = (html: string) => {
    if (typeof window === 'undefined') return html;
    const txt = document?.createElement('textarea');
    txt.innerHTML = html;
    return txt?.value;
  };

  const decodedHTML = decodeHTMLEntities(cleanedText);
  // Step 2: Sanitize the cleaned HTML
  const sanitizedHTML = DOMPurify.sanitize(decodedHTML);

  // Step 3: Ensure all <a> tags have absolute URLs
  const modifiedHTML = sanitizedHTML.replace(
    /<a\s+(.*?)href="(?!https?:\/\/)(.*?)"/g,
    '<a $1href="https://$2"'
  );

  // Step 4: Add security attributes to all links
  const finalHTML = modifiedHTML.replace(
    /<a /g,
    '<a target="_blank" rel="noopener noreferrer" '
  );

  useEffect(() => {
    // Check if the text contains any links
    const hasLinks = finalHTML.includes('<a ');
    checkLinkAvailable(hasLinks);
  }, []);

  return (
    <Typography
      sx={{
        ...(sx || {}),
        wordBreak: wordBreak || 'break-word',
        '& .read-more': {
          cursor: 'pointer',
        },
        '& a': {
          textDecoration: 'none',
          color: 'var(--link-color)',
        },
        '& a span, & a p, & a *': {
          color: 'inherit !important',
        },
        '& a:hover': {
          textDecoration: 'underline',
        },
        'p, span': {
          color: color || 'var(--card-text-color)',
        },
        '& p': {
          marginBottom: '0.5rem !important',
        },
      }}
      dangerouslySetInnerHTML={{ __html: finalHTML }}
      onClick={(e) => {
        if ((e.target as HTMLElement).classList.contains('read-more')) {
          onClick && onClick(e);
        }
      }}
      {...rest}
    />
  );
};

export default RenderHTMLText;
