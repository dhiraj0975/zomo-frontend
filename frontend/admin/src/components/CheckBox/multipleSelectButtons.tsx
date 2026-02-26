// Libraries
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _findIndex from 'lodash/findIndex';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';

// Utils
import { UNDEFINED } from '@common/constants/defaults';

const MultipleSelectButtons = ({
  data,
  flexDirection,
  marginLeft,
  marginBottom,
  handleChange,
  customRow,
  hideSelectAll,
}: any) => {
  const handleMultiChange = (parentId: string, childList: any) => {
    let newList: any = [...data];
    let findParent: any = _find(newList, { id: parentId });
    let findParentIndex: any = _findIndex(
      newList,
      (list: any) => list?.id === parentId
    );
    newList[findParentIndex] = {
      ...newList[findParentIndex],
      isChecked: !newList[findParentIndex].isChecked,
    };
    if (childList) {
      newList[findParentIndex].items = _map(findParent.items, (items) => {
        return {
          ...items,
          isChecked: !findParent.isChecked,
        };
      });
    }
    handleChange(newList);
  };

  const handleSingleChange = (parentId: number, childId: number) => {
    let newList: any = [...data];
    let findParent: any = _find(newList, { id: parentId });
    let findParentIndex: any = _findIndex(
      newList,
      (list: any) => list?.id === parentId
    );
    let findChildIndex: any = _findIndex(
      findParent.items,
      (list: any) => list?.id === childId
    );
    newList[findParentIndex] = {
      ...newList[findParentIndex],
      isChecked: false,
    };
    newList[findParentIndex].items[findChildIndex] = {
      ...newList[findParentIndex].items[findChildIndex],
      isChecked: !newList[findParentIndex].items[findChildIndex].isChecked,
    };

    // If check all items
    let isAllCheck = _filter(
      newList[findParentIndex].items,
      (items: any) => items?.isChecked
    );
    if (_size(isAllCheck) === _size(newList[findParentIndex].items)) {
      newList[findParentIndex] = {
        ...newList[findParentIndex],
        isChecked: true,
      };
    }
    handleChange(newList);
  };

  const fullWidth = flexDirection ? 12 : UNDEFINED;

  return _map(data, (list, index) => (
    <Box
      key={index}
      marginBottom={index === _size(data) - 1 ? 0 : marginBottom || 0}
    >
      {!hideSelectAll && (
        <Box marginBottom={2}>
          <SingleButton
            title={list?.title}
            checked={list?.isChecked}
            onClick={() => handleMultiChange(list?.id, list?.items)}
          />
        </Box>
      )}
      <Grid
        container
        flexDirection={flexDirection || 'row'}
        alignItems={flexDirection ? 'flex-start' : 'center'}
        spacing={2}
        columnSpacing={3}
        marginLeft={marginLeft || 0}
      >
        {_map(list.items, (items, index) => (
          <Grid
            size={{
              xs: 12,
              sm: fullWidth ?? 6,
              md: fullWidth ?? 4,
              lg: customRow || (fullWidth ?? 3),
            }}
            key={index}
          >
            <SingleButton
              title={items?.title}
              checked={items?.isChecked}
              onClick={() => handleSingleChange(list?.id, items?.id)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  ));
};

export default MultipleSelectButtons;
