import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { AuthCardLayout } from "@/features/auth/components/AuthCardLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  const navigate = useNavigate();
  const { users, login } = useAuth();

  const handleSuccess = (user) => {
    login(user);
    navigate(user?.role === "admin" ? "/admin" : "/", { replace: true });
  };

  return (
    <AuthCardLayout title="Log in" eyebrow="Welcome Back">
      <LoginForm existingUsers={users} onSuccess={handleSuccess} />
    </AuthCardLayout>
  );
}
