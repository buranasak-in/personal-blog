import { useNavigate } from "react-router-dom";
import { AuthCardLayout } from "@/features/auth/components/AuthCardLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage({ existingUsers, onLoginSuccess }) {
  const navigate = useNavigate();

  const handleSuccess = (user) => {
    onLoginSuccess?.(user);
    navigate(user?.role === "admin" ? "/admin" : "/", { replace: true });
  };

  return (
    <AuthCardLayout title="Log in" eyebrow="Welcome Back">
      <LoginForm existingUsers={existingUsers} onSuccess={handleSuccess} />
    </AuthCardLayout>
  );
}
