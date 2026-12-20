import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { validateSignUpForm } from "../utils/authValidation";

const INITIAL_VALUES = {
  name: "",
  username: "",
  email: "",
  password: "",
};

const FIELDS = [
  {
    name: "name",
    label: "Name",
    type: "text",
    placeholder: "Full name",
    autoComplete: "name",
  },
  {
    name: "username",
    label: "Username",
    type: "text",
    placeholder: "Username",
    autoComplete: "username",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Email",
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Password",
    autoComplete: "new-password",
  },
];

export function SignUpForm({ existingUsers = [], onRegister, onSuccess }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateSignUpForm(values, existingUsers);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    const newUser = {
      name: values.name.trim(),
      username: values.username.trim(),
      email: values.email.trim().toLowerCase(),
      password: values.password,
    };

    setTimeout(() => {
      onRegister?.(newUser);
      setIsSubmitting(false);
      onSuccess?.(newUser);
    }, 250);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-md min-w-0 space-y-4 sm:space-y-5"
    >
      {FIELDS.map(({ name, label, type, placeholder, autoComplete }) => {
        const hasError = Boolean(errors[name]);

        return (
          <div key={name} className="min-w-0 space-y-1.5">
            <label
              htmlFor={`signup-${name}`}
              className="block text-sm font-medium text-[#7A756E]"
            >
              {label}
            </label>
            <Input
              id={`signup-${name}`}
              name={name}
              type={type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={hasError}
              className={`h-11 w-full rounded-lg bg-white px-3.5 text-sm placeholder:text-[#A39E96] ${
                hasError
                  ? "border-[#E15566] text-[#E15566] focus-visible:ring-[#E15566]"
                  : "border-[#D8D5D0] text-[#26231E]"
              }`}
            />
            {hasError && (
              <p role="alert" className="text-xs text-[#E15566]">
                {errors[name]}
              </p>
            )}
          </div>
        );
      })}

      <div className="pt-2 text-center sm:pt-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full cursor-pointer rounded-full bg-[#26231E] px-10 py-3 text-sm font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Signing up..." : "Sign up"}
        </button>
      </div>

      <p className="pt-1 text-center text-sm text-[#7A756E]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-[#26231E] underline underline-offset-4 hover:opacity-75"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}

export default SignUpForm;
