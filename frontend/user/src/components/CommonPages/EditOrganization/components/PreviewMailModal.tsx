// Libraries
import React, { SetStateAction } from 'react';

// Common Components
import RenderHTMLText from '@/components/HTMLText';
import ModalStyled from '@/components/Modal';

interface Props {
  value: string;
  openPreview: boolean;
  setOpenPreview: SetStateAction<any>;
}

const PreviewMailModal = ({ value, openPreview, setOpenPreview }: Props) => {
  return (
    <ModalStyled
      open={openPreview}
      width={800}
      closeButton={true}
      title={'User Welcome Email'}
      onClose={() => setOpenPreview(!openPreview)}
      stickyHeader
    >
      <RenderHTMLText text={`<p>Hello %First Name%,</p><br>`} />
      <RenderHTMLText text={value} />
      <RenderHTMLText
        text={`<br><p>Below are the details to login.</p><p><b>Username:</b> %Username%</p><p><b>Password:</b> %Password%</p><br><p>Link: <a href="https://www.preventioncloud.com">http://www.preventioncloud.com</a></p><br><p>Thank you,</p><br><p>Prevention Cloud Support Team</p><p><a href="mailto:support@zomohealth.com">support@zomohealth.com</a></p>`}
      />
    </ModalStyled>
  );
};

export default PreviewMailModal;
