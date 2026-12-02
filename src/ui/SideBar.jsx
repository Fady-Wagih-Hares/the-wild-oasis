import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";
import { device } from "../styles/breakpoints";
// import Uploader from "../data/Uploader";

const StyledSideBar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  min-height: 0;
  overflow-y: auto;

  @media ${device.laptop} {
    padding: 3.2rem 1.6rem;
  }

  /* Icon rail */
  @media ${device.tabletLg} {
    padding: 2.4rem 1.2rem;
    align-items: center;
    gap: 2.4rem;

    & img {
      height: auto;
      width: 6.4rem;
    }

    & nav {
      width: 100%;
    }
  }

  /* Bottom tab bar */
  @media ${device.tablet} {
    flex-direction: row;
    padding: 0.6rem 0.8rem;
    border-right: none;
    border-top: 1px solid var(--color-grey-100);
    overflow: visible;

    /* hide the logo, there is no room for it in the tab bar */
    & > div:first-child {
      display: none;
    }
  }
`;
const SideBar = () => {
  return (
    <StyledSideBar>
      <Logo />
      <MainNav />
      {/* <Uploader /> */}
    </StyledSideBar>
  );
};
export default SideBar;
