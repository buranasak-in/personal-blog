import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthCardLayout } from "@/features/auth/components/AuthCardLayout";
import { SignUpForm } from "@/features/auth/components/SignUpForm";
import { SignUpSuccessView } from "@/features/auth/components/SignUpSuccessView";

export default function SignUpPage({ existingUsers, onRegister }) {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <AuthCardLayout title="Sign up" eyebrow="Create Account">
      {isSuccess ? (
        <SignUpSuccessView
          onContinue={() => navigate("/", { replace: true })}
        />
      ) : (
        <SignUpForm
          existingUsers={existingUsers}
          onRegister={onRegister}
          onSuccess={() => setIsSuccess(true)}
        />
      )}
    </AuthCardLayout>
  );
}
