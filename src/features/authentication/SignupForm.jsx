import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import FormRowVertical from "../../ui/FormRowVertical";
import Input from "../../ui/Input";
import SpinnerMini from "../../ui/SpinnerMini";
import { useSignUp } from "./useSignUp";

// Email regex: /\S+@\S+\.\S+/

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

function SignupForm({ isPublic = false }) {
  const { signUp, isPending } = useSignUp();
  const navigate = useNavigate();
  const [cooldown, setCooldown] = useState(0);
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit,
    reset,
  } = useForm();

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((seconds) => (seconds <= 1 ? 0 : seconds - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const isDisabled = isPending || cooldown > 0;
  const Row = isPublic ? FormRowVertical : FormRow;

  const onSubmit = ({ fullName, email, password }) => {
    if (cooldown > 0) return;
    signUp(
      { fullName, email, password },
      {
        onSuccess: () => {
          reset();
          if (isPublic) navigate("/login", { replace: true });
        },
        onError: (error) => {
          if (error?.status === 429 || /rate limit/i.test(error?.message)) {
            setCooldown(60);
          }
        },
      },
    );
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Row label="Full name" error={errors?.fullName?.message}>
        <Input
          disabled={isPending}
          type="text"
          id="fullName"
          autoComplete="name"
          {...register("fullName", { required: "This Field Is Required" })}
        />
      </Row>

      <Row label="Email address" error={errors?.email?.message}>
        <Input
          disabled={isPending}
          type="email"
          id="email"
          autoComplete="email"
          {...register("email", {
            required: "This Field Is Required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please Provide A Valid Email Address.",
            },
          })}
        />
      </Row>

      <Row
        label="Password (min 8 characters)"
        error={errors?.password?.message}>
        <Input
          disabled={isPending}
          type="password"
          id="password"
          autoComplete="new-password"
          {...register("password", {
            required: "This Field Is Required",
            minLength: {
              value: 8,
              message: "Password Needs A Minimum Of 8 Characters.",
            },
          })}
        />
      </Row>

      <Row label="Repeat password" error={errors?.passwordConfirm?.message}>
        <Input
          disabled={isPending}
          type="password"
          id="passwordConfirm"
          autoComplete="new-password"
          {...register("passwordConfirm", {
            required: "This Field Is Required",
            validate: (value) =>
              value === getValues()?.password || "Password Needs To Match.",
          })}
        />
      </Row>

      {isPublic ? (
        <>
          <FormRowVertical>
            <Button size="large" variation="primary" disabled={isDisabled}>
              {isPending ? (
                <SpinnerMini />
              ) : cooldown > 0 ? (
                `Rate limit — wait ${cooldown}s`
              ) : (
                "Sign Up"
              )}
            </Button>
          </FormRowVertical>

          <AuthSwitch>
            <span>Already Have An Account?</span>
            <AuthLink to="/login">Login</AuthLink>
          </AuthSwitch>
        </>
      ) : (
        <FormRow>
          {/* type is an HTML attribute! */}
          <Button
            disabled={isPending}
            variation="secondary"
            size="medium"
            type="reset"
            onClick={reset}>
            Cancel
          </Button>
          <Button disabled={isDisabled} size="medium" variation="primary">
            {isPending ? (
              <SpinnerMini />
            ) : cooldown > 0 ? (
              `Wait ${cooldown}s`
            ) : (
              "Create new user"
            )}
          </Button>
        </FormRow>
      )}
    </Form>
  );
}

export default SignupForm;
