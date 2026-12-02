import styled from "styled-components";
import GlobalStyles from "./styles/GlobalStyles";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Heading from "./ui/Heading";
import Row from "./ui/Row";
// tagged template literals
// it will return a new component

// styling the app component
const StyledApp = styled.div`
  /* background-color: orangered; */
  padding: 20px;
`;
const App = () => {
  return (
    <>
      {/* this component does not accept any children so it must be sibling */}
      <GlobalStyles />
      <StyledApp>
        <Row type="vertical">
          <Row type="horizontal">
            <Heading as="h1">The Wild Oasis</Heading>
            <div>
              <Heading as="h2">Check In And Out</Heading>
              <Button variation="primary" size="medium">
                Check In
              </Button>
              <Button variation="secondary" size="small">
                Check Out
              </Button>
            </div>
          </Row>
          <Row type="vertical">
            <Heading as="h3">Form</Heading>
            <form>
              <Input type="number" placeholder="Number Of Guests" />
              <Input type="number" placeholder="Number Of Guests" />
            </form>
          </Row>
        </Row>
      </StyledApp>
    </>
  );
};
export default App;
