import { useSearchParams } from "react-router-dom";
import styled, { css } from "styled-components";
import { device } from "../styles/breakpoints";

const StyledFilter = styled.div`
  border: 1px solid var(--color-grey-100);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-sm);
  border-radius: var(--border-radius-sm);
  padding: 0.4rem;
  display: flex;
  gap: 0.4rem;
  max-width: 100%;

  /* phones: full-width segmented control, scrolls if the labels don't fit */
  @media ${device.mobile} {
    width: 100%;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;
const FilterButton = styled.button`
  /* 1. Base styles declared first */
  background-color: var(--color-grey-0);
  border: none;
  border-radius: var(--border-radius-sm);
  font-weight: 500;
  font-size: 1.4rem;
  padding: 0.44rem 0.8rem;
  transition: all 0.3s;
  white-space: nowrap;

  @media ${device.mobile} {
    flex: 1 0 auto;
    font-size: 1.3rem;
    padding: 0.6rem 0.8rem;
  }

  /* 2. Active styles override base styles */
  ${(props) =>
    props.$active &&
    css`
      background-color: var(--color-brand-600);
      color: var(--color-brand-50);
    `}

  /* 3. Hover only applies to unselected buttons */
  &:hover:not(:disabled) {
    background-color: var(--color-brand-600);
    color: var(--color-brand-50);
  }
`;

const Filter = ({ filterField, options }) => {
  // storing state in URL
  const [searchParams, setSearchParams] = useSearchParams(); // a little bit  similar to useState hook
  const currentFilter = searchParams.get(filterField) || options.at(0).value;
  // console.log(currentFilter);
  const handleOperations = (value) => {
    searchParams.set(filterField, value);
    // solve a bug when reach the last page and do unconfirmed filter
    if (searchParams.get("page")) searchParams.set("page", 1);

    setSearchParams(searchParams);
  };
  return (
    <StyledFilter>
      {/* when we click with any button here we need to update the URL state */}
      {options.map((option) => (
        <FilterButton
          key={option.value}
          onClick={() => handleOperations(option.value)}
          $active={currentFilter === option.value}
          disabled={currentFilter === option.value}>
          {option.label}
        </FilterButton>
      ))}
      {/* <FilterButton onClick={() => handleOperations("no-discount")}>
        No Discount
      </FilterButton>
      <FilterButton onClick={() => handleOperations("with-discount")}>
        With Discount
      </FilterButton> */}
    </StyledFilter>
  );
};
export default Filter;
