import styled from "styled-components";
import SignupForm from "../features/authentication/SignupForm";
import Heading from "../ui/Heading";
import Logo from "../ui/Logo";
import { device } from "../styles/breakpoints";

const SignUpLayout = styled.main`
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(0, 48rem);
  align-content: safe center;
  justify-content: center;
  gap: 2rem;
  padding: 3.2rem 2.4rem;
  background-color: var(--color-grey-50);

  @media ${device.mobile} {
    gap: 1.6rem;
    padding: 2.4rem 1.6rem;
  }
`;

function SignUp() {
  return (
    <SignUpLayout>
      <Logo />
      <Heading as="h4">Create Your Account.</Heading>
      <SignupForm isPublic />
    </SignUpLayout>
  );
}

export default SignUp;
