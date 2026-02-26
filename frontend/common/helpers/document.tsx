// Libraries
import Typography from '@mui/material/Typography';

// Utils
import { PRIVATE_BUCKET_IMAGE_TYPE } from '@common/constants/defaults';
import { EMPTY_STRING } from '@common/constants/defaults';

// Check Base64 strings generally start with 'data:image/'
export const isBase64 = (fileView: string) => {
  return /^data:image\/[a-zA-Z]+;base64,/.test(fileView);
};

// Use for convert base64 to file object
export const dataUrlToFile = async (
  dataUrl: any,
  fileName: any,
  mimeType: any
) => {
  const res = await fetch(dataUrl);
  const buf = await res.arrayBuffer();
  return new File([buf], fileName, { type: mimeType });
};

// Function to create private link
export const downloadPrivateDocument = (
  type: number,
  docId: number,
  link?: string
) => {
  return `${
    process.env.NEXT_PUBLIC_FRONT_END_URL
  }/download-document/${type}/${docId}${link ? `?url=${link}` : EMPTY_STRING}`;
};

// Function to create private link
export const createPrivateDocumentLink = (type: number, docId: number) => {
  return `${process.env.NEXT_PUBLIC_USER_FRONT_END_URL}/download-document/${type}/${docId}`;
};

// Function to open link in new tab with styling
export const downloadDocument = (type: number, link: string) => {
  return window.open(
    `${process.env.NEXT_PUBLIC_FRONT_END_URL}/download-document/${type}?url=${link}`,
    '_blank'
  );
};

// Function to open link in new tab with styling
export const downloadDocumentLink = (link: number | string, type: string) => {
  return window.open(createPrivateLink(link, type), '_blank');
};

// Function to download file from base64
export const downloadFileFromBase64 = (
  base64: any,
  fileName: string,
  mimeType = 'application/octet-stream'
) => {
  try {
    // Decode the base64 string to binary data
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    // Create a Blob from the binary data
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: mimeType });

    // Generate a temporary URL for the Blob
    const blobUrl = window.URL.createObjectURL(blob);

    // Create an anchor element for downloading
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;

    // Check for download attribute support or use fallback
    if (typeof link.download !== 'undefined') {
      // Use the anchor element for download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Cleanup: Revoke the Blob URL after download
      window.URL.revokeObjectURL(blobUrl);
      setTimeout(() => {
        window.close(); // Close the window after download
      }, 1000);
    } else {
      // Fallback for older browsers: use an iframe
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = blobUrl;
      document.body.appendChild(iframe);

      // Cleanup after download
      setTimeout(() => {
        document.body.removeChild(iframe);
        window.URL.revokeObjectURL(blobUrl);
        window.close(); // Close the window after download
      }, 1000);
    }
  } catch (error) {
    // Handle any errors that occur during the download process
  }
};

// Function to download all types of flies
export const downloadAllTypesOfFlies = async (fileUrl: string) => {
  if (!fileUrl) return;
  const fileName = fileUrl.split('/').pop() || 'downloaded_file';
  const link = document.createElement('a');
  link.href = fileUrl;
  link.setAttribute('download', fileName); // Hint browser to download
  link.setAttribute('target', '_blank'); // Fallback for browsers that ignore download attr
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Use for download CSV file
export const downloadCSVFile = (
  base64String: string,
  fileName: string,
  extension: string = 'csv'
) => {
  // https://linear.app/zomo-health/issue/ZOMO-3704/9-issues-identified-in-report-display-old-system-report-issue
  const binaryString = atob(base64String);
  const byteNumbers = new Array(binaryString?.length);
  for (let i = 0; i < binaryString?.length; i++) {
    byteNumbers[i] = binaryString.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const BOM = '\uFEFF';
  const blob = new Blob([BOM, byteArray], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.download = `${fileName}.${extension}`;
  link.href = window.URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Use for download XLSX file
export const downloadXLSXFile = (
  base64String: string,
  fileName: string,
  extension: string
) => {
  const byteCharacters = atob(base64String);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], {
    type:
      extension === 'pdf'
        ? 'application/pdf'
        : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const link = document.createElement('a');
  link.download = `${fileName}.${extension}`;
  link.href = window.URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const getBase64 = (img: any, callback: any) => {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result));
  reader.readAsDataURL(img);
};

// Function to create private link
export const createPrivateLink = (
  docName: number | string | undefined,
  type: string
) => {
  return type === PRIVATE_BUCKET_IMAGE_TYPE.DOCUMENT
    ? `${process.env.NEXT_PUBLIC_FRONT_END_URL}/download-document/${type}/${docName}`
    : `${process.env.NEXT_PUBLIC_FRONT_END_URL}/download-document/${type}?url=${docName}`;
};

// Function to open link in new tab with styling
export const downloadDocumentWithLink = (
  link: number | string | undefined,
  type: string
) => {
  return (
    <Typography
      color='var(--link-color)'
      onClick={() => window.open(createPrivateLink(link, type), '_blank')}
      className='cursor-pointer'
    >
      {createPrivateLink(link, type)}
    </Typography>
  );
};

export const copyPrivateDocumentLink = (
  link: number | string,
  type: string
) => {
  return navigator?.clipboard?.writeText(createPrivateLink(link, type));
};

export const directDownloadFile = (url: string, fileName: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
