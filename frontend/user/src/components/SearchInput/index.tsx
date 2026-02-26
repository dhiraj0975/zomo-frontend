import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import useMediaQuery from '@mui/material/useMediaQuery';
import ClearIcon from '@mui/icons-material/Clear';
import React, { useState } from 'react';
import styled from '@emotion/styled';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

interface SearchInputProps {
  placeholder: string;
  width?: string | number;
  margin?: string | number;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  onSearch?: () => void;
}

const StyledTextField = styled(TextField)<SearchInputProps | any>`
  && {
    width: ${({ width }) => width || '200px'};
    margin: ${({ margin }) => margin || '0px'};
  }
`;

const SearchInput: React.FC<SearchInputProps> = (props) => {
  const [inputValue, setInputValue] = useState(props?.value || '');

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    if (props?.onChange) {
      props?.onChange(event);
    }
  };

  const handleClear = () => {
    setInputValue('');
    if (props?.onClear) {
      props?.onClear();
    }
  };

  return (
    <div>
      <StyledTextField
        className='search_main'
        size='small'
        variant='outlined'
        value={inputValue}
        placeholder={props?.placeholder}
        onChange={handleChange}
        width={props?.width || (isMobile ? '265px' : '200px')}
        margin={props?.margin || (isMobile ? '15px 0px' : '0px')}
        InputProps={{
          startAdornment: (
            <InputAdornment position='end'>
              {inputValue && (
                <ClearIcon className='cursor-pointer' onClick={handleClear} />
              )}
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position='start'>
              <svg
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  opacity='0.7'
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M13.0123 11.4455C13.8849 10.2539 14.4068 8.79022 14.4068 7.2036C14.4068 3.23171 11.1753 0 7.20346 0C3.23162 0 0 3.23171 0 7.2036C0 11.1755 3.23162 14.407 7.20346 14.407C8.79014 14.407 10.2538 13.8852 11.4454 13.0126L14.4329 16L16 14.433L13.0123 11.4455ZM7.20346 12.1906C4.45344 12.1906 2.21653 9.95355 2.21653 7.2036C2.21653 4.45363 4.45344 2.21647 7.20346 2.21647C9.95346 2.21647 12.1904 4.45363 12.1904 7.2036C12.1904 9.95355 9.95346 12.1906 7.20346 12.1906Z'
                  fill='black'
                  fillOpacity='0.6'
                />
              </svg>
            </InputAdornment>
          ),
        }}
      />
    </div>
  );
};

export default SearchInput;
