// Libraries
import { Fragment } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';

// Common Components
import Label from '@/components/Input/label';

// Utils
import { EMPTY_STRING, UNDEFINED } from '@common/constants/defaults';

const BoxStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['error'].includes(prop),
})`
  .tox-tinymce {
    border-radius: 6px;
    border: 1px solid;
    border-color: ${({ error }: any) =>
      error ? 'var(--color-text-error)' : 'var(--color-input-text-border)'};
    z-index: 0 !important;
  }

  .tox-editor-header {
    padding: 0 !important;
    box-shadow: none !important;
    background-color: var(--color-transparent) !important;
  }

  .tox-toolbar,
  .tox-edit-area__iframe,
  .tox-statusbar,
  .tox-toolbar__primary,
  .tox-toolbar-overlord,
  .tox-tbtn,
  .tox-number-input {
    background-color: var(--color-transparent) !important;
  }

  .tox-tbtn--enabled {
    background: var(--color-button-background-secondary) !important;
  }

  .tox .tox-number-input .tox-input-wrapper:has(input:focus)::after {
    box-shadow: 0 0 0 1px var(--color-input-text-border);
  }

  .tox-toolbar__primary {
    border-bottom: 1px solid var(--color-input-text-border);
  }

  .tox .tox-edit-area::before {
    border: none;
  }

  .tox:not([dir='rtl']) .tox-toolbar__group:not(:last-of-type),
  .tox .tox-statusbar,
  .tox-toolbar__group {
    border-right: 1px solid;
    border-color: var(--color-input-text-border);
  }

  .tox .tox-toolbar {
    background: url('data:image/svg+xml;charset=utf8,%3Csvg height="39px" viewBox="0 0 40 39px" width="40" xmlns="http://www.w3.org/2000/svg"%3E%3Crect x="0" y="38px" width="100" height="1" fill="var(--color-input-text-border)"%3E%3C/rect%3E%3C/svg%3E')
      left 0 top 0 var(--color-white);
  }
`;

const TextFormatter = ({
  formik,
  name,
  label,
  value,
  required,
  fieldTouched,
  fieldError,
  onChange,
  onBlur,
  marginBottom,
  marginLeft,
  editorRef,
  height,
}: any) => {
  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);

  return (
    <Fragment>
      {label && <Label labelName={label} required={required} />}
      <BoxStyled
        marginBottom={showError ? 0.25 : marginBottom || 0}
        marginLeft={marginLeft || 0}
        error={showError ? true : UNDEFINED}
        name={name}
      >
        <Editor
          tinymceScriptSrc='https://cdn.jsdelivr.net/npm/tinymce@7.9.1/tinymce.min.js'
          licenseKey='gpl'
          onInit={(_evt: any, editor: any) => {
            if (editorRef) {
              editorRef.current = editor;
            }
          }}
          value={value || formik?.values[name] || EMPTY_STRING}
          init={{
            height: `${height || 300}px`,
            menubar: false,
            branding: false,
            resize: true,
            convert_urls: false,
            toolbar_mode: 'wrap',
            plugins:
              'code link lists advlist table charmap nonbreaking insertdatetime advlist lists wordcount',
            toolbar:
              'code undo redo | fontfamily | fontsizeinput | blocks | lineheight | bold italic underline strikethrough forecolor backcolor |  \
               alignleft aligncenter alignright | outdent indent | numlist bullist | removeformat link table',
            lineheight_formats: '1 1.2 1.3 1.4 1.5 2',
            content_style:
              'body { font-family:Roboto,Helvetica,Arial,sans-serif; font-size:12pt; }',
          }}
          onEditorChange={(html: any) => {
            name && formik.setFieldValue(name, html);
            onChange && onChange(html);
          }}
          onBlur={onBlur}
        />
      </BoxStyled>
      {showError && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {fieldError || formik.errors[name]}
        </Typography>
      )}
    </Fragment>
  );
};

export default TextFormatter;
