import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";
import FormRow from "../../ui/FormRow";

function CreateCabinForm() {
  // use some functions from react form hook
  // 1. register all the input feilds that react form will handle the second argument is validation
  const { register, handleSubmit, reset, getValues, formState } = useForm();
  const { errors } = formState;
  // console.log(errors);
  const queryClient = useQueryClient();
  // using react query mutation ==> we will change something in subabase
  const { mutate, isPending: isCreated } = useMutation({
    mutationFn: createCabin,
    onSuccess: () => {
      toast.success("New Cabin Was Created Successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });

      // reset the form after submitting
      reset();
    },
    onError: (err) => toast.error(err.message),
  });

  const onSubmit = (data) => {
    // console.log(data);
    mutate({ ...data, image: data.image[0] });
  };
  const onError = (errors) => {
    console.log(errors);
  };
  return (
    <Form type="modal" onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow label="Cabin's Name" error={errors?.name?.message}>
        <Input
          disabled={isCreated}
          type="text"
          id="name"
          {...register("name", {
            required: "This Field Is Required",
          })}
        />
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input
          disabled={isCreated}
          type="number"
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This Field Is Required",
            min: {
              value: 1,
              message: "Capacity Should Be At Least 1",
            },
          })}
        />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input
          disabled={isCreated}
          type="number"
          id="regularPrice"
          {...register("regularPrice", {
            required: "This Field Is Required",
            min: {
              value: 1,
              message: "Price Should Be At Least 1",
            },
          })}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input
          disabled={isCreated}
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "This Field Is Required",
            // write custom validation function
            validate: (value) =>
              Number(value) <= Number(getValues().regularPrice) ||
              "The Discount Should Be Less Than Regular Price",
          })}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        error={errors?.description?.message}>
        <Textarea
          disabled={isCreated}
          type="number"
          id="description"
          defaultValue=""
          {...register("description", {
            required: "This Field Is Required",
          })}
        />
      </FormRow>

      <FormRow label="Cabin's Photo ">
        <FileInput
          id="image"
          accept="image/*"
          // type="file"
          {...register("image", {
            required: "This Field Is Required",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset" size="medium">
          Cancel
        </Button>
        <Button variation="primary" size="medium" disabled={isCreated}>
          Add cabin
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
