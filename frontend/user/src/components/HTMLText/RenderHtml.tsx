// Libraries
import DOMPurify from 'dompurify';

const HTMLText = ({ text }: any) => {
  const sanitizedHTML = DOMPurify.sanitize(text);
  return <span dangerouslySetInnerHTML={{ __html: sanitizedHTML }} />;
};

export default HTMLText;
