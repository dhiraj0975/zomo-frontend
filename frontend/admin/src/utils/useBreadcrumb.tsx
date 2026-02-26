// Libraries
import { useEffect } from 'react';

// Redux
import { useDispatch } from '@/redux/store';
import { setBreadcrumb } from '@/redux/slices/commonSlice';

export const useBreadcrumb = (title: string, list: any) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setBreadcrumb({ title, list }));
  }, []);
};
