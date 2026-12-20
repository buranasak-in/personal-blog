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
  { name: "name", label: "Name", type: "text", placeholder: "Full name" },
  {
    name: "username",
    label: "Username",
    type: "text",
    placeholder: "Username",
  },
  { name: "email", label: "Email", type: "email", placeholder: "Email" },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Password",
  },
];

export function SignUpForm({ onSuccess }) {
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
    const nextErrors = validateSignUpForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess?.({
        name: values.name.trim(),
        username: values.username.trim(),
        email: values.email.trim(),
      });
    }, 250);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-md space-y-5"
    >
      {FIELDS.map(({ name, label, type, placeholder }) => (
        <div key={name} className="space-y-1.5">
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
            placeholder={placeholder}
            value={values[name]}
            onChange={handleChange}
            aria-invalid={Boolean(errors[name])}
            className="h-11 rounded-lg border-[#D8D5D0] bg-white px-3.5 text-sm text-[#26231E] placeholder:text-[#A39E96]"
          />
          {errors[name] && (
            <p className="text-xs text-[#C62828]">{errors[name]}</p>
          )}
        </div>
      ))}

      <div className="pt-3 text-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer rounded-full bg-[#26231E] px-10 py-3 text-sm font-medium text-white transition-all duration-150 hover:opacity-95 active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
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
