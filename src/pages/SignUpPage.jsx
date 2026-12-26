import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { AuthCardLayout } from "@/features/auth/components/AuthCardLayout";
import { SignUpForm } from "@/features/auth/components/SignUpForm";
import { SignUpSuccessView } from "@/features/auth/components/SignUpSuccessView";

export default function SignUpPage() {
  const navigate = useNavigate();
  const { users, registerUser } = useAuth();
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <AuthCardLayout title="Sign up" eyebrow="Create Account">
      {isSuccess ? (
        <SignUpSuccessView
          onContinue={() => navigate("/", { replace: true })}
        />
      ) : (
        <SignUpForm
          existingUsers={users}
          onRegister={registerUser}
          onSuccess={() => setIsSuccess(true)}
        />
      )}
    </AuthCardLayout>
  );
}
