// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  tagsList: object | any;
  videosList: object | any;
}

const getDefaultValues = () => ({
  list: EMPTY_ARRAY,
  paginate: {
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  },
  filters: false,
  sorting: EMPTY_OBJECT,
});

const initialState: InitialState = {
  tagsList: getDefaultValues(),
  videosList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Emotional Well Being',
  initialState,
  reducers: {
    // Tags
    setTagsList(state, action: PayloadAction<any>) {
      state.tagsList = action.payload;
    },

    setTagsListActions(state, action: PayloadAction<any>) {
      const { id, newValues } = action.payload;
      const updateRecord = _find(state.tagsList?.list, { id: id });
      if (updateRecord) {
        updateRecord['name'] = newValues;
      }
    },

    // Videos
    setVideosList(state, action: PayloadAction<any>) {
      state.videosList = action.payload;
    },
  },
});

export const { setTagsList, setTagsListActions, setVideosList } = slice.actions;

export default slice.reducer;
