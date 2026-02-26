interface CommonSvgProps {
  fill?: string;
}

export const UndoSVG: React.FC<CommonSvgProps> = ({
  fill = 'currentColor',
  ...props
}) => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill={fill}
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M18.4 10.6C16.55 8.99 14.15 8 11.5 8C6.85004 8 2.92004 11.03 1.54004 15.22L3.90004 16C4.95004 12.81 7.95004 10.5 11.5 10.5C13.45 10.5 15.23 11.22 16.62 12.38L13 16H22V7L18.4 10.6Z'
        fill={fill}
      />
    </svg>
  );
};
export const RedoSVG: React.FC<CommonSvgProps> = ({
  fill = 'currentColor',
  ...props
}) => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill={fill}
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M12.5 8C9.85 8 7.45 8.99 5.6 10.6L2 7V16H11L7.38 12.38C8.77 11.22 10.54 10.5 12.5 10.5C16.04 10.5 19.05 12.81 20.1 16L22.47 15.22C21.08 11.03 17.15 8 12.5 8Z'
        fill={fill}
      />
    </svg>
  );
};
