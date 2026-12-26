import { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { validateSignUpForm } from "../utils/authValidation";
import { showAppToast } from "@/lib/appToast";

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
      showAppToast({
        id: "signup-toast",
        variant: "error",
        title: "Unable to sign up",
        description: "Please check the highlighted fields and try again.",
      });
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
      showAppToast({
        id: "signup-toast",
        variant: "success",
        title: "Account created",
        description: "Your account is ready. Welcome aboard.",
      });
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
              className="block text-[11px] font-medium tracking-[0.18em] text-[#6E6A63] uppercase"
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
              className={`h-12 w-full rounded-xl px-4 text-sm transition-colors placeholder:text-[#8E8981] ${
                hasError
                  ? "border-[#E15566] bg-[#FFF8F9] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/25"
                  : "border-[#C6A87C]/60 bg-[#FAF9F7] text-[#141311] focus-visible:border-[#5C4326] focus-visible:bg-white focus-visible:ring-[#C6A87C]/25"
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
          className="w-full cursor-pointer rounded-full border border-[#C6A87C]/50 bg-[#141311] px-10 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F4F1EA] uppercase transition-all duration-150 hover:border-[#C6A87C] hover:bg-[#3A352E] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? "Signing up..." : "Sign up"}
        </button>
      </div>

      <p className="pt-1 text-center text-sm text-[#6E6A63]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-[#8F7247] underline decoration-[#C6A87C]/70 underline-offset-4 transition-colors hover:text-[#141311]"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}

export default SignUpForm;
