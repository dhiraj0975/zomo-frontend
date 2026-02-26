// Libraries

// Icon
import InfoIcon from '@mui/icons-material/Info';
import CustomTooltip from '../Tooltip';
import { useTranslation } from '@/contexts/LangContext';

const InfoButton = ({ content }: any) => {
  const { t } = useTranslation();
  return (
    <CustomTooltip
      placement='right'
      title={t(content)}
      bgColor='var(--white-color)'
    >
      <InfoIcon
        fontSize='small'
        sx={{
          fill: 'var(--theme-color)',
          marginLeft: '5px !important',
          cursor: 'pointer',
        }}
      />
    </CustomTooltip>
  );
};

export default InfoButton;
