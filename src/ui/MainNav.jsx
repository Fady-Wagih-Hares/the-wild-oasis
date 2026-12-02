import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineHome,
  HiOutlineHomeModern,
  HiOutlineUsers,
} from "react-icons/hi2";
import { device } from "../styles/breakpoints";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  @media ${device.tablet} {
    flex-direction: row;
    justify-content: space-around;
    gap: 0.4rem;

    & li {
      flex: 1;
    }
  }
`;
// we can pass some other component
const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }

  /* Icon rail (tablet) & bottom tab bar (mobile): icon on top, small label below */
  @media ${device.tabletLg} {
    &:link,
    &:visited {
      flex-direction: column;
      justify-content: center;
      gap: 0.4rem;
      padding: 1rem 0.4rem;
      font-size: 1.1rem;
      text-align: center;
      white-space: nowrap;
    }
  }

  @media ${device.tablet} {
    &:link,
    &:visited {
      padding: 0.6rem 0.2rem;
      gap: 0.2rem;
    }

    & svg {
      width: 2.2rem;
      height: 2.2rem;
    }
  }
`;

const MainNav = () => {
  return (
    <nav>
      <NavList>
        <li>
          {/* prevent refresh the entire page instead of Link */}
          <StyledNavLink to="/dashboard">
            <HiOutlineHome />
            <span>Home</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/bookings">
            <HiOutlineCalendarDays />
            <span>Bookings</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/cabins">
            <HiOutlineHomeModern />
            <span>Cabins</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/users">
            <HiOutlineUsers />
            <span>Users</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/settings">
            <HiOutlineCog6Tooth />
            <span>Settings</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  );
};
export default MainNav;
