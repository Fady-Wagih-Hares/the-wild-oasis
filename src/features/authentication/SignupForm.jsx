import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import { useSignUp } from "./useSignUp";

// Email regex: /\S+@\S+\.\S+/

function SignupForm() {
  const { signUp, isPending } = useSignUp();
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit,
    reset,
  } = useForm();
  const onSubmit = ({ fullName, email, password }) => {
    // console.log(data);
    signUp(
      { fullName, email, password },
      {
        // onSettled means in all situation
        onSettled: () => reset(),
      },
    );
  };
  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Full name" error={errors?.fullName?.message}>
        <Input
          disabled={isPending}
          type="text"
          id="fullName"
          {...register("fullName", { required: "This Field Is Required" })}
        />
      </FormRow>

      <FormRow label="Email address" error={errors?.email?.message}>
        <Input
          disabled={isPending}
          type="email"
          id="email"
          {...register("email", {
            required: "This Field Is Required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please Provide A Valid Email Address.",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Password (min 8 characters)"
        error={errors?.password?.message}>
        <Input
          disabled={isPending}
          type="password"
          id="password"
          {...register("password", {
            required: "This Field Is Required",
            minLength: {
              value: 8,
              message: "Password Needs A Minimum Of 8 Characters.",
            },
          })}
        />
      </FormRow>

      <FormRow label="Repeat password" error={errors?.passwordConfirm?.message}>
        <Input
          disabled={isPending}
          type="password"
          id="passwordConfirm"
          {...register("passwordConfirm", {
            required: "This Field Is Required",
            validate: (value) =>
              value === getValues()?.password || "Password Needs To Match.",
          })}
        />
      </FormRow>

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
        <Button disabled={isPending} size="medium" variation="primary">
          Create new user
        </Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
