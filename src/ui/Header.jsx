import styled from "styled-components";
// import LogOut from "../features/authentication/LogOut";
import HeaderMenu from "./HeaderMenu";
import UserAvatar from "./../features/authentication/UserAvatar";
import { device } from "../styles/breakpoints";

const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1.8rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);
  display: flex;
  align-items: center;
  gap: 2.4rem;
  justify-content: flex-end;
  min-width: 0;

  @media ${device.laptop} {
    padding: 1.6rem 3.2rem;
  }

  @media ${device.tablet} {
    padding: 1.2rem 1.6rem;
    gap: 1.2rem;
    justify-content: space-between;
  }
`;

const Header = () => {
  return (
    <StyledHeader>
      <UserAvatar />
      <HeaderMenu />
    </StyledHeader>
  );
};
export default Header;
