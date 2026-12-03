import styled from "styled-components";
import LoginForm from "../../src/features/authentication/LoginForm";
import Heading from "./../ui/Heading";
import Logo from "./../ui/Logo";
import { device } from "../styles/breakpoints";

const LoginLayout = styled.main`
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(0, 48rem);
  align-content: safe center;
  justify-content: center;
  gap: 3.2rem;
  padding: 2.4rem;
  background-color: var(--color-grey-50);

  @media ${device.mobile} {
    gap: 2.4rem;
    padding: 2.4rem 1.6rem;
  }
`;

function Login() {
  return (
    <LoginLayout>
      <Logo />
      <Heading as="h4">Login To Your Account.</Heading>
      <LoginForm />
    </LoginLayout>
  );
}

export default Login;
