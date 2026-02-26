// Scroll function using arrow buttons
export const scrollByArrows = (
  elementId: string,
  direction: 'left' | 'right',
  speed: number = 10, //(10 milliseconds between scroll steps)
  distance: number = 500, //(scroll 500 pixels)
  step: number = 500 //(scroll 500 pixels at a time)
) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  let scrollAmount = 0;
  const slideTimer = setInterval(() => {
    if (direction === 'left') {
      element.scrollLeft -= step;
    } else {
      element.scrollLeft += step;
    }
    scrollAmount += step;

    if (scrollAmount >= distance) {
      clearInterval(slideTimer);
    }
  }, speed);
};

// Auto scroll to a specific box by ID
export const scrollToBox = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest', // Adjusts how the box is aligned when scrolling
      inline: 'center',
    });
  }
};
