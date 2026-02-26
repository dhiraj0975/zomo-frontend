// Libraries
import DOMPurify from 'dompurify';
import _isEmpty from 'lodash/isEmpty';

const sanitizeHTML = (html: string): string => {
  if (!html) return '';

  // Decode entities
  if (typeof window !== 'undefined') {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    html = txt.value;
  }

  // Sanitize & normalize links
  return DOMPurify.sanitize(html)
    .replace(/<a\s+(.*?)href="(?!https?:\/\/)(.*?)"/g, '<a $1href="https://$2"')
    .replace(/<a /g, '<a target="_blank" rel="noopener noreferrer" ')
    .replace(/<(?!\/?a\b)[^>]*>/gi, '')
    .replace(/&nbsp;/g, '')
    .replace(/&amp;/g, ''); // strip non-<a> tags
};

export const useTruncatedHTML = (description: string, maxChar: number) => {
  const finalHTML = sanitizeHTML(description);

  const getDisplayText = () => {
    if (finalHTML.length <= maxChar) return finalHTML;

    let effectiveMaxChar = maxChar;
    const truncated = finalHTML.substring(0, maxChar);

    // Handle open/close <a> imbalance
    const openTags = truncated.match(/<a/g) || [];
    const closeTags = truncated.match(/<\/a>/g) || [];

    if (openTags.length !== closeTags.length) {
      effectiveMaxChar += 150; // extend slice to keep <a> balanced
    }

    return `${finalHTML.substring(0, effectiveMaxChar)} ...`;
  };

  return {
    finalHTML,
    displayText: getDisplayText(),
    isTruncated: finalHTML.length > maxChar,
  };
};
