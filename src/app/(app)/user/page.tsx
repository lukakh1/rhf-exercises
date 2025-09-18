"use client";
import { useStore } from "@/app/shared/store/userform.store";
import { Input } from "@heroui/input";
import { useForm, Controller, SubmitHandler } from "react-hook-form";

interface IFormInputs {
  name: string;
}

export default function User() {
  const name = useStore((store) => store.name);
  const changeName = useStore((store) => store.changeName);

  const { handleSubmit, control, reset } = useForm<IFormInputs>({
    defaultValues: {
      name: "",
    },
  });

  const onSubmit: SubmitHandler<IFormInputs> = (data) => {
    changeName(data.name);
    reset(); // This will clear the form
  };

  return (
    <div className="flex flex-col items-center justify-center bg-slate-800 text-slate-100 h-screen">
      <h1 className="text-3xl font-bold">hello {name}</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col items-center"
      >
        <Controller
          name="name"
          control={control}
          rules={{ required: "Name is required" }}
          render={({ field, fieldState }) => (
            <div className="flex flex-col">
              <Input
                {...field}
                label="Name"
                type="text"
                placeholder={name}
                isInvalid={!!fieldState.error}
                errorMessage={fieldState.error?.message}
              />
            </div>
          )}
        />

        <button
          type="submit"
          className="mt-4 p-4 bg-blue-300 cursor-pointer text-slate-800 rounded"
        >
          change name
        </button>
      </form>
    </div>
  );
}
