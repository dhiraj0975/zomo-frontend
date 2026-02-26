// Libraries
import { useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Utils
import { EMPTY_ARRAY } from '@common/constants/defaults';

// Custom hook to manage checkbox selection handlers
export const useSelectionHandlers = (initialList: any = EMPTY_ARRAY) => {
  const [selectedAll, setSelectedAll] = useState(false);
  const [selected, setSelected] = useState<any>(EMPTY_ARRAY);

  const handleClearAllClick = () => {
    setSelectedAll(false);
    setSelected(EMPTY_ARRAY);
  };

  const handleSelectAllClick = (checkAll: boolean, key?: string) => {
    setSelectedAll(!checkAll);
    if (!checkAll) {
      setSelected(_map(initialList, key || 'id'));
    } else {
      setSelected(EMPTY_ARRAY);
    }
  };

  const handleSelectSingleClick = (rowId: number) => {
    setSelectedAll(false);
    if (_includes(selected, rowId)) {
      setSelected(_filter(selected, (id: number) => id !== rowId));
    } else {
      setSelected([...selected, rowId]);
      setSelectedAll(_size([...selected, rowId]) === _size(initialList));
    }
  };

  return {
    selectedAll,
    selected,
    setSelectedAll,
    setSelected,
    handleClearAllClick,
    handleSelectAllClick,
    handleSelectSingleClick,
  };
};
