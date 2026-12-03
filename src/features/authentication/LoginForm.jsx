import { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import Input from "../../ui/Input";
import FormRowVertical from "../../ui/FormRowVertical";
import SpinnerMini from "../../ui/SpinnerMini";
import { useLogin } from "./useLogin";

const AuthSwitch = styled.p`
  margin-top: 1.2rem;
  font-size: 1.4rem;
  color: var(--color-grey-600);
  display: flex;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`;

const AuthLink = styled(Link)`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-800);
  transition: color 0.2s;

  &:hover,
  &:active {
    color: var(--color-brand-500);
  }
`;

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLogin } = useLogin();

  function handleSubmit(event) {
    event.preventDefault();
    if (!email || !password) return;
    login(
      { email, password },
      {
        onSettled: () => {
          setEmail("");
          setPassword("");
        },
      },
    );
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRowVertical label="Email address">
        <Input
          type="email"
          id="email"
          // This makes this form better for password managers
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLogin}
        />
      </FormRowVertical>
      <FormRowVertical label="Password">
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLogin}
        />
      </FormRowVertical>

      <FormRowVertical>
        <Button size="large" variation="primary" disabled={isLogin}>
          {!isLogin ? "Login" : <SpinnerMini />}
        </Button>
      </FormRowVertical>

      <AuthSwitch>
        <span>Do Not Have Account Yet?</span>
        <AuthLink to="/signup">SignUp</AuthLink>
      </AuthSwitch>
    </Form>
  );
}

export default LoginForm;
