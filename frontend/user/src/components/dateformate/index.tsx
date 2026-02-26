import React from 'react';

interface Props {
  date: string; // Input date string
}

const FormattedDate: React.FC<Props> = ({ date }) => {
  // Parse the input date string
  const parsedDate = new Date(date);

  // Define months array
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  // Get day, month, year, hours, and minutes
  const day = parsedDate.getDate();
  const month = months[parsedDate.getMonth()];
  const year = parsedDate.getFullYear();
  const hours = parsedDate.getHours();
  const minutes = parsedDate.getMinutes();

  // Format the date
  const formattedDate = `${day} ${month} ${year} ${hours}:${minutes}`;

  return <span>{formattedDate}</span>;
};

export default FormattedDate;
