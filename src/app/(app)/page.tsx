"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { UserSchema } from "../shared/store/user.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStore } from "../shared/store/userform.store";
import { useRouter } from "next/navigation";
import {
  fieldConfigs,
  Inputs,
  validationRules,
} from "../shared/config/form.config";
import { FormField } from "../shared/ui/form/formField";

export default function Home() {
  const router = useRouter();
  const addUser = useStore((store) => store.addUser);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(UserSchema),
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    addUser(data);
    router.push("/user");
  };

  const name = watch("name");

  return (
    <div className="flex flex-col items-center justify-center bg-slate-800 text-slate-100 h-screen">
      <h1 className="text-3xl font-bold">hello sign up to continue {name}</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-2 mt-10"
      >
        {fieldConfigs.map((config) => (
          <FormField
            key={config.name}
            config={config}
            register={(name: keyof Inputs) =>
              register(name, validationRules[name])
            }
            error={errors[config.name]}
          />
        ))}

        <button
          type="submit"
          className="bg-slate-100 text-slate-800 p-2 rounded-md mt-4 cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
