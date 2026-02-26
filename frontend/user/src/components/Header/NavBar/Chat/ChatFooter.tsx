'use client';

import React, { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import { SendSvg } from '@/images/header';
import AddReactionIcon from '@mui/icons-material/AddReaction';
import { RootState, useSelector } from '@/redux/store';

// Lazy load Emoji Picker to prevent SSR issues
const Picker: any = dynamic(() => import('emoji-picker-react'), { ssr: false });

const StyledTextField = styled(TextField)`
  background-color: var(--input-background-color);
  border-radius: 8px;
  width: -webkit-fill-available;

  /* Ensures emojis (especially flags) render properly */
  textarea,
  input {
    font-family: 'Segoe UI Emoji', 'Noto Color Emoji', 'Twemoji Mozilla',
      'Apple Color Emoji', 'EmojiOne Color', sans-serif !important;
    font-feature-settings: 'emoj' on;
    font-size: 16px;
    line-height: 1.5;
  }

  &:focus {
    outline: none;
    border: none;
    box-shadow: none;
  }

  &&.MuiFormControl-root {
    .MuiInputLabel-root.Mui-focused {
      color: var(--primary-button-background-color) !important;
    }

    .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused
      .MuiOutlinedInput-notchedOutline {
      border-color: var(--primary-button-background-color);
      border-width: 2px;
    }
  }
`;

interface ChatFooterProps {
  formik: any;
  isTeamChat: any;
}

const ChatFooter: React.FC<ChatFooterProps> = ({ formik, isTeamChat }) => {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const { theme } = useSelector((state: RootState) => state.commonSlice);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setShowPicker(false);
      }
    };

    if (showPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPicker]);

  const handleEmojiSelect = (emojiObject: any) => {
    formik.setFieldValue('title', formik.values.title + emojiObject.emoji);
  };

  const textFieldStyles = {
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: 'var(--input-border-color)',
    },
  };

  return (
    <Box
      sx={{
        width: '-webkit-fill-available',
        position: 'sticky',
      }}
    >
      <Divider
        sx={{
          borderColor: 'var(--light-text-color)',
          my: 1,
        }}
      />
      <Stack
        direction='row'
        padding={{ xs: isTeamChat ? '0px' : '16px 24px', sm: '16px 0 0' }}
        alignItems={'center'}
        gap={1.75}
      >
        {/* Emoji Picker Button */}
        <IconButton onClick={() => setShowPicker(!showPicker)} sx={{ p: 0 }}>
          <AddReactionIcon
            sx={{
              color: 'var(--primary-button-background-color)',
              fontSize: '30px',
            }}
          />
        </IconButton>

        {/* Emoji Picker */}
        {showPicker && (
          <Box
            ref={pickerRef}
            sx={{ position: 'absolute', bottom: 60, left: 10, zIndex: 10 }}
          >
            <Picker
              onEmojiClick={handleEmojiSelect}
              emojiSize={22}
              noCountryFlags={true}
              theme={
                theme === 'light' ? 'light' : theme === 'dark' ? 'dark' : 'auto'
              }
            />
          </Box>
        )}

        {/* Text Input */}
        <StyledTextField
          id='outlined-multiline-static'
          name='title'
          placeholder='Type Something...'
          multiline
          maxRows={4}
          fullWidth
          value={formik.values.title}
          onChange={formik.handleChange}
          onKeyDown={(e: any) => {
            if (e?.key === 'Enter' && !e?.shiftKey && !e?.ctrlKey) {
              e?.preventDefault();
              formik.handleSubmit();
            }
          }}
          sx={textFieldStyles}
          error={Boolean(formik.errors.title)}
          helperText={formik.errors.title}
          // InputProps={{
          //   endAdornment: Boolean(formik.errors.title) ? (
          //     <StyledInfoIcon />
          //   ) : null,
          // }}
        />

        {/* Send Button */}
        <IconButton
          aria-label='submit'
          onClick={formik.handleSubmit}
          sx={{
            p: 0,
            svg: {
              width: { xs: '30px', sm: '40px' },
              height: { xs: '30px', sm: '40px' },
            },
          }}
        >
          <SendSvg fillColor='var(--primary-button-background-color)' />
        </IconButton>
      </Stack>
    </Box>
  );
};

export default ChatFooter;
