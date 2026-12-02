import styled from "styled-components";
import { device } from "../styles/breakpoints";

const TableOperations = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.6rem;
  max-width: 100%;

  /* phones: filter and sort stacked, both full width */
  @media ${device.mobile} {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 1.2rem;
  }
`;

export default TableOperations;
