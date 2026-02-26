export const tooltipProps = {
  cursor: { fill: 'var(--bar-chart-band-color)' },
  contentStyle: {
    border: '1px solid var(--bar-chart-border-color)',
    backgroundColor: 'var(--bar-chart-tooltip-background-color)',
    backdropFilter: 'blur(5px)',
    borderRadius: '5px',
    padding: '7px',
  },
  labelStyle: {
    color: 'var(--bar-chart-text-color)',
    fontWeight: 'bold',
  },
  itemStyle: { color: 'var(--bar-chart-text-color)' },
  custom: {
    border: '1px solid #D9D9D9',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    backdropFilter: 'blur(5px)',
    borderRadius: '5px',
    padding: '7px',
  },
};
