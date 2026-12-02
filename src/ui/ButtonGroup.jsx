import styled from "styled-components";
import { device } from "../styles/breakpoints";

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
  flex-wrap: wrap;

  /* phones: full-width stacked buttons are easier to tap */
  @media ${device.mobile} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export default ButtonGroup;
