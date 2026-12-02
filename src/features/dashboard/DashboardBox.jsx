import styled from "styled-components";
import { device } from "../../styles/breakpoints";

const DashboardBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 3.2rem;

  display: flex;
  flex-direction: column;
  gap: 2.4rem;

  @media ${device.tablet} {
    padding: 2rem 1.6rem;
    gap: 1.6rem;
  }
`;

export default DashboardBox;
