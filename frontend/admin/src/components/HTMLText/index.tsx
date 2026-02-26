// Libraries
import DOMPurify from 'dompurify';

const RenderHTMLText = ({ text }: any) => {
  const sanitizedHTML = DOMPurify.sanitize(text);
  return <span dangerouslySetInnerHTML={{ __html: sanitizedHTML }} />;
};

export default RenderHTMLText;
