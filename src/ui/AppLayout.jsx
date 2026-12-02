import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import Header from "./Header";
import styled from "styled-components";
import { device } from "../styles/breakpoints";

const StyledAppLayout = styled.div`
  display: grid;
  /* minmax(0, 1fr) lets the main column shrink below its content width
     (wide tables / charts scroll inside themselves instead of the page) */
  grid-template-columns: 26rem minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  grid-template-areas:
    "sidebar header"
    "sidebar main";
  height: 100dvh;

  & > header {
    grid-area: header;
  }
  & > aside {
    grid-area: sidebar;
  }
  & > main {
    grid-area: main;
  }

  @media ${device.laptop} {
    grid-template-columns: 22rem minmax(0, 1fr);
  }

  /* Sidebar collapses into an icon rail */
  @media ${device.tabletLg} {
    grid-template-columns: 9.6rem minmax(0, 1fr);
  }

  /* Sidebar moves to the bottom as a tab bar */
  @media ${device.tablet} {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      "header"
      "main"
      "sidebar";
  }
`;
const Main = styled.main`
  background-color: var(--color-grey-50);

  padding: 4rem 4.8rem 6.4rem;
  overflow-x: hidden;
  overflow-y: auto;
  min-width: 0;

  @media ${device.laptop} {
    padding: 3.2rem 3.2rem 4.8rem;
  }

  @media ${device.tablet} {
    padding: 2.4rem 1.6rem 3.2rem;
  }
`;
const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media ${device.tablet} {
    gap: 2.4rem;
  }
`;
const AppLayout = () => {
  return (
    <StyledAppLayout>
      <Header />
      <SideBar />
      <Main>
        <Container>
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
};
export default AppLayout;
