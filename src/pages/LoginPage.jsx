import { useNavigate } from "react-router-dom";
import { AuthCardLayout } from "@/features/auth/components/AuthCardLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage({ existingUsers }) {
  const navigate = useNavigate();

  return (
    <AuthCardLayout title="Log in">
      <LoginForm
        existingUsers={existingUsers}
        onSuccess={() => navigate("/")}
      />
    </AuthCardLayout>
  );
}
