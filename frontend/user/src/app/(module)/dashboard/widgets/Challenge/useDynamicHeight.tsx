import { useEffect, useRef, useState } from 'react';

const useDynamicHeight = (id: any, calculatedValue: any = 0) => {
  const ref = useRef<any>(null);
  const [height, setHeight] = useState('280px');

  useEffect(() => {
    if (!ref.current) {
      return;
    }
    const height = ref.current?.querySelector(`#${id}`)?.clientHeight || 0;
    setHeight(`calc(100% - ${height + 16 + calculatedValue}px)`);
  }, [id]);

  return { ref, height };
};
export default useDynamicHeight;
