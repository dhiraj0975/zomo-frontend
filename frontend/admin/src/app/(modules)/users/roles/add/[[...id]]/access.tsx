// Libraries
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';

// Utils
import { pluginList } from '@common/mocks/organizations';

const Access = ({ formik }: any) => {
  const handlePlugins = (plugin: string) => {
    let newList: string[] = [...formik?.values?.accessCheckList];
    if (_includes(newList, plugin)) {
      newList = _filter(newList, (list: string) => list !== plugin);
    } else {
      newList = [...newList, plugin];
    }
    formik.setFieldValue('accessCheckList', newList);
  };

  return (
    <Box display='flex' flexWrap='wrap' columnGap={2} rowGap={2.5}>
      {_map(pluginList, (list, index) => (
        <Box key={index} width={185}>
          <SingleButton
            title={list?.name}
            checked={_includes(formik?.values?.accessCheckList, list?.id)}
            onClick={() => handlePlugins(list?.id)}
          />
        </Box>
      ))}
    </Box>
  );
};

export default Access;
