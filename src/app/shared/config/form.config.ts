import { RegisterOptions } from "react-hook-form";

export type Inputs = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  age?: number;
};

export const validationRules: Record<keyof Inputs, RegisterOptions<Inputs>> = {
  name: {
    required: "Name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters long",
    },
    maxLength: {
      value: 50,
      message: "Name must not exceed 50 characters",
    },
    pattern: {
      value: /^[a-zA-Z\s'-]+$/,
      message:
        "Name can only contain letters, spaces, hyphens, and apostrophes",
    },
  },
  email: {
    required: "Email is required",
    minLength: {
      value: 5,
      message: "Email must be at least 5 characters long",
    },
    maxLength: {
      value: 254,
      message: "Email must not exceed 254 characters",
    },
    pattern: {
      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: "Please enter a valid email address",
    },
  },
  password: {
    required: "Password is required",
    minLength: {
      value: 8,
      message: "Password must be at least 8 characters long",
    },
    maxLength: {
      value: 128,
      message: "Password must not exceed 128 characters",
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      message:
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    },
  },
  phone: {
    minLength: {
      value: 10,
      message: "Phone number must be at least 10 digits",
    },
    maxLength: {
      value: 15,
      message: "Phone number must not exceed 15 digits",
    },
    pattern: {
      value: /^\+?[1-9]\d{1,14}$/,
      message: "Please enter a valid phone number (E.164 format)",
    },
  },
  age: {
    setValueAs: (value) => (value === "" ? undefined : Number(value)),
    min: {
      value: 13,
      message: "User must be at least 13 years old",
    },
    max: {
      value: 120,
      message: "Age must be realistic (maximum 120)",
    },
    validate: {
      isInteger: (value) => {
        if (value === undefined || value === null) return true;
        return Number.isInteger(Number(value)) || "Age must be a whole number";
      },
    },
  },
};

export interface FieldConfig {
  name: keyof Inputs;
  label: string;
  type: string;
  placeholder?: string;
  errorTextSize?: string;
}

export const fieldConfigs: FieldConfig[] = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  {
    name: "password",
    label: "Password",
    type: "password",
    errorTextSize: "text-xs",
  },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+1234567890" },
  { name: "age", label: "Age", type: "number" },
];
