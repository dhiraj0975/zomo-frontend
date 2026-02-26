import { useEffect, useState } from 'react';

const useIntersectionObserver = (
  targetIds: string[],
  options: IntersectionObserverInit,
  callback: (id: string) => void
) => {
  const [intersectedSections, setIntersectedSections] = useState<string[]>([]);

  useEffect(() => {
    const elements = targetIds
      .map((id) => document.querySelector(`#${id}`))
      .filter((el) => el !== null) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (
          entry.isIntersecting &&
          !intersectedSections.includes(entry.target.id)
        ) {
          setIntersectedSections((prev) => [...prev, entry.target.id]);
          callback(entry.target.id);
          observer.unobserve(entry.target); // Stop observing the intersected element
        }
      });
    }, options);

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect(); // Cleanup observer on unmount
  }, [targetIds, options, callback, intersectedSections]);

  return intersectedSections;
};

export default useIntersectionObserver;
