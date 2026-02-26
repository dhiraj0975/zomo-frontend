// Icons
import { CheckBoxIcon, UnCheckBoxIcon } from '@/images/icons';

const CheckBoxButton = ({
  checked,
  color,
  onClick,
}: {
  checked: boolean;
  color?: string;
  onClick?: () => void;
}) => {
  return checked ? (
    <CheckBoxIcon color={color} onClick={onClick} />
  ) : (
    <UnCheckBoxIcon color={color} onClick={onClick} />
  );
};

export default CheckBoxButton;
