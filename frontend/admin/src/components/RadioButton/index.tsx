// Icons
import { CheckRadioIcon, UnCheckRadioIcon } from '@/images/icons';

const RadioButton = ({
  checked,
  onClick,
}: {
  checked: boolean;
  onClick?: () => void;
}) => {
  return checked ? (
    <CheckRadioIcon onClick={onClick} />
  ) : (
    <UnCheckRadioIcon onClick={onClick} />
  );
};

export default RadioButton;
