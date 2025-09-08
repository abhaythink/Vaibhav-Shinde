import React from "react";
import { useForm, useFieldArray, FieldErrors } from "react-hook-form";
import "./YouTubeForm.css";
import { DevTool } from "@hookform/devtools";
import { useEffect } from "react";

let renderCount = 0;
type FormValues = {
  username: string;
  email: string;
  channel: string;
  social: {
    twitter: string;
    facebook: string;
  };
  phoneNumbers: string[];
  phNumbers: {
    number: string;
  }[];
  age: number;
  dob: Date;
};
const YouTubeForm = () => {
  const form = useForm<FormValues>({
    defaultValues: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      const data = await response.json();
      return {
        username: data?.username,
        email: data?.email,
        channel: "",
        social: {
          twitter: "",
          facebook: "",
        },
        phoneNumbers: ["", ""],
        phNumbers: [{ number: "" }],
        age: 0,
        dob: new Date(),
      };
    },
    mode: "onBlur",
  });
  //   console.log(form);
  const {
    register,
    control,
    handleSubmit,
    formState,
    watch,
    getValues,
    setValue,
    reset,
  } = form;
  const {
    errors,
    touchedFields,
    dirtyFields,
    isDirty,
    isValid,
    isSubmitting,
    isSubmitted,
    submitCount,
  } = formState;
  console.log({ touchedFields, dirtyFields, isDirty, isValid });
  const { fields, append, remove } = useFieldArray({
    name: "phNumbers",
    control,
  });
  const onSubmit = (data: FormValues) => {
    console.log("form submitted", data);
  };
  const onError = (error: FieldErrors<FormValues>) => {
    console.log("form errors", errors);
  };
  console.log({ isSubmitting, isSubmitted });
  const watchUserName = watch("username");
  const handleGetValues = () => {
    console.log("getValues", getValues(["username", "channel", "social"]));
  };
  const handleSetvalues = () => {
    setValue("username", "", {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };
  // useEffect(()=>{
  //   if(isSubmitted){
  //     reset();
  //   }
  // },[isSubmitted,reset])

  const {
    
  }=register('username');

  return (
    <div className="youtube-form-container">
      <h2>YouTube Channel Form ({renderCount / 2})</h2>
      <h2>Watching username: {watchUserName}</h2>
      <form onSubmit={handleSubmit(onSubmit, onError)} noValidate>
        <div className="form-control">
          <label htmlFor="username">Username:</label>
          <br />
          <input
            type="text"
            id="username"
            {...register("username", {
              required: {
                value: true,
                message: "username is requried",
              },
            })}
          />
          <p className="error">{errors.username?.message}</p>
        </div>

        <br />
        <div className="form-control">
          <label htmlFor="email">Email:</label>
          <br />
          <input
            type="email"
            id="email"
            {...register("email", {
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "invalid email address",
              },
              validate: {
                noAdmin: (fieldValue) => {
                  return (
                    fieldValue !== "admin@example.com" ||
                    "Enter a different email address"
                  );
                },
                notBlackListed: (fieldValue) => {
                  return (
                    !fieldValue.endsWith("baddomain.com") ||
                    "This domain is not supported"
                  );
                },
                emailAvailable: async (fieldValue) => {
                  console.log("fieldValue", fieldValue);
                  const response = await fetch(
                    `https://jsonplaceholder.typicode.com/users?email=${fieldValue}`
                  );
                  const data = await response.json();
                  return data.length == 0 || "Email already exists";
                },
              },
            })}
          />
          <p className="error">{errors.email?.message}</p>
        </div>

        <br />
        <div className="form-control">
          <label htmlFor="channel">Channel Name:</label>
          <br />
          <input type="text" id="channel" {...register("channel")} />
          <p className="error">{errors.channel?.message}</p>
        </div>

        <br />

        <div className="form-control">
          <label htmlFor="twitter">Twitter:</label>
          <br />
          <input
            type="text"
            id="twitter"
            {...register("social.twitter", {
              disabled: watch("channel") === "",
            })}
          />
        </div>

        <div className="form-control">
          <label htmlFor="facebook">facebook:</label>
          <br />
          <input
            type="text"
            id="facebook"
            {...register("social.facebook", {})}
          />
        </div>

        <div className="form-control">
          <label htmlFor="primary-phone">primary phone number:</label>
          <br />
          <input
            type="text"
            id="primary-phone"
            {...register("phoneNumbers.0", {})}
          />
        </div>

        <div className="form-control">
          <label htmlFor="secondary-phone">secondary phone number:</label>
          <br />
          <input
            type="text"
            id="secondary-phone"
            {...register("phoneNumbers.1", {})}
          />
        </div>

        <div>
          <label htmlFor="">List of phone number</label>
          <div>
            {fields.map((field, index) => {
              return (
                <div className="form control" key={field.id}>
                  <input
                    type="text"
                    {...register(`phNumbers.${index}.number` as const)}
                  />
                  {index > 0 && (
                    <button type="button" onClick={() => remove(index)}>
                      Remove
                    </button>
                  )}
                </div>
              );
            })}
            <button type="button" onClick={() => append({ number: "" })}>
              Add phone number
            </button>
          </div>
        </div>

        <div className="form-control">
          <label htmlFor="age">Channel Name:</label>
          <br />
          <input
            type="number"
            id="age"
            {...register("age", {
              valueAsNumber: true,
              required: { value: true, message: "age is required" },
            })}
          />
          <p className="error">{errors.age?.message}</p>
        </div>

        <div className="form-control">
          <label htmlFor="dob">Channel Name:</label>
          <br />
          <input
            type="date"
            id="dob"
            {...register("dob", {
              valueAsDate: true,
              required: { value: true, message: "dob is required" },
            })}
          />
          <p className="error">{errors.age?.message}</p>
        </div>

        <button id="button" type="submit">
          Submit
        </button>
        <button type="button" onClick={() => reset()}>
          Reset
        </button>
        <button type="button" onClick={handleGetValues}>
          Get values
        </button>
        <button type="button" onClick={handleSetvalues}>
          Set values
        </button>
      </form>
      <DevTool control={control} />
    </div>
  );
};

export default YouTubeForm;
