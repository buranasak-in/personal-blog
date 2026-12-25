import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { validateLoginForm } from "../utils/authValidation";

const INITIAL_VALUES = {
  email: "",
  password: "",
};

const FIELDS = [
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
    autoComplete: "current-password",
  },
];

const LOGIN_ERROR_TOAST_ID = "login-error-toast";

export function LoginForm({ existingUsers = [], onSuccess }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const activeToastIdRef = useRef(null);

  const clearActiveErrorToast = () => {
    if (activeToastIdRef.current) {
      toast.dismiss(activeToastIdRef.current);
      activeToastIdRef.current = null;
    }
  };

  const showLoginErrorToast = ({ title, description }) => {
    if (activeToastIdRef.current) return;

    const toastId = toast.custom(
      (id) => (
        <div className="flex w-[calc(100vw-2rem)] max-w-md items-start justify-between gap-3 rounded-xl border border-white/15 bg-[#E15566] px-5 py-4 text-white shadow-lg select-none">
          <div>
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-0.5 text-xs text-white/90">{description}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              toast.dismiss(id);
              activeToastIdRef.current = null;
            }}
            aria-label="Close notification"
            className="cursor-pointer text-sm leading-none text-white/80 hover:text-white"
          >
            ✕
          </button>
        </div>
      ),
      {
        id: LOGIN_ERROR_TOAST_ID,
        duration: 4000,
        dismissible: true,
        onDismiss: () => {
          activeToastIdRef.current = null;
        },
        onAutoClose: () => {
          activeToastIdRef.current = null;
        },
      },
    );

    activeToastIdRef.current = toastId;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (authError) {
      setAuthError(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateLoginForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setAuthError(true);
      showLoginErrorToast({
        title: "Please check your input",
        description: "Enter a valid email and password to continue.",
      });
      return;
    }

    setIsSubmitting(true);
    const emailNormalized = values.email.trim().toLowerCase();

    setTimeout(() => {
      const matchedUser = existingUsers.find(
        (u) =>
          u.email.toLowerCase() === emailNormalized &&
          u.password === values.password,
      );

      setIsSubmitting(false);

      if (!matchedUser) {
        setAuthError(true);
        showLoginErrorToast({
          title: "Your password is incorrect or this email doesn't exist",
          description: "Please try another password or email",
        });
        return;
      }

      clearActiveErrorToast();
      setAuthError(false);
      toast.success(`Welcome back, ${matchedUser.name}`);
      onSuccess?.(matchedUser);
    }, 250);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-md min-w-0 space-y-4 sm:space-y-5"
    >
      {FIELDS.map(({ name, label, type, placeholder, autoComplete }) => {
        const isInvalid = Boolean(errors[name]) || authError;

        return (
          <div key={name} className="min-w-0 space-y-1.5">
            <label
              htmlFor={`login-${name}`}
              className="block text-[11px] font-medium tracking-[0.18em] text-[#6E6A63] uppercase"
            >
              {label}
            </label>
            <Input
              id={`login-${name}`}
              name={name}
              type={type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={isInvalid}
              className={`h-12 w-full rounded-xl px-4 text-sm transition-colors placeholder:text-[#8E8981] ${
                isInvalid
                  ? "border-[#E15566] bg-[#FFF8F9] text-[#E15566] focus-visible:border-[#E15566] focus-visible:ring-[#E15566]/25"
                  : "border-[#C6A87C]/60 bg-[#FAF9F7] text-[#141311] focus-visible:border-[#5C4326] focus-visible:bg-white focus-visible:ring-[#C6A87C]/25"
              }`}
            />
            {errors[name] && (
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
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </div>

      <p className="pt-1 text-center text-sm text-[#6E6A63]">
        Don&apos;t have any account?{" "}
        <Link
          to="/signup"
          className="font-medium text-[#8F7247] underline decoration-[#C6A87C]/70 underline-offset-4 transition-colors hover:text-[#141311]"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;
