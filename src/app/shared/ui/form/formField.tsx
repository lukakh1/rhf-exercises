import { FieldError } from "react-hook-form";

interface FieldConfig {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  errorTextSize?: string;
}

interface FormFieldProps {
  config: FieldConfig;
  register: any;
  error?: FieldError;
}

export const FormField = ({ config, register, error }: FormFieldProps) => {
  const {
    name,
    label,
    type,
    placeholder,
    errorTextSize = "text-red-500",
  } = config;

  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <input
        className="form-input"
        aria-invalid={error ? "true" : "false"}
        type={type}
        id={name}
        placeholder={placeholder}
        {...register(name)}
      />
      {error && (
        <p
          className={`text-red-500 ${
            errorTextSize === "text-xs" ? "text-xs" : ""
          }`}
        >
          {error.message}
        </p>
      )}
    </div>
  );
};
