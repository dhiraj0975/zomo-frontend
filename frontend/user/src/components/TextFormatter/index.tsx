'use client';

import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { EMPTY_STRING } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import { Editor } from '@tinymce/tinymce-react';
import React, { forwardRef, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RootState, useSelector } from '@/redux/store';
import InfoButton from '../InfoButton';

interface TextFormatterProps {
  editorKey?: string;
  formik: any;
  name: string;
  label?: string;
  placeholder?: string;
  value?: string;
  required?: boolean;
  fieldTouched?: any;
  fieldError?: any;
  mb?: number;
  ml?: number;
  height?: any;
  width?: any;
  onChange?: (html: string) => void;
  onSetup?: (editor: any) => void;
  onBlur?: any;
  helperText?: string;
  loading?: boolean;
  customToolbar?: string;
  disabled?: boolean;
}

const BoxStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['error'].includes(prop),
})`
  .tox-tinymce {
    border-radius: 6px;
    border: 1px solid;
    border-color: ${({ error }: any) =>
      error ? 'var(--error-text-color)' : 'var(--input-border-color)'};
    z-index: 0 !important;
  }

  .tox-editor-header {
    padding: 0 !important;
    box-shadow: none !important;
    background-color: var(--transparent) !important;
  }

  .tox-toolbar,
  .tox-edit-area__iframe,
  .tox-toolbar__overflow,
  .tox-statusbar,
  .tox-toolbar__primary,
  .tox-toolbar-overlord,
  .tox-tbtn,
  .tox-number-input {
    background-color: var(--transparent) !important;
  }

  .tox-tbtn--enabled {
    background: var(--primary-button-background-color) !important;
  }

  .tox .tox-number-input .tox-input-wrapper:has(input:focus)::after {
    box-shadow: 0 0 0 1px var(--input-border-color);
  }

  // .tox-toolbar__primary {
  //   border-bottom: 1px solid var(--input-border-color);
  // }

  .tox .tox-edit-area::before {
    border: none;
  }

  .tox:not([dir='rtl']) .tox-toolbar__group:not(:last-of-type),
  .tox .tox-statusbar,
  .tox-toolbar__group {
    border-right: 1px solid;
    border-color: var(--input-border-color);
  }

  // .tox .tox-toolbar,
  .tox-toolbar-overlord {
    background: url('data:image/svg+xml;charset=utf8,%3Csvg height="39px" viewBox="0 0 40 39px" width="40" xmlns="http://www.w3.org/2000/svg"%3E%3Crect x="0" y="38px" width="100" height="1" fill="var(--input-border-color)"%3E%3C/rect%3E%3C/svg%3E')
      left 0 top 0 var(--white-color);
  }
`;

const TextFormatter = forwardRef<any, TextFormatterProps>(
  (
    {
      editorKey,
      formik,
      name,
      label,
      placeholder,
      value,
      required,
      fieldTouched,
      fieldError,
      mb,
      ml,
      height,
      width,
      onChange,
      onSetup,
      onBlur,
      helperText,
      loading,
      customToolbar,
      disabled = false,
    },
    ref
  ) => {
    const [themeToggleKey, setThemeToggleKey] = useState(0);
    const { theme } = useSelector((state: RootState) => state.commonSlice);

    const editorRef = useRef<any>(null);
    const { t } = useTranslation();
    const showError =
      (fieldTouched && fieldError) ||
      (formik.touched[name] && formik.errors[name]);

    const handleEditorChange = (content: any, editor: any) => {
      if (onChange) {
        onChange(content);
      } else {
        formik.setFieldValue(name, content);
      }
    };

    useEffect(() => {
      // Force reinitialization of the editor by updating the key
      setThemeToggleKey((prevKey) => prevKey + 1);
    }, [theme, editorKey]);

    if (loading) {
      return <Skeleton variant='rectangular' height={height || '200px'} />;
    }

    return (
      <Stack direction={'column'} gap={'8px'}>
        {(label || placeholder) && (
          <Box sx={{ display: 'inline-flex' }} alignItems={'center'}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t(label || '') || t(placeholder || '')}
            </Typography>
            <Typography ml={'2px'} color='var(--error-text-color)'>
              {required && '*'}
            </Typography>
            {helperText && <InfoButton content={helperText} />}
          </Box>
        )}
        <BoxStyled
          marginBottom={showError ? 0.25 : mb || 0}
          marginLeft={ml || 0}
          error={showError ? true : false}
          width={width}
        >
          <Editor
            key={themeToggleKey} // Change key to force re-render
            tinymceScriptSrc='https://cdn.jsdelivr.net/npm/tinymce@7.9.1/tinymce.min.js'
            licenseKey='gpl'
            value={value || formik.values[name] || EMPTY_STRING}
            textareaName={name}
            disabled={disabled}
            init={{
              // placeholder: placeholder ? t(placeholder) : '',
              placeholder: '',
              height: height || '200px',
              menubar: false,
              branding: false,
              relative_urls: false,
              remove_script_host: false,
              convert_urls: false,
              document_base_url: '',
              paste_data_images: false,
              automatic_uploads: false,
              plugins:
                'code image link lists advlist table charmap nonbreaking insertdatetime advlist lists wordcount',
              toolbar: `code undo redo | fontfamily | fontsizeinput | blocks | lineheight | bold italic underline strikethrough forecolor backcolor |  \
               alignleft aligncenter alignright | outdent indent | numlist bullist | removeformat link image table \
               ${customToolbar || ''}`,
              toolbar_mode: 'sliding',
              lineheight_formats: '1 1.2 1.3 1.4 1.5 2',
              content_style:
                'body { background-color:transparent; font-family:Epilogue,Roboto,Helvetica,Arial,sans-serif; font-size:14px }',
              ...(onSetup ? { setup: onSetup } : {}),
              skin: theme === 'dark' ? 'oxide-dark' : 'oxide',
              content_css: theme === 'dark' ? 'dark' : 'default',
            }}
            onEditorChange={handleEditorChange}
            onBlur={onBlur}
            ref={ref}
            onInit={(evt: any, editor: any) => (editorRef.current = editor)}
          />
        </BoxStyled>
        {showError && (
          <Typography
            variant='caption'
            mb={'5px'}
            color='var(--error-text-color)'
          >
            {fieldError || formik.errors[name]}
          </Typography>
        )}
      </Stack>
    );
  }
);

export default TextFormatter;
