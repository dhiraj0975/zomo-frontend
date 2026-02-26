import styled from '@emotion/styled';

export const TaskAdvanceFilterWrap = styled.div`
  &.small-btn {
    .filter_button {
      height: 40px;
    }
  }
  .filter_button {
    border: 1px solid var(--border-color);
    border-radius: 10px;
    height: 48px;
    width: auto;
    background-color: var(--gray-background);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 10px 8px;
    font: 400 14px/19px var(--font-inter);
    svg {
      height: 20px;
      width: 20px;
      fill: none;
      path {
        stroke: var(--text-color);
      }
    }
    @media (max-width: 1500px) {
      height: 46px;
    }
  }

  &.filter-visible {
    .filter-button-visible {
      max-width: 120px;
      width: auto;
    }

    .filter-button-visible.filter-indicator {
      background-color: var(--side-bar-active-color);

      svg > path {
        stroke: var(--primary-color);
      }

      span {
        color: var(--primary-color);
      }
    }
  }
`;
